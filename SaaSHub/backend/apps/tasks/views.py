from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .filters import TaskFilter
from .models import Task, TaskActivity, TaskComment
from .permissions import IsTaskAssigneeOrProjectMember
from .serializers import (
    TaskActivitySerializer,
    TaskBulkUpdateSerializer,
    TaskCommentSerializer,
    TaskCreateSerializer,
    TaskDetailSerializer,
    TaskListSerializer,
)


class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.select_related(
        'assignee', 'reporter', 'project'
    ).prefetch_related(
        'comments', 'activities', 'subtasks'
    )
    permission_classes = (permissions.IsAuthenticated, IsTaskAssigneeOrProjectMember)
    filterset_class = TaskFilter

    def get_serializer_class(self):
        if self.action == 'create':
            return TaskCreateSerializer
        if self.action in ('retrieve',):
            return TaskDetailSerializer
        if self.action in ('partial_update', 'update'):
            return TaskCreateSerializer
        return TaskListSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_superuser:
            return self.queryset.all()
        return self.queryset.filter(project__members__user=user).distinct()

    def perform_create(self, serializer):
        serializer.save(reporter=self.request.user)

    def perform_update(self, serializer):
        instance = self.get_object()
        changed_fields = []
        old_values = {}
        new_values = {}
        for field, new_value in serializer.validated_data.items():
            old_value = getattr(instance, field, None)
            if old_value != new_value:
                changed_fields.append(field)
                old_values[field] = str(old_value) if old_value is not None else None
                new_values[field] = str(new_value) if new_value is not None else None
        task = serializer.save()
        for field in changed_fields:
            TaskActivity.objects.create(
                task=task,
                user=self.request.user,
                action=TaskActivity.Action.UPDATED,
                field_name=field,
                old_value=old_values[field],
                new_value=new_values[field],
            )
        return task

    @action(detail=False, methods=['post'], serializer_class=TaskBulkUpdateSerializer)
    def bulk_update_status(self, request):
        serializer = TaskBulkUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        tasks = Task.objects.filter(id__in=serializer.validated_data['task_ids'])
        old_statuses = {t.id: t.status for t in tasks}
        new_status = serializer.validated_data.get('status')
        tasks.update(status=new_status)
        for task in tasks:
            TaskActivity.objects.create(
                task=task,
                user=request.user,
                action=TaskActivity.Action.STATUS_CHANGED,
                field_name='status',
                old_value=old_statuses[task.id],
                new_value=new_status,
            )
        return Response({'message': f'{tasks.count()} tasks updated.', 'status': new_status})

    @action(detail=False, methods=['post'], serializer_class=TaskBulkUpdateSerializer)
    def bulk_assign(self, request):
        serializer = TaskBulkUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        tasks = Task.objects.filter(id__in=serializer.validated_data['task_ids'])
        old_assignees = {t.id: str(t.assignee_id) for t in tasks}
        new_assignee = serializer.validated_data.get('assignee')
        tasks.update(assignee=new_assignee)
        for task in tasks:
            TaskActivity.objects.create(
                task=task,
                user=request.user,
                action=TaskActivity.Action.ASSIGNED,
                field_name='assignee',
                old_value=old_assignees.get(task.id),
                new_value=str(new_assignee.id) if new_assignee else None,
            )
        return Response({'message': f'{tasks.count()} tasks assigned.', 'assignee': new_assignee.id if new_assignee else None})

    @action(detail=True, methods=['post'])
    def reorder(self, request, pk=None):
        task = self.get_object()
        order = request.data.get('order')
        if order is None:
            return Response({'error': 'order is required.'}, status=status.HTTP_400_BAD_REQUEST)
        task.order = order
        task.save(update_fields=['order'])
        return Response({'status': 'order updated', 'order': order})


class TaskCommentViewSet(viewsets.ModelViewSet):
    queryset = TaskComment.objects.select_related('author', 'task').all()
    serializer_class = TaskCommentSerializer
    permission_classes = (permissions.IsAuthenticated, IsTaskAssigneeOrProjectMember)

    def get_queryset(self):
        qs = self.queryset
        task_id = self.kwargs.get('task_pk')
        if task_id:
            qs = qs.filter(task_id=task_id)
        return qs.filter(parent__isnull=True)

    def perform_create(self, serializer):
        task_id = self.kwargs.get('task_pk')
        task = Task.objects.get(id=task_id)
        comment = serializer.save(author=self.request.user, task=task)
        TaskActivity.objects.create(
            task=task,
            user=self.request.user,
            action=TaskActivity.Action.COMMENTED,
            field_name='comment',
            new_value=comment.content[:200],
        )

    def perform_destroy(self, instance):
        if instance.author != self.request.user and not self.request.user.is_superuser:
            return Response(
                {'error': 'You can only delete your own comments.'},
                status=status.HTTP_403_FORBIDDEN,
            )
        instance.delete()


class TaskActivityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TaskActivity.objects.select_related('user', 'task').all()
    serializer_class = TaskActivitySerializer
    permission_classes = (permissions.IsAuthenticated, IsTaskAssigneeOrProjectMember)
    filterset_fields = ('action', 'field_name')

    def get_queryset(self):
        qs = self.queryset
        task_id = self.kwargs.get('task_pk')
        if task_id:
            qs = qs.filter(task_id=task_id)
        return qs
