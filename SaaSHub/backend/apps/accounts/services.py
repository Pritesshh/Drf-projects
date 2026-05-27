from django.contrib.auth import get_user_model
from django.utils import timezone

User = get_user_model()


def update_last_seen(user):
    user.last_seen = timezone.now()
    user.is_online = True
    user.save(update_fields=['last_seen', 'is_online'])


def set_user_offline(user):
    user.is_online = False
    user.last_seen = timezone.now()
    user.save(update_fields=['is_online', 'last_seen'])


def get_user_by_email(email):
    try:
        return User.objects.get(email__iexact=email)
    except User.DoesNotExist:
        return None


def search_users(query, limit=20):
    from django.db.models import Q
    return User.objects.filter(
        Q(display_name__icontains=query) |
        Q(email__icontains=query) |
        Q(username__icontains=query)
    ).filter(is_active=True)[:limit]
