from django.contrib.auth import get_user_model
from django.db.models import Count, Q
from django.utils import timezone
from datetime import timedelta

User = get_user_model()


def get_dashboard_stats():
    now = timezone.now()
    today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    week_ago = now - timedelta(days=7)

    total_users = User.objects.filter(is_active=True).count()
    active_users = User.objects.filter(is_active=True, last_seen__gte=week_ago).count()
    online_users = User.objects.filter(is_active=True, is_online=True).count()
    new_registrations = User.objects.filter(date_joined__gte=week_ago).count()

    from apps.projects.models import Project
    total_projects = Project.objects.filter(status__in=['active', 'completed']).count()
    active_projects = Project.objects.filter(status='active').count()

    from apps.tasks.models import Task
    total_tasks = Task.objects.count()
    completed_tasks = Task.objects.filter(status='done').count()
    in_progress_tasks = Task.objects.filter(status='in_progress').count()
    overdue_tasks = Task.objects.filter(
        due_date__lt=now, status__in=['backlog', 'todo', 'in_progress', 'in_review'],
    ).count()

    return {
        'total_users': total_users,
        'active_users': active_users,
        'online_users': online_users,
        'new_registrations_7d': new_registrations,
        'total_projects': total_projects,
        'active_projects': active_projects,
        'total_tasks': total_tasks,
        'completed_tasks': completed_tasks,
        'in_progress_tasks': in_progress_tasks,
        'overdue_tasks': overdue_tasks,
        'completion_rate': round((completed_tasks / total_tasks * 100), 1) if total_tasks else 0,
    }


def get_user_stats(user_id):
    from apps.projects.models import Project, ProjectMember
    from apps.tasks.models import Task

    projects = Project.objects.filter(
        Q(owner_id=user_id) | Q(members__user_id=user_id),
    ).distinct().count()

    assigned_tasks = Task.objects.filter(assignee_id=user_id).count()
    completed_tasks = Task.objects.filter(assignee_id=user_id, status='done').count()

    return {
        'projects_count': projects,
        'assigned_tasks': assigned_tasks,
        'completed_tasks': completed_tasks,
        'completion_rate': round((completed_tasks / assigned_tasks * 100), 1) if assigned_tasks else 0,
    }
