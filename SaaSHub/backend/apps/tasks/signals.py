from django.db.models.signals import post_save
from django.dispatch import receiver

from apps.activity_logs.services import log_activity
from .models import Task


@receiver(post_save, sender=Task)
def track_task_activity(sender, instance, created, **kwargs):
    user = instance.reporter or instance.assignee
    if not user:
        return

    if created:
        log_activity(
            user=user,
            event_type='task_created',
            description=f'{user.display_name} created task {instance.title}',
            metadata={
                'task_id': instance.id, 'project_id': instance.project_id,
                'task_title': instance.title, 'task_status': instance.status,
            },
        )
