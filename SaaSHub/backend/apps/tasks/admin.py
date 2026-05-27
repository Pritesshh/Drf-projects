from django.contrib import admin

from .models import Task, TaskActivity, TaskComment


class TaskCommentInline(admin.TabularInline):
    model = TaskComment
    extra = 0
    raw_id_fields = ('author',)


class TaskActivityInline(admin.TabularInline):
    model = TaskActivity
    extra = 0
    raw_id_fields = ('user',)
    readonly_fields = ('action', 'field_name', 'old_value', 'new_value', 'created_at')


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'project', 'assignee', 'status', 'priority', 'type', 'due_date', 'created_at')
    list_filter = ('status', 'priority', 'type', 'project', 'created_at')
    search_fields = ('title', 'description')
    raw_id_fields = ('project', 'assignee', 'reporter', 'parent', 'blocked_by')
    inlines = (TaskCommentInline, TaskActivityInline)
    date_hierarchy = 'created_at'


@admin.register(TaskComment)
class TaskCommentAdmin(admin.ModelAdmin):
    list_display = ('task', 'author', 'short_content', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('content', 'author__email')
    raw_id_fields = ('task', 'author', 'parent')

    def short_content(self, obj):
        return obj.content[:75] + '...' if len(obj.content) > 75 else obj.content

    short_content.short_description = 'Comment'


@admin.register(TaskActivity)
class TaskActivityAdmin(admin.ModelAdmin):
    list_display = ('task', 'user', 'action', 'field_name', 'created_at')
    list_filter = ('action', 'created_at')
    search_fields = ('task__title', 'user__email')
    raw_id_fields = ('task', 'user')
    readonly_fields = ('action', 'field_name', 'old_value', 'new_value', 'created_at')
