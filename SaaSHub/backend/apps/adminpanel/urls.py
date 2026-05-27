from django.urls import path
from . import views

urlpatterns = [
    path('stats/', views.admin_stats, name='admin-stats'),
    path('users/', views.admin_users, name='admin-users'),
    path('users/<int:user_id>/ban/', views.admin_ban_user, name='admin-ban-user'),
    path('users/<int:user_id>/delete/', views.admin_delete_user, name='admin-delete-user'),
    path('projects/', views.admin_projects, name='admin-projects'),
    path('activity/', views.admin_activity, name='admin-activity'),
]
