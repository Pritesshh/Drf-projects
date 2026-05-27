from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _


class ActivityLog(models.Model):
    class EventType(models.TextChoices):
        LOGIN = 'login', _('Login')
        LOGOUT = 'logout', _('Logout')
        REGISTRATION = 'registration', _('Registration')
        PROJECT_CREATED = 'project_created', _('Project Created')
        PROJECT_UPDATED = 'project_updated', _('Project Updated')
        PROJECT_DELETED = 'project_deleted', _('Project Deleted')
        PROJECT_ARCHIVED = 'project_archived', _('Project Archived')
        TASK_CREATED = 'task_created', _('Task Created')
        TASK_UPDATED = 'task_updated', _('Task Updated')
        TASK_DELETED = 'task_deleted', _('Task Deleted')
        TASK_COMPLETED = 'task_completed', _('Task Completed')
        TASK_COMMENTED = 'task_commented', _('Task Commented')
        MEMBER_ADDED = 'member_added', _('Member Added')
        MEMBER_REMOVED = 'member_removed', _('Member Removed')
        ROLE_CHANGED = 'role_changed', _('Role Changed')
        USER_BANNED = 'user_banned', _('User Banned')
        USER_UNBANNED = 'user_unbanned', _('User Unbanned')

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='activity_logs',
        verbose_name=_('user'),
    )
    event_type = models.CharField(
        _('event type'), max_length=30, choices=EventType.choices,
    )
    description = models.TextField(_('description'), blank=True, default='')
    metadata = models.JSONField(_('metadata'), default=dict, blank=True)
    ip_address = models.GenericIPAddressField(_('IP address'), null=True, blank=True)
    user_agent = models.TextField(_('user agent'), blank=True, default='')
    created_at = models.DateTimeField(_('created at'), auto_now_add=True)

    class Meta:
        verbose_name = _('activity log')
        verbose_name_plural = _('activity logs')
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['-created_at']),
            models.Index(fields=['event_type', '-created_at']),
            models.Index(fields=['user', '-created_at']),
        ]

    def __str__(self) -> str:
        return f'{self.get_event_type_display()} by {self.user.display_name if self.user else "anonymous"} at {self.created_at}'
