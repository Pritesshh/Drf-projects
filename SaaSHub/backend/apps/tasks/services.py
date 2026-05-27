from django.db import transaction
from django.db.models import Max
from django.utils import timezone

from .models import Task, TaskComment, TaskActivity


def create_task(*, title, project, reporter, description='', assignee=None,
                priority='none', type='task', due_date=None, parent=None):
    with transaction.atomic():
        last_order = Task.objects.filter(project=project).aggregate(
            max_order=Max('order')
        )['max_order'] or 0

        task = Task.objects.create(
            title=title,
            description=description,
            project=project,
            reporter=reporter,
            assignee=assignee,
            priority=priority,
            type=type,
            due_date=due_date,
            parent=parent,
            order=last_order + 1,
            status=Task.Status.BACKLOG,
        )

        TaskActivity.objects.create(
            task=task,
            user=reporter,
            action=TaskActivity.Action.CREATED,
        )

    return task


def update_task(task, user, **kwargs):
    with transaction.atomic():
        for field, value in kwargs.items():
            if value is not None and hasattr(task, field):
                old_value = getattr(task, field)
                if old_value != value:
                    setattr(task, field, value)
                    field_name = field.replace('_', ' ').title()
                    TaskActivity.objects.create(
                        task=task,
                        user=user,
                        action=TaskActivity.Action.UPDATED,
                        field_name=field,
                        old_value=str(old_value) if old_value else None,
                        new_value=str(value) if value else None,
                    )
        task.save()
    return task


def change_task_status(task, user, new_status):
    old_status = task.status
    if old_status == new_status:
        return task

    task.status = new_status
    if new_status == Task.Status.DONE:
        task.completed_at = timezone.now()
    task.save()

    TaskActivity.objects.create(
        task=task,
        user=user,
        action=TaskActivity.Action.STATUS_CHANGED,
        field_name='status',
        old_value=old_status,
        new_value=new_status,
    )
    return task


def assign_task(task, user, assignee):
    old_assignee = task.assignee
    task.assignee = assignee
    task.save(update_fields=['assignee'])

    if old_assignee and assignee:
        action = TaskActivity.Action.ASSIGNED
    elif assignee:
        action = TaskActivity.Action.ASSIGNED
    else:
        action = TaskActivity.Action.UNASSIGNED

    TaskActivity.objects.create(
        task=task,
        user=user,
        action=action,
        field_name='assignee',
        old_value=str(old_assignee.id) if old_assignee else None,
        new_value=str(assignee.id) if assignee else None,
    )
    return task


def add_comment(task, author, content, parent=None):
    comment = TaskComment.objects.create(
        task=task,
        author=author,
        content=content,
        parent=parent,
    )

    TaskActivity.objects.create(
        task=task,
        user=author,
        action=TaskActivity.Action.COMMENTED,
    )
    return comment


def reorder_tasks(task_ids, status=None):
    with transaction.atomic():
        for index, task_id in enumerate(task_ids):
            update_kwargs = {'order': index}
            if status:
                update_kwargs['status'] = status
            Task.objects.filter(id=task_id).update(**update_kwargs)


def get_project_tasks(project, status=None):
    tasks = Task.objects.filter(project=project)
    if status:
        tasks = tasks.filter(status=status)
    return tasks.select_related('assignee', 'reporter').order_by('order')
