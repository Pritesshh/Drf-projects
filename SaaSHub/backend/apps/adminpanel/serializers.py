from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class AdminUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = (
            'id', 'email', 'username', 'display_name', 'role',
            'is_active', 'is_staff', 'is_superuser', 'is_online',
            'last_seen', 'date_joined', 'created_at', 'updated_at',
        )
        read_only_fields = (
            'id', 'email', 'is_staff', 'is_superuser',
            'date_joined', 'created_at', 'updated_at',
        )


class AdminBanSerializer(serializers.Serializer):
    is_active = serializers.BooleanField()
    reason = serializers.CharField(required=False, allow_blank=True)
