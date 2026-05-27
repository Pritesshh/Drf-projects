from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register(r'', views.TaskViewSet, basename='task')

task_comment_router = DefaultRouter()
task_comment_router.register(
    r'comments', views.TaskCommentViewSet, basename='task-comment'
)

task_activity_router = DefaultRouter()
task_activity_router.register(
    r'activities', views.TaskActivityViewSet, basename='task-activity'
)

urlpatterns = [
    path('', include(router.urls)),
    path('<int:task_pk>/', include(task_comment_router.urls)),
    path('<int:task_pk>/', include(task_activity_router.urls)),
]
