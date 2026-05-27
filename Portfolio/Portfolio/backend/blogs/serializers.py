from rest_framework import serializers
from blogs.models import Blog


class BlogListSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source="author.username", read_only=True)

    class Meta:
        model = Blog
        fields = [
            "id", "title", "slug", "excerpt", "cover_image",
            "author_name", "tags", "is_published",
            "published_at", "created_at",
        ]


class BlogDetailSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source="author.username", read_only=True)

    class Meta:
        model = Blog
        fields = [
            "id", "title", "slug", "content", "excerpt", "cover_image",
            "author", "author_name", "tags", "is_published",
            "published_at", "created_at", "updated_at",
        ]
        read_only_fields = ["author", "created_at", "updated_at"]
