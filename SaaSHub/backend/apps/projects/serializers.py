from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import Project, ProjectMember

User = get_user_model()


class UserBasicSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'display_name', 'avatar')


class ProjectMemberSerializer(serializers.ModelSerializer):
    user = UserBasicSerializer(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(), source='user', write_only=True
    )

    class Meta:
        model = ProjectMember
        fields = ('id', 'user', 'user_id', 'role', 'created_at')
        read_only_fields = ('id', 'created_at')


class AddMemberSerializer(serializers.Serializer):
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(), source='user'
    )
    role = serializers.ChoiceField(choices=ProjectMember.Role.choices, default=ProjectMember.Role.MEMBER)

    def validate(self, attrs):
        project = self.context.get('project')
        user = attrs['user']
        if ProjectMember.objects.filter(project=project, user=user).exists():
            raise serializers.ValidationError('User is already a member of this project.')
        return attrs


class ProjectSerializer(serializers.ModelSerializer):
    owner = UserBasicSerializer(read_only=True)
    lead = UserBasicSerializer(read_only=True)
    member_count = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = (
            'id', 'name', 'description', 'key', 'owner', 'lead',
            'status', 'priority', 'start_date', 'due_date',
            'member_count', 'created_at', 'updated_at',
        )
        read_only_fields = ('id', 'owner', 'created_at', 'updated_at')

    def get_member_count(self, obj) -> int:
        return obj.members.count()


class ProjectDetailSerializer(serializers.ModelSerializer):
    owner = UserBasicSerializer(read_only=True)
    lead = UserBasicSerializer(read_only=True)
    members = ProjectMemberSerializer(many=True, read_only=True)
    members_count = serializers.SerializerMethodField()
    task_count = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = (
            'id', 'name', 'description', 'key', 'owner', 'lead',
            'status', 'priority', 'start_date', 'due_date',
            'members', 'members_count', 'task_count',
            'created_at', 'updated_at',
        )
        read_only_fields = ('id', 'owner', 'created_at', 'updated_at')

    def get_members_count(self, obj) -> int:
        return obj.members.count()

    def get_task_count(self, obj) -> int:
        return obj.tasks.count()


class ProjectCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = (
            'name', 'description', 'key', 'lead',
            'status', 'priority', 'start_date', 'due_date',
        )

    def validate_key(self, value):
        if Project.objects.filter(key__iexact=value).exists():
            raise serializers.ValidationError('A project with this key already exists.')
        return value.upper()

    def create(self, validated_data):
        validated_data['owner'] = self.context['request'].user
        project = super().create(validated_data)
        ProjectMember.objects.create(
            project=project,
            user=validated_data['owner'],
            role=ProjectMember.Role.ADMIN,
            added_by=validated_data['owner'],
        )
        return project
