from django.contrib.auth.signals import user_logged_in, user_logged_out
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.conf import settings

from apps.activity_logs.services import log_activity


@receiver(user_logged_in)
def track_login(sender, request, user, **kwargs):
    log_activity(
        user=user,
        event_type='login',
        description=f'{user.display_name} logged in',
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', ''),
    )


@receiver(user_logged_out)
def track_logout(sender, request, user, **kwargs):
    if user:
        log_activity(
            user=user,
            event_type='logout',
            description=f'{user.display_name} logged out',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', ''),
        )


@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def track_registration(sender, instance, created, **kwargs):
    if created:
        log_activity(
            user=instance,
            event_type='registration',
            description=f'{instance.display_name} registered a new account',
        )
