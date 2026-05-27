from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Notification
from .serializers import NotificationSerializer, MarkReadSerializer
from . import services


class NotificationViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return Notification.objects.filter(recipient=self.request.user)

    @action(detail=False, methods=['get'])
    def unread_count(self, request):
        count = services.get_unread_count(request.user)
        return Response({'count': count})

    @action(detail=False, methods=['post'])
    def mark_read(self, request):
        serializer = MarkReadSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        if serializer.validated_data.get('mark_all'):
            updated = services.mark_all_as_read(request.user)
            return Response({'marked': updated})

        notification_id = serializer.validated_data.get('notification_id')
        if notification_id:
            notification = services.mark_as_read(notification_id, request.user)
            if notification:
                return Response({'marked': 1})
            return Response(
                {'error': 'Notification not found.'},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(
            {'error': 'notification_id or mark_all required.'},
            status=status.HTTP_400_BAD_REQUEST,
        )
