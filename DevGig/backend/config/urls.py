from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse

def root_api(request):
    return JsonResponse({"message": "DevGig API Running"})

urlpatterns = [
    path('', root_api, name='root'),
    path('admin/', admin.site.urls),
    path('api/auth/', include('users.urls')),
    path('api/freelancers/', include('freelancers.urls')),
    path('api/gigs/', include('gigs.urls')),
    path('api/admin/', include('adminpanel.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
