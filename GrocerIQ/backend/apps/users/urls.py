from django.urls import path
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r"shops", views.ShopViewSet, basename="shops")

urlpatterns = [
    path("register/", views.RegisterView.as_view(), name="register"),
    path("login/", views.LoginView.as_view(), name="login"),
    path("me/", views.MeView.as_view(), name="me"),
    # Admin endpoints
    path("admin/users/", views.AdminUserListView.as_view(), name="admin-users"),
    path("admin/users/<int:pk>/", views.AdminUserDetailView.as_view(), name="admin-user-detail"),
    path("admin/users/<int:pk>/suspend/", views.AdminUserSuspendView.as_view(), name="admin-user-suspend"),
    path("admin/shops/", views.AdminShopListView.as_view(), name="admin-shops"),
    path("admin/shops/<int:pk>/", views.AdminShopDetailView.as_view(), name="admin-shop-detail"),
    path("admin/shops/<int:pk>/suspend/", views.AdminShopSuspendView.as_view(), name="admin-shop-suspend"),
]

urlpatterns += router.urls
