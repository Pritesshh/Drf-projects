from django.urls import path
from . import views

urlpatterns = [
    path('', views.FreelancerListView.as_view(), name='freelancer-list'),
    path('profile/', views.FreelancerProfileView.as_view(), name='freelancer-profile'),
    path('saved/', views.SavedFreelancerListCreateView.as_view(), name='saved-list'),
    path('saved/<int:pk>/', views.SavedFreelancerDeleteView.as_view(), name='saved-delete'),
    path('dashboard/', views.ClientDashboardView.as_view(), name='client-dashboard'),
    path('me/', views.FreelancerDashboardView.as_view(), name='freelancer-dashboard'),
    path('<int:id>/', views.FreelancerDetailView.as_view(), name='freelancer-detail'),
]
