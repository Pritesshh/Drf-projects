from django.urls import path, include

urlpatterns = [
    path("v1/auth/", include("users.urls")),
    path("v1/", include("projects.urls")),
    path("v1/", include("contact.urls")),
    path("v1/", include("blogs.urls")),
]
