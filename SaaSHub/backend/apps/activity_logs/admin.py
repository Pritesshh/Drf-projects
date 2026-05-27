from django.contrib import admin
from .models import ActivityLog


@admin.register(ActivityLog)
class ActivityLogAdmin(admin.ModelAdmin):
    list_display = ('event_type', 'user', 'description', 'created_at')
    list_filter = ('event_type', 'created_at')
    search_fields = ('description', 'user__email', 'user__display_name')
    readonly_fields = ('created_at',)
    date_hierarchy = 'created_at'
