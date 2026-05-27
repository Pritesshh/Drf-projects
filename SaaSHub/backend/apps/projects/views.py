from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Project, ProjectMember
from .permissions import IsProjectMember, IsProjectOwnerOrAdmin
from .serializers import (
    AddMemberSerializer,
    ProjectCreateSerializer,
    ProjectDetailSerializer,
    ProjectMemberSerializer,
    ProjectSerializer,
)


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    permission_classes = (permissions.IsAuthenticated, IsProjectMember)

    def get_serializer_class(self):
        if self.action == 'create':
            return ProjectCreateSerializer
        if self.action in ('retrieve',):
            return ProjectDetailSerializer
        return ProjectSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_superuser:
            return Project.objects.all()
        return Project.objects.filter(members__user=user).distinct()

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    def perform_destroy(self, instance):
        if instance.owner != self.request.user and not self.request.user.is_superuser:
            return Response(
                {'error': 'Only the project owner can delete this project.'},
                status=status.HTTP_403_FORBIDDEN,
            )
        instance.delete()

    @action(detail=True, methods=['post'])
    def archive(self, request, pk=None):
        project = self.get_object()
        self.check_object_permissions(request, project)
        project.status = Project.Status.ARCHIVED
        project.save(update_fields=['status'])
        return Response({'status': 'project archived'})

    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        project = self.get_object()
        self.check_object_permissions(request, project)
        project.status = Project.Status.ACTIVE
        project.save(update_fields=['status'])
        return Response({'status': 'project restored'})

    @action(detail=True, methods=['post'], serializer_class=AddMemberSerializer)
    def add_member(self, request, pk=None):
        project = self.get_object()
        if not IsProjectOwnerOrAdmin().has_object_permission(request, self, project):
            return Response(
                {'error': 'You do not have permission to add members.'},
                status=status.HTTP_403_FORBIDDEN,
            )
        serializer = AddMemberSerializer(data=request.data, context={'project': project})
        serializer.is_valid(raise_exception=True)
        member = ProjectMember.objects.create(
            project=project,
            user=serializer.validated_data['user'],
            role=serializer.validated_data.get('role', ProjectMember.Role.MEMBER),
            added_by=request.user,
        )
        return Response(
            ProjectMemberSerializer(member, context={'request': request}).data,
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=['delete'])
    def remove_member(self, request, pk=None):
        project = self.get_object()
        if not IsProjectOwnerOrAdmin().has_object_permission(request, self, project):
            return Response(
                {'error': 'You do not have permission to remove members.'},
                status=status.HTTP_403_FORBIDDEN,
            )
        user_id = request.data.get('user_id') or request.query_params.get('user_id')
        if not user_id:
            return Response({'error': 'user_id is required.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            member = project.members.get(user_id=user_id)
            if member.user == project.owner:
                return Response(
                    {'error': 'Cannot remove the project owner.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            member.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except ProjectMember.DoesNotExist:
            return Response({'error': 'Member not found.'}, status=status.HTTP_404_NOT_FOUND)

    @action(detail=True, methods=['patch'])
    def update_member_role(self, request, pk=None):
        project = self.get_object()
        if not IsProjectOwnerOrAdmin().has_object_permission(request, self, project):
            return Response(
                {'error': 'You do not have permission to update member roles.'},
                status=status.HTTP_403_FORBIDDEN,
            )
        user_id = request.data.get('user_id')
        role = request.data.get('role')
        if not user_id or not role:
            return Response(
                {'error': 'user_id and role are required.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        try:
            member = project.members.get(user_id=user_id)
            if member.user == project.owner:
                return Response(
                    {'error': 'Cannot change the project owner role.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            member.role = role
            member.save(update_fields=['role'])
            return Response(ProjectMemberSerializer(member, context={'request': request}).data)
        except ProjectMember.DoesNotExist:
            return Response({'error': 'Member not found.'}, status=status.HTTP_404_NOT_FOUND)
