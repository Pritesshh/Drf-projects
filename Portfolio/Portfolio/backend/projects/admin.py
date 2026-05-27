from django.contrib import admin
from projects.models import Project, Skill, ProjectAPI


class ProjectAPIInline(admin.TabularInline):
    model = ProjectAPI
    extra = 1


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["title", "category", "year", "is_featured", "is_published", "created_at"]
    list_filter = ["category", "is_featured", "is_published", "year"]
    search_fields = ["title", "short_description", "description"]
    prepopulated_fields = {"slug": ("title",)}
    inlines = [ProjectAPIInline]
    filter_horizontal = ["tech_stack"]


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ["name", "category", "order"]
    list_filter = ["category"]
    search_fields = ["name"]
