from rest_framework import viewsets, filters, permissions
from django_filters.rest_framework import DjangoFilterBackend
from blogs.models import Blog
from blogs.serializers import BlogListSerializer, BlogDetailSerializer


class BlogViewSet(viewsets.ModelViewSet):
    queryset = Blog.objects.all()
    lookup_field = "slug"
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["is_published", "tags"]
    search_fields = ["title", "content", "excerpt", "tags"]
    ordering_fields = ["published_at", "created_at", "title"]
    ordering = ["-published_at"]

    def get_serializer_class(self):
        if self.action == "retrieve":
            return BlogDetailSerializer
        return BlogListSerializer

    def get_queryset(self):
        qs = Blog.objects.select_related("author")
        if self.request.user.is_staff:
            return qs
        return qs.filter(is_published=True)

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
