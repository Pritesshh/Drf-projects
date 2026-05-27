from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from projects.models import Project, Skill
from projects.serializers import (
    ProjectListSerializer,
    ProjectDetailSerializer,
    SkillSerializer,
)


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.filter(is_published=True).prefetch_related(
        "tech_stack", "apis"
    )
    lookup_field = "slug"
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["category", "is_featured"]
    search_fields = ["title", "short_description", "description", "tech_stack__name"]
    ordering_fields = ["created_at", "year", "title"]
    ordering = ["-is_featured", "-created_at"]

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProjectDetailSerializer
        return ProjectListSerializer


class SkillViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    filterset_fields = ["category"]
    ordering = ["order", "name"]
