from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import Task, TaskActivity, TaskComment

User = get_user_model()


class UserBasicSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'display_name', 'avatar')


class TaskCommentSerializer(serializers.ModelSerializer):
    author = UserBasicSerializer(read_only=True)
    replies = serializers.SerializerMethodField()

    class Meta:
        model = TaskComment
        fields = ('id', 'task', 'author', 'content', 'parent', 'replies', 'created_at', 'updated_at')
        read_only_fields = ('id', 'author', 'created_at', 'updated_at')

    def get_replies(self, obj):
        if obj.parent is None:
            replies = obj.replies.all()
            return TaskCommentSerializer(replies, many=True, context=self.context).data
        return []

    def validate(self, attrs):
        attrs['author'] = self.context['request'].user
        return attrs


class TaskActivitySerializer(serializers.ModelSerializer):
    user = UserBasicSerializer(read_only=True)

    class Meta:
        model = TaskActivity
        fields = ('id', 'task', 'user', 'action', 'field_name', 'old_value', 'new_value', 'created_at')
        read_only_fields = ('id', 'created_at')


class TaskListSerializer(serializers.ModelSerializer):
    assignee = UserBasicSerializer(read_only=True)
    reporter = UserBasicSerializer(read_only=True)

    class Meta:
        model = Task
        fields = (
            'id', 'title', 'project', 'assignee', 'reporter',
            'status', 'priority', 'type', 'order',
            'due_date', 'labels', 'is_blocked',
            'created_at', 'updated_at',
        )


class TaskDetailSerializer(serializers.ModelSerializer):
    assignee = UserBasicSerializer(read_only=True)
    reporter = UserBasicSerializer(read_only=True)
    parent = serializers.PrimaryKeyRelatedField(read_only=True)
    subtasks = TaskListSerializer(many=True, read_only=True)
    comments = TaskCommentSerializer(many=True, read_only=True)
    activities = TaskActivitySerializer(many=True, read_only=True)

    class Meta:
        model = Task
        fields = (
            'id', 'title', 'description', 'project',
            'assignee', 'reporter', 'status', 'priority', 'type',
            'parent', 'subtasks', 'order',
            'due_date', 'estimated_hours', 'actual_hours',
            'labels', 'attachments', 'is_blocked', 'blocked_by',
            'start_date', 'completed_at',
            'comments', 'activities',
            'created_at', 'updated_at',
        )
        read_only_fields = ('id', 'completed_at', 'created_at', 'updated_at')


class TaskCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = (
            'title', 'description', 'project', 'assignee',
            'status', 'priority', 'type', 'parent',
            'order', 'due_date', 'estimated_hours',
            'labels', 'attachments', 'is_blocked', 'blocked_by',
            'start_date',
        )

    def validate_project(self, value):
        user = self.context['request'].user
        if not value.members.filter(user=user).exists() and not user.is_superuser:
            raise serializers.ValidationError('You are not a member of this project.')
        return value

    def create(self, validated_data):
        validated_data['reporter'] = self.context['request'].user
        return super().create(validated_data)


class TaskBulkUpdateSerializer(serializers.Serializer):
    task_ids = serializers.ListField(child=serializers.IntegerField())
    status = serializers.ChoiceField(choices=Task.Status.choices, required=False)
    assignee = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(), required=False, allow_null=True
    )
    priority = serializers.ChoiceField(choices=Task.Priority.choices, required=False)

    def validate_task_ids(self, value):
        if not value:
            raise serializers.ValidationError('At least one task ID is required.')
        tasks = Task.objects.filter(id__in=value)
        if len(tasks) != len(value):
            invalid = set(value) - set(tasks.values_list('id', flat=True))
            raise serializers.ValidationError(f'Invalid task IDs: {invalid}')
        return value

    def update(self, instance, validated_data):
        tasks = Task.objects.filter(id__in=validated_data['task_ids'])
        update_fields = {}
        if 'status' in validated_data:
            update_fields['status'] = validated_data['status']
        if 'assignee' in validated_data:
            update_fields['assignee'] = validated_data['assignee']
        if 'priority' in validated_data:
            update_fields['priority'] = validated_data['priority']
        tasks.update(**update_fields)
        return tasks
