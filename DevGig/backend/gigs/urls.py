from django.urls import path
from . import views

urlpatterns = [
    path('', views.GigListCreateView.as_view(), name='gig-list'),
    path('my/', views.MyGigsView.as_view(), name='my-gigs'),
    path('proposals/', views.MyProposalsView.as_view(), name='my-proposals'),
    path('<int:pk>/', views.GigDetailView.as_view(), name='gig-detail'),
]
