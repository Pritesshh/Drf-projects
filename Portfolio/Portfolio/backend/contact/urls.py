from django.urls import path, include
from rest_framework.routers import DefaultRouter
from contact import views

router = DefaultRouter()
router.register(r"contact", views.ContactMessageViewSet, basename="contact")

urlpatterns = [
    path("", include(router.urls)),
]
