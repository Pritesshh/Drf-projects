from django.conf import settings
from django.db import connection
from django.utils import timezone
from rest_framework import permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def health_check(request):
    db_status = 'healthy'
    try:
        connection.ensure_connection()
    except Exception:
        db_status = 'unhealthy'

    return Response(
        {
            'status': 'healthy' if db_status == 'healthy' else 'unhealthy',
            'database': db_status,
            'timestamp': timezone.now().isoformat(),
            'debug': settings.DEBUG,
        },
        status=status.HTTP_200_OK if db_status == 'healthy' else status.HTTP_503_SERVICE_UNAVAILABLE,
    )
