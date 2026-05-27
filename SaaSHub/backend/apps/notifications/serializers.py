from rest_framework import serializers
from .models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    actor_name = serializers.SerializerMethodField()

    class Meta:
        model = Notification
        fields = (
            'id', 'recipient', 'actor', 'actor_name',
            'type', 'title', 'message', 'link', 'metadata',
            'is_read', 'read_at', 'created_at',
        )
        read_only_fields = (
            'id', 'recipient', 'created_at',
        )

    def get_actor_name(self, obj):
        if obj.actor:
            return obj.actor.display_name
        return None


class MarkReadSerializer(serializers.Serializer):
    notification_id = serializers.IntegerField(required=False)
    mark_all = serializers.BooleanField(default=False)
