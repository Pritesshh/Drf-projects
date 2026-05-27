from django.contrib import admin

from .models import Project, ProjectMember


class ProjectMemberInline(admin.TabularInline):
    model = ProjectMember
    extra = 1
    raw_id_fields = ('user', 'added_by')


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'key', 'owner', 'lead', 'status', 'priority', 'created_at')
    list_filter = ('status', 'priority', 'created_at')
    search_fields = ('name', 'key', 'description')
    prepopulated_fields = {'key': ('name',)}
    raw_id_fields = ('owner', 'lead')
    inlines = (ProjectMemberInline,)
    date_hierarchy = 'created_at'


@admin.register(ProjectMember)
class ProjectMemberAdmin(admin.ModelAdmin):
    list_display = ('project', 'user', 'role', 'added_by', 'created_at')
    list_filter = ('role', 'created_at')
    search_fields = ('project__name', 'user__email', 'user__display_name')
    raw_id_fields = ('project', 'user', 'added_by')
