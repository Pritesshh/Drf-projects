from django.urls import path
from . import views

urlpatterns = [
    path('stats/', views.dashboard_stats, name='dashboard-stats'),
    path('my-stats/', views.my_stats, name='my-stats'),
]
