from django.db import transaction
from django.utils import timezone
from django.contrib.auth import get_user_model

from .models import Project, ProjectMember

User = get_user_model()


def create_project(*, name, key, owner, description='', lead=None, priority='medium'):
    with transaction.atomic():
        project = Project.objects.create(
            name=name,
            key=key.upper(),
            description=description,
            owner=owner,
            lead=lead,
            priority=priority,
        )
        ProjectMember.objects.create(
            project=project,
            user=owner,
            role=ProjectMember.Role.ADMIN,
            added_by=owner,
        )
        if lead and lead != owner:
            ProjectMember.objects.create(
                project=project,
                user=lead,
                role=ProjectMember.Role.MANAGER,
                added_by=owner,
            )
    return project


def update_project(project, **kwargs):
    for field, value in kwargs.items():
        if value is not None and hasattr(project, field):
            setattr(project, field, value)
    project.save()
    return project


def archive_project(project):
    project.status = Project.Status.ARCHIVED
    project.save(update_fields=['status', 'updated_at'])
    return project


def restore_project(project):
    project.status = Project.Status.ACTIVE
    project.save(update_fields=['status', 'updated_at'])
    return project


def add_member(project, user, role='member', added_by=None):
    member, created = ProjectMember.objects.get_or_create(
        project=project,
        user=user,
        defaults={'role': role, 'added_by': added_by},
    )
    if not created:
        member.role = role
        member.save(update_fields=['role'])
    return member, created


def remove_member(project, user):
    deleted, _ = ProjectMember.objects.filter(project=project, user=user).delete()
    return deleted > 0


def get_project_members(project):
    return ProjectMember.objects.filter(project=project).select_related('user')


def get_user_projects(user):
    from django.db.models import Q
    return Project.objects.filter(
        Q(owner=user) | Q(members__user=user),
    ).distinct()
