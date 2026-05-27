from django.contrib.auth import get_user_model
from .models import ActivityLog

User = get_user_model()


def log_activity(
    user,
    event_type,
    description='',
    metadata=None,
    ip_address=None,
    user_agent='',
):
    if isinstance(user, User) and not user.pk:
        return None

    return ActivityLog.objects.create(
        user=user if isinstance(user, User) and user.pk else None,
        event_type=event_type,
        description=description,
        metadata=metadata or {},
        ip_address=ip_address,
        user_agent=user_agent or '',
    )


def get_user_activity(user, limit=50):
    return ActivityLog.objects.filter(user=user)[:limit]


def get_recent_activity(limit=50, event_type=None):
    qs = ActivityLog.objects.all()
    if event_type:
        qs = qs.filter(event_type=event_type)
    return qs[:limit]


def get_activity_stats():
    from django.db.models import Count
    return (
        ActivityLog.objects
        .values('event_type')
        .annotate(count=Count('id'))
        .order_by('-count')
    )
