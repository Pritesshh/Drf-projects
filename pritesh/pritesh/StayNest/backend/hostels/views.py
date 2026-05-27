from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Hostel
from .serializers import HostelSerializer


class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user and request.user.is_staff


class HostelViewSet(viewsets.ModelViewSet):
    queryset = Hostel.objects.filter(is_active=True)
    serializer_class = HostelSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'city', 'address', 'description']
    ordering_fields = ['price', 'created_at']

    def get_queryset(self):
        qs = super().get_queryset()
        city = self.request.query_params.get('city')
        gender = self.request.query_params.get('gender')
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        search = self.request.query_params.get('search')

        if city:
            qs = qs.filter(city__icontains=city)
        if gender:
            qs = qs.filter(gender_type=gender)
        if min_price:
            qs = qs.filter(price__gte=min_price)
        if max_price:
            qs = qs.filter(price__lte=max_price)
        if search:
            qs = qs.filter(
                Q(name__icontains=search) |
                Q(city__icontains=search) |
                Q(address__icontains=search) |
                Q(description__icontains=search)
            )
        return qs

    @action(detail=False, methods=['get'])
    def cities(self, request):
        cities = (self.get_queryset()
                  .values_list('city', flat=True)
                  .distinct().order_by('city'))
        return Response(list(cities))
