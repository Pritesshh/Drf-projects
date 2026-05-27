from datetime import datetime, timedelta

from django.db.models import F, Sum, Count
from django.db.models.functions import TruncDate, TruncWeek, TruncMonth
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.orders.models import Order
from apps.products.models import Product
from apps.customers.models import Customer
from apps.users.models import User, Shop
from apps.users.permissions import IsAdmin, IsShopOwnerOrStaff


def _get_shop(user):
    if user.role == "ADMIN":
        return None
    return user.shops.first()


def _order_qs(user, shop):
    if user.role == "ADMIN":
        return Order.objects.all()
    if shop:
        return Order.objects.filter(shop=shop)
    return Order.objects.none()


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsShopOwnerOrStaff])
def dashboard(request):
    shop = _get_shop(request.user)
    orders = _order_qs(request.user, shop)

    today = timezone.now().date()
    week_ago = today - timedelta(days=7)
    month_ago = today - timedelta(days=30)

    today_orders = orders.filter(created_at__date=today)
    week_orders = orders.filter(created_at__date__gte=week_ago)
    month_orders = orders.filter(created_at__date__gte=month_ago)

    total_revenue = orders.aggregate(t=Sum("grand_total"))["t"] or 0

    if shop:
        products = Product.objects.filter(shop=shop)
        customers_qs = Customer.objects.filter(shop=shop)
    else:
        products = Product.objects.all()
        customers_qs = Customer.objects.all()

    return Response({
        "today": {
            "orders": today_orders.count(),
            "revenue": today_orders.aggregate(t=Sum("grand_total"))["t"] or 0,
        },
        "this_week": {
            "orders": week_orders.count(),
            "revenue": week_orders.aggregate(t=Sum("grand_total"))["t"] or 0,
        },
        "this_month": {
            "orders": month_orders.count(),
            "revenue": month_orders.aggregate(t=Sum("grand_total"))["t"] or 0,
        },
        "total_orders": orders.count(),
        "total_revenue": total_revenue,
        "total_products": products.count(),
        "low_stock_products": products.filter(
            stock__gt=0, stock__lte=F("low_stock_threshold")
        ).count(),
        "out_of_stock": products.filter(stock=0).count(),
        "active_customers": customers_qs.filter(is_active=True).count(),
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsShopOwnerOrStaff])
def sales_report(request):
    shop = _get_shop(request.user)
    orders = _order_qs(request.user, shop)

    period = request.query_params.get("period", "monthly")
    now = timezone.now()

    if period == "daily":
        start = now - timedelta(days=30)
        orders = orders.filter(created_at__gte=start)
        report = (
            orders.annotate(date=TruncDate("created_at"))
            .values("date")
            .annotate(orders=Count("id"), revenue=Sum("grand_total"))
            .order_by("date")
        )
    elif period == "weekly":
        start = now - timedelta(weeks=12)
        orders = orders.filter(created_at__gte=start)
        report = (
            orders.annotate(date=TruncWeek("created_at"))
            .values("date")
            .annotate(orders=Count("id"), revenue=Sum("grand_total"))
            .order_by("date")
        )
    else:
        start = now - timedelta(days=365)
        orders = orders.filter(created_at__gte=start)
        report = (
            orders.annotate(date=TruncMonth("created_at"))
            .values("date")
            .annotate(orders=Count("id"), revenue=Sum("grand_total"))
            .order_by("date")
        )

    return Response(list(report))


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsShopOwnerOrStaff])
def inventory_report(request):
    shop = _get_shop(request.user)
    if not shop and request.user.role != "ADMIN":
        return Response({"error": "No shop found"}, status=status.HTTP_400_BAD_REQUEST)

    if shop:
        products = Product.objects.filter(shop=shop)
    else:
        products = Product.objects.all()

    total = products.count()
    in_stock = products.filter(stock__gt=0).count()
    out_of_stock = products.filter(stock=0).count()
    low_stock = products.filter(stock__gt=0, stock__lte=F("low_stock_threshold")).count()
    total_value = sum(p.price * p.stock for p in products)

    return Response({
        "total_products": total,
        "in_stock": in_stock,
        "out_of_stock": out_of_stock,
        "low_stock": low_stock,
        "total_inventory_value": total_value,
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdmin])
def admin_analytics(request):
    total_users = User.objects.count()
    total_shops = Shop.objects.count()
    total_orders = Order.objects.count()
    total_revenue = Order.objects.aggregate(t=Sum("grand_total"))["t"] or 0
    total_products = Product.objects.count()
    total_customers = Customer.objects.count()

    return Response({
        "total_users": total_users,
        "total_shops": total_shops,
        "total_orders": total_orders,
        "total_revenue": total_revenue,
        "total_products": total_products,
        "total_customers": total_customers,
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdmin])
def admin_transactions(request):
    orders = Order.objects.all()
    shop_id = request.query_params.get("shop_id")
    if shop_id:
        orders = orders.filter(shop_id=shop_id)
    status_filter = request.query_params.get("status")
    if status_filter:
        orders = orders.filter(status=status_filter.upper())
    date_from = request.query_params.get("date_from")
    if date_from:
        orders = orders.filter(created_at__date__gte=date_from)
    date_to = request.query_params.get("date_to")
    if date_to:
        orders = orders.filter(created_at__date__lte=date_to)

    from apps.orders.serializers import OrderListSerializer
    serializer = OrderListSerializer(orders, many=True)
    return Response(serializer.data)
