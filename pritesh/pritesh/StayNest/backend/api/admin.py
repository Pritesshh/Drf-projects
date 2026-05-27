from django.contrib import admin
from .models import Hostel, Room, Amenity, Review, Booking


@admin.register(Amenity)
class AmenityAdmin(admin.ModelAdmin):
    list_display = ('name', 'icon')
    search_fields = ('name',)


class RoomInline(admin.TabularInline):
    model = Room
    extra = 1


@admin.register(Hostel)
class HostelAdmin(admin.ModelAdmin):
    list_display = ('name', 'city', 'gender', 'starting_price', 'rating', 'is_featured', 'is_active')
    list_filter = ('city', 'gender', 'is_featured', 'is_active')
    search_fields = ('name', 'city', 'location')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [RoomInline]


@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ('hostel', 'room_type', 'price_per_month', 'total_beds', 'available_beds', 'is_available')
    list_filter = ('room_type', 'is_available')


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('user', 'hostel', 'rating', 'created_at')
    list_filter = ('rating',)


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('user', 'hostel', 'room', 'status', 'total_amount', 'created_at')
    list_filter = ('status',)
