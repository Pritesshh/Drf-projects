from django.db.models.signals import post_save
from django.dispatch import receiver

from apps.activity_logs.services import log_activity
from .models import Project


@receiver(post_save, sender=Project)
def track_project_activity(sender, instance, created, **kwargs):
    if created:
        log_activity(
            user=instance.owner,
            event_type='project_created',
            description=f'{instance.owner.display_name} created project {instance.name}',
            metadata={'project_id': instance.id, 'project_key': instance.key, 'project_name': instance.name},
        )
    else:
        log_activity(
            user=instance.owner,
            event_type='project_updated',
            description=f'{instance.owner.display_name} updated project {instance.name}',
            metadata={'project_id': instance.id, 'project_key': instance.key, 'project_name': instance.name},
        )
