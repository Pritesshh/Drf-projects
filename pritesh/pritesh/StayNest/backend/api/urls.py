from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views

urlpatterns = [
    path('auth/register/', views.RegisterView.as_view(), name='register'),
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/me/', views.UserDetailView.as_view(), name='user_detail'),

    path('hostels/', views.HostelListView.as_view(), name='hostel_list'),
    path('hostels/featured/', views.FeaturedHostelsView.as_view(), name='featured_hostels'),
    path('hostels/<slug:slug>/', views.HostelDetailView.as_view(), name='hostel_detail'),

    path('hostels/<slug:hostel_slug>/rooms/', views.RoomListView.as_view(), name='room_list'),
    path('hostels/<slug:hostel_slug>/reviews/', views.ReviewListCreateView.as_view(), name='review_list'),

    path('bookings/', views.BookingListCreateView.as_view(), name='booking_list'),
    path('bookings/<int:pk>/', views.BookingDetailView.as_view(), name='booking_detail'),

    path('amenities/', views.AmenityListView.as_view(), name='amenity_list'),
    path('cities/', views.city_list, name='city_list'),
]
