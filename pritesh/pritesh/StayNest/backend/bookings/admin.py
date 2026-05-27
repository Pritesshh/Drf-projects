from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['user', 'hostel', 'created_at']
    list_filter = ['created_at']
    search_fields = ['user__username', 'hostel__name']
