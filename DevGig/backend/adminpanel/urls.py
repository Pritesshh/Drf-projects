from django.urls import path
from . import views

urlpatterns = [
    path('dashboard/', views.DashboardStatsView.as_view(), name='admin-dashboard'),
    path('users/', views.UserListView.as_view(), name='admin-users'),
    path('users/<int:user_id>/ban/', views.UserBanView.as_view(), name='admin-ban'),
    path('users/<int:user_id>/delete/', views.UserDeleteView.as_view(), name='admin-delete'),
    path('freelancers/', views.FreelancerListView.as_view(), name='admin-freelancers'),
    path('freelancers/<int:freelancer_id>/verify/', views.FreelancerVerifyView.as_view(), name='admin-verify'),
]
