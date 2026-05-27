from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _


class Task(models.Model):
    class Status(models.TextChoices):
        BACKLOG = 'backlog', _('Backlog')
        TODO = 'todo', _('To Do')
        IN_PROGRESS = 'in_progress', _('In Progress')
        IN_REVIEW = 'in_review', _('In Review')
        DONE = 'done', _('Done')
        CANCELLED = 'cancelled', _('Cancelled')

    class Priority(models.TextChoices):
        NONE = 'none', _('None')
        LOW = 'low', _('Low')
        MEDIUM = 'medium', _('Medium')
        HIGH = 'high', _('High')
        URGENT = 'urgent', _('Urgent')

    class Type(models.TextChoices):
        FEATURE = 'feature', _('Feature')
        BUG = 'bug', _('Bug')
        IMPROVEMENT = 'improvement', _('Improvement')
        TASK = 'task', _('Task')
        EPIC = 'epic', _('Epic')

    title = models.CharField(_('title'), max_length=500)
    description = models.TextField(_('description'), blank=True, default='')
    project = models.ForeignKey(
        'projects.Project',
        on_delete=models.CASCADE,
        related_name='tasks',
        verbose_name=_('project'),
    )
    assignee = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='assigned_tasks',
        verbose_name=_('assignee'),
    )
    reporter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reported_tasks',
        verbose_name=_('reporter'),
    )
    status = models.CharField(
        _('status'),
        max_length=20,
        choices=Status.choices,
        default=Status.BACKLOG,
    )
    priority = models.CharField(
        _('priority'),
        max_length=10,
        choices=Priority.choices,
        default=Priority.NONE,
    )
    type = models.CharField(
        _('type'),
        max_length=20,
        choices=Type.choices,
        default=Type.TASK,
    )
    parent = models.ForeignKey(
        'self',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='subtasks',
        verbose_name=_('parent task'),
    )
    order = models.FloatField(_('order'), default=0)
    due_date = models.DateTimeField(_('due date'), null=True, blank=True)
    estimated_hours = models.DecimalField(_('estimated hours'), max_digits=8, decimal_places=2, null=True, blank=True)
    actual_hours = models.DecimalField(_('actual hours'), max_digits=8, decimal_places=2, null=True, blank=True)
    labels = models.JSONField(_('labels'), default=list, blank=True)
    attachments = models.JSONField(_('attachments'), default=list, blank=True)
    is_blocked = models.BooleanField(_('is blocked'), default=False)
    blocked_by = models.ForeignKey(
        'self',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='blocks',
        verbose_name=_('blocked by'),
    )
    start_date = models.DateTimeField(_('start date'), null=True, blank=True)
    completed_at = models.DateTimeField(_('completed at'), null=True, blank=True)
    created_at = models.DateTimeField(_('created at'), auto_now_add=True)
    updated_at = models.DateTimeField(_('updated at'), auto_now=True)

    class Meta:
        verbose_name = _('task')
        verbose_name_plural = _('tasks')
        ordering = ['order', '-created_at']

    def __str__(self) -> str:
        return f'{self.project.key}-{self.id}: {self.title}'


class TaskComment(models.Model):
    task = models.ForeignKey(
        Task,
        on_delete=models.CASCADE,
        related_name='comments',
        verbose_name=_('task'),
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='task_comments',
        verbose_name=_('author'),
    )
    content = models.TextField(_('content'))
    parent = models.ForeignKey(
        'self',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='replies',
        verbose_name=_('parent comment'),
    )
    created_at = models.DateTimeField(_('created at'), auto_now_add=True)
    updated_at = models.DateTimeField(_('updated at'), auto_now=True)

    class Meta:
        verbose_name = _('task comment')
        verbose_name_plural = _('task comments')
        ordering = ['created_at']

    def __str__(self) -> str:
        return f'Comment by {self.author.display_name} on {self.task}'


class TaskActivity(models.Model):
    class Action(models.TextChoices):
        CREATED = 'created', _('Created')
        UPDATED = 'updated', _('Updated')
        STATUS_CHANGED = 'status_changed', _('Status Changed')
        ASSIGNED = 'assigned', _('Assigned')
        UNASSIGNED = 'unassigned', _('Unassigned')
        COMMENTED = 'commented', _('Commented')
        PRIORITY_CHANGED = 'priority_changed', _('Priority Changed')
        MOVED = 'moved', _('Moved')
        ARCHIVED = 'archived', _('Archived')
        RESTORED = 'restored', _('Restored')

    task = models.ForeignKey(
        Task,
        on_delete=models.CASCADE,
        related_name='activities',
        verbose_name=_('task'),
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='task_activities',
        verbose_name=_('user'),
    )
    action = models.CharField(_('action'), max_length=30, choices=Action.choices)
    field_name = models.CharField(_('field name'), max_length=50, null=True, blank=True)
    old_value = models.TextField(_('old value'), null=True, blank=True)
    new_value = models.TextField(_('new value'), null=True, blank=True)
    created_at = models.DateTimeField(_('created at'), auto_now_add=True)

    class Meta:
        verbose_name = _('task activity')
        verbose_name_plural = _('task activities')
        ordering = ['-created_at']

    def __str__(self) -> str:
        return f'{self.action} on {self.task} by {self.user.display_name if self.user else "system"}'
