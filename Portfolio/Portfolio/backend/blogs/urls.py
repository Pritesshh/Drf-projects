from django.urls import path, include
from rest_framework.routers import DefaultRouter
from blogs import views

router = DefaultRouter()
router.register(r"blogs", views.BlogViewSet)

urlpatterns = [
    path("", include(router.urls)),
]
