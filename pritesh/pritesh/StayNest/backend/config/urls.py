from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Users (auth)
    path('api/', include('users.urls')),
    path('api/login/', TokenObtainPairView.as_view(), name='login'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Hostels
    path('api/hostels/', include('hostels.urls')),

    # Bookings
    path('api/bookings/', include('bookings.urls')),

    # Admin management
    path('api/admin/', include('admin_api.urls')),

    # Legacy API (frontend compatibility)
    path('api/', include('api.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
