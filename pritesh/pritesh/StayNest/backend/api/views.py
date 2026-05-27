from rest_framework import generics, permissions, status, filters
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Q, Avg
from django.contrib.auth.models import User
from .models import Hostel, Room, Amenity, Review, Booking
from .serializers import (
    HostelListSerializer, HostelDetailSerializer,
    RoomSerializer, AmenitySerializer, ReviewSerializer,
    BookingSerializer, UserSerializer, RegisterSerializer
)
from rest_framework_simplejwt.views import TokenObtainPairView


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer


class UserDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user


class HostelListView(generics.ListAPIView):
    queryset = Hostel.objects.filter(is_active=True).select_related()
    serializer_class = HostelListSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'city', 'location', 'description']
    ordering_fields = ['rating', 'starting_price', '-rating', '-starting_price']

    def get_queryset(self):
        queryset = super().get_queryset()
        city = self.request.query_params.get('city')
        gender = self.request.query_params.get('gender')
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        search = self.request.query_params.get('search')

        if city:
            queryset = queryset.filter(city__icontains=city)
        if gender:
            queryset = queryset.filter(gender=gender)
        if min_price:
            queryset = queryset.filter(starting_price__gte=min_price)
        if max_price:
            queryset = queryset.filter(starting_price__lte=max_price)
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(city__icontains=search) |
                Q(location__icontains=search) |
                Q(description__icontains=search)
            )
        return queryset


class HostelDetailView(generics.RetrieveAPIView):
    queryset = Hostel.objects.filter(is_active=True)
    serializer_class = HostelDetailSerializer
    lookup_field = 'slug'


class FeaturedHostelsView(generics.ListAPIView):
    queryset = Hostel.objects.filter(is_active=True, is_featured=True)[:8]
    serializer_class = HostelListSerializer


class RoomListView(generics.ListAPIView):
    serializer_class = RoomSerializer

    def get_queryset(self):
        hostel_slug = self.kwargs.get('hostel_slug')
        return Room.objects.filter(hostel__slug=hostel_slug, is_available=True)


class ReviewListCreateView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        hostel_slug = self.kwargs.get('hostel_slug')
        return Review.objects.filter(hostel__slug=hostel_slug)

    def perform_create(self, serializer):
        hostel = Hostel.objects.get(slug=self.kwargs.get('hostel_slug'))
        serializer.save(user=self.request.user, hostel=hostel)
        reviews = Review.objects.filter(hostel=hostel)
        avg = reviews.aggregate(avg_rating=Avg('rating'))['avg_rating']
        hostel.rating = round(avg, 2) if avg else 0
        hostel.total_reviews = reviews.count()
        hostel.save()


class BookingListCreateView(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        booking = serializer.save(user=self.request.user, status='pending')
        room = booking.room
        room.available_beds -= 1
        if room.available_beds <= 0:
            room.is_available = False
        room.save()


class BookingDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)


class AmenityListView(generics.ListAPIView):
    queryset = Amenity.objects.all()
    serializer_class = AmenitySerializer


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def city_list(request):
    cities = Hostel.objects.filter(is_active=True) \
        .values_list('city', flat=True) \
        .distinct() \
        .order_by('city')
    return Response(list(cities))
