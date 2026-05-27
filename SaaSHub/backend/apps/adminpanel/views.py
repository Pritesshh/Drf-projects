from django.contrib.auth import get_user_model
from django.db.models import Count, Q
from django.utils import timezone
from datetime import timedelta

from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

from apps.projects.models import Project
from apps.tasks.models import Task
from apps.activity_logs.models import ActivityLog

from .serializers import AdminUserSerializer, AdminBanSerializer

User = get_user_model()


@api_view(['GET'])
@permission_classes([permissions.IsAdminUser])
def admin_stats(request):
    now = timezone.now()
    week_ago = now - timedelta(days=7)

    total_users = User.objects.count()
    active_users = User.objects.filter(is_active=True, last_seen__gte=week_ago).count()
    online_users = User.objects.filter(is_active=True, is_online=True).count()
    banned_users = User.objects.filter(is_active=False).count()
    new_registrations = User.objects.filter(date_joined__gte=week_ago).count()

    total_projects = Project.objects.count()
    active_projects = Project.objects.filter(status='active').count()

    total_tasks = Task.objects.count()
    completed_tasks = Task.objects.filter(status='done').count()

    recent_activity = ActivityLog.objects.filter(created_at__gte=week_ago).count()
    login_count = ActivityLog.objects.filter(event_type='login', created_at__gte=week_ago).count()
    registration_count = ActivityLog.objects.filter(event_type='registration', created_at__gte=week_ago).count()

    return Response({
        'total_users': total_users,
        'active_users': active_users,
        'online_users': online_users,
        'banned_users': banned_users,
        'new_registrations_7d': new_registrations,
        'total_projects': total_projects,
        'active_projects': active_projects,
        'total_tasks': total_tasks,
        'completed_tasks': completed_tasks,
        'recent_activity_7d': recent_activity,
        'login_count_7d': login_count,
        'registration_count_7d': registration_count,
    })


@api_view(['GET'])
@permission_classes([permissions.IsAdminUser])
def admin_users(request):
    search = request.query_params.get('search', '')
    role = request.query_params.get('role', '')
    status_filter = request.query_params.get('status', '')

    users = User.objects.all().order_by('-date_joined')

    if search:
        users = users.filter(
            Q(email__icontains=search) |
            Q(display_name__icontains=search) |
            Q(username__icontains=search)
        )
    if role:
        users = users.filter(role=role)
    if status_filter == 'active':
        users = users.filter(is_active=True)
    elif status_filter == 'banned':
        users = users.filter(is_active=False)
    elif status_filter == 'online':
        users = users.filter(is_online=True)

    serializer = AdminUserSerializer(users, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAdminUser])
def admin_ban_user(request, user_id):
    try:
        user = User.objects.get(id=user_id)
    except User.DoesNotExist:
        return Response({'error': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)

    serializer = AdminBanSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    user.is_active = serializer.validated_data['is_active']
    user.save(update_fields=['is_active'])

    from apps.activity_logs.services import log_activity
    event_type = 'user_banned' if not user.is_active else 'user_unbanned'
    log_activity(
        user=request.user,
        event_type=event_type,
        description=f"{'Banned' if not user.is_active else 'Unbanned'} user {user.display_name}",
        metadata={'target_user_id': user.id, 'reason': serializer.validated_data.get('reason', '')},
        ip_address=request.META.get('REMOTE_ADDR'),
    )

    return Response(AdminUserSerializer(user).data)


@api_view(['DELETE'])
@permission_classes([permissions.IsAdminUser])
def admin_delete_user(request, user_id):
    try:
        user = User.objects.get(id=user_id)
    except User.DoesNotExist:
        return Response({'error': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)

    if user.is_superuser:
        return Response({'error': 'Cannot delete superuser.'}, status=status.HTTP_403_FORBIDDEN)

    from apps.activity_logs.services import log_activity
    log_activity(
        user=request.user,
        event_type='user_banned',
        description=f"Deleted user {user.display_name}",
        metadata={'deleted_user_id': user.id},
        ip_address=request.META.get('REMOTE_ADDR'),
    )

    user.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['GET'])
@permission_classes([permissions.IsAdminUser])
def admin_projects(request):
    search = request.query_params.get('search', '')
    status_filter = request.query_params.get('status', '')

    projects = Project.objects.select_related('owner').all().order_by('-created_at')

    if search:
        projects = projects.filter(
            Q(name__icontains=search) |
            Q(key__icontains=search) |
            Q(owner__display_name__icontains=search)
        )
    if status_filter:
        projects = projects.filter(status=status_filter)

    from apps.projects.serializers import ProjectSerializer
    serializer = ProjectSerializer(projects, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAdminUser])
def admin_activity(request):
    from apps.activity_logs.serializers import ActivityLogSerializer

    event_type = request.query_params.get('event_type', '')
    search = request.query_params.get('search', '')

    logs = ActivityLog.objects.select_related('user').all().order_by('-created_at')

    if event_type:
        logs = logs.filter(event_type=event_type)
    if search:
        logs = logs.filter(
            Q(description__icontains=search) |
            Q(user__display_name__icontains=search)
        )

    page_size = int(request.query_params.get('page_size', 50))
    logs = logs[:page_size]

    serializer = ActivityLogSerializer(logs, many=True)
    return Response(serializer.data)
