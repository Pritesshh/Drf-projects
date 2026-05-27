from django.urls import path
from . import views

urlpatterns = [
    path('hostels/', views.AdminHostelListView.as_view(), name='admin_hostels'),
    path('bookings/', views.AdminBookingListView.as_view(), name='admin_bookings'),
]
