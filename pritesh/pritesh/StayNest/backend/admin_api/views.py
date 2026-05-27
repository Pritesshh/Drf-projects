from rest_framework import generics, permissions
from hostels.models import Hostel
from bookings.models import Booking
from hostels.serializers import HostelSerializer
from bookings.serializers import BookingSerializer


class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff


class AdminHostelListView(generics.ListAPIView):
    queryset = Hostel.objects.all()
    serializer_class = HostelSerializer
    permission_classes = [IsAdminUser]
    search_fields = ['name', 'city', 'address']


class AdminBookingListView(generics.ListAPIView):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [IsAdminUser]
