from django.contrib import admin
from .models import Hostel


@admin.register(Hostel)
class HostelAdmin(admin.ModelAdmin):
    list_display = ['name', 'city', 'gender_type', 'price', 'is_active']
    list_filter = ['city', 'gender_type', 'is_active']
    search_fields = ['name', 'city', 'address']
    prepopulated_fields = {'slug': ('name',)}
