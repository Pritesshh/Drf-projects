from django.urls import path
from . import views

urlpatterns = [
    path("dashboard/", views.dashboard, name="report-dashboard"),
    path("sales/", views.sales_report, name="report-sales"),
    path("inventory/", views.inventory_report, name="report-inventory"),
    path("admin/analytics/", views.admin_analytics, name="admin-analytics"),
    path("admin/transactions/", views.admin_transactions, name="admin-transactions"),
]
