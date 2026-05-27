from django.utils import timezone
from .models import Notification


def create_notification(
    recipient,
    type,
    title,
    actor=None,
    message='',
    link='',
    metadata=None,
):
    notification = Notification.objects.create(
        recipient=recipient,
        actor=actor,
        type=type,
        title=title,
        message=message,
        link=link,
        metadata=metadata or {},
    )
    return notification


def mark_as_read(notification_id, user):
    notification = Notification.objects.filter(
        id=notification_id, recipient=user,
    ).first()
    if notification:
        notification.is_read = True
        notification.read_at = timezone.now()
        notification.save(update_fields=['is_read', 'read_at'])
    return notification


def mark_all_as_read(user):
    updated = Notification.objects.filter(
        recipient=user, is_read=False,
    ).update(is_read=True, read_at=timezone.now())
    return updated


def get_unread_count(user):
    return Notification.objects.filter(
        recipient=user, is_read=False,
    ).count()


def get_notifications(user, limit=50, unread_first=True):
    qs = Notification.objects.filter(recipient=user)
    if unread_first:
        qs = qs.order_by('-is_read', '-created_at')
    return qs[:limit]
