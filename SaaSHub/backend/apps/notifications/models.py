from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _


class Notification(models.Model):
    class Type(models.TextChoices):
        TASK_ASSIGNED = 'task_assigned', _('Task Assigned')
        TASK_COMMENTED = 'task_commented', _('Task Commented')
        TASK_UPDATED = 'task_updated', _('Task Updated')
        TASK_COMPLETED = 'task_completed', _('Task Completed')
        PROJECT_INVITE = 'project_invite', _('Project Invite')
        PROJECT_UPDATED = 'project_updated', _('Project Updated')
        MENTION = 'mention', _('Mention')
        DEADLINE_REMINDER = 'deadline_reminder', _('Deadline Reminder')
        ROLE_CHANGED = 'role_changed', _('Role Changed')

    recipient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='notifications',
        verbose_name=_('recipient'),
    )
    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='acted_notifications',
        verbose_name=_('actor'),
    )
    type = models.CharField(
        _('type'), max_length=30, choices=Type.choices,
    )
    title = models.CharField(_('title'), max_length=255)
    message = models.TextField(_('message'), blank=True, default='')
    link = models.CharField(_('link'), max_length=500, blank=True, default='')
    metadata = models.JSONField(_('metadata'), default=dict, blank=True)
    is_read = models.BooleanField(_('is read'), default=False)
    read_at = models.DateTimeField(_('read at'), null=True, blank=True)
    created_at = models.DateTimeField(_('created at'), auto_now_add=True)

    class Meta:
        verbose_name = _('notification')
        verbose_name_plural = _('notifications')
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['recipient', 'is_read', '-created_at']),
        ]

    def __str__(self) -> str:
        return f'{self.get_type_display()} for {self.recipient.display_name}'
