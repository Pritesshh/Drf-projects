from rest_framework import serializers
from .models import ActivityLog


class ActivityLogSerializer(serializers.ModelSerializer):
    user_name = serializers.SerializerMethodField()

    class Meta:
        model = ActivityLog
        fields = (
            'id', 'user', 'user_name', 'event_type', 'description',
            'metadata', 'ip_address', 'created_at',
        )
        read_only_fields = ('id', 'created_at')

    def get_user_name(self, obj):
        if obj.user:
            return obj.user.display_name or obj.user.email
        return 'System'
