from rest_framework import serializers
from projects.models import Project, Skill, ProjectAPI


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ["id", "name", "category", "icon", "order"]


class ProjectAPISerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectAPI
        fields = ["id", "endpoint", "method", "description"]


class ProjectListSerializer(serializers.ModelSerializer):
    tech_stack = serializers.StringRelatedField(many=True)
    category_display = serializers.CharField(source="get_category_display", read_only=True)

    class Meta:
        model = Project
        fields = [
            "id", "title", "slug", "category", "category_display",
            "short_description", "tech_stack", "year", "is_featured",
            "github_url", "live_url", "image", "created_at",
        ]


class ProjectDetailSerializer(serializers.ModelSerializer):
    tech_stack = SkillSerializer(many=True)
    apis = ProjectAPISerializer(many=True, read_only=True)
    category_display = serializers.CharField(source="get_category_display", read_only=True)

    class Meta:
        model = Project
        fields = [
            "id", "title", "slug", "category", "category_display",
            "short_description", "description", "architecture",
            "database_schema", "deployment", "challenges", "features",
            "tech_stack", "apis", "github_url", "live_url",
            "image", "screenshots", "year", "is_featured",
            "created_at", "updated_at",
        ]
