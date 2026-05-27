from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from . import services
from .serializers import DashboardStatsSerializer, UserStatsSerializer


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def dashboard_stats(request):
    stats = services.get_dashboard_stats()
    serializer = DashboardStatsSerializer(stats)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def my_stats(request):
    stats = services.get_user_stats(request.user.id)
    serializer = UserStatsSerializer(stats)
    return Response(serializer.data)
