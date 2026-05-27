from django.db import transaction
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Order, OrderItem
from .serializers import (
    OrderListSerializer, OrderDetailSerializer,
    OrderCreateSerializer, OrderItemSerializer,
)
from apps.products.models import Product
from apps.customers.models import Customer
from apps.users.permissions import HasShopAccess, IsAdmin


class OrderViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, HasShopAccess]

    def get_serializer_class(self):
        if self.action == "list":
            return OrderListSerializer
        if self.action == "retrieve":
            return OrderDetailSerializer
        if self.action == "create":
            return OrderCreateSerializer
        return OrderDetailSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == "ADMIN":
            return Order.objects.all()
        shop = user.shops.first()
        if shop:
            qs = Order.objects.filter(shop=shop)
            status_filter = self.request.query_params.get("status")
            if status_filter:
                qs = qs.filter(status=status_filter.upper())
            date_from = self.request.query_params.get("date_from")
            if date_from:
                qs = qs.filter(created_at__date__gte=date_from)
            date_to = self.request.query_params.get("date_to")
            if date_to:
                qs = qs.filter(created_at__date__lte=date_to)
            return qs
        return Order.objects.none()

    @transaction.atomic
    def create(self, request, *args, **kwargs):
        serializer = OrderCreateSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)

        shop = request.user.shops.first()
        if not shop:
            return Response({"error": "No shop found"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            customer = Customer.objects.get(id=serializer.validated_data["customer_id"], shop=shop)
        except Customer.DoesNotExist:
            return Response({"error": "Customer not found"}, status=status.HTTP_404_NOT_FOUND)

        items_data = serializer.validated_data["items"]
        discount = serializer.validated_data.get("discount", 0)
        notes = serializer.validated_data.get("notes", "")

        # Calculate order totals
        subtotal = 0
        gst_total = 0
        order_items = []

        for item_data in items_data:
            product = item_data["_product"]
            qty = item_data["quantity"]
            unit_price = product.price
            gst_slab = product.gst_slab
            item_subtotal = unit_price * qty
            item_gst = item_subtotal * (gst_slab / 100)
            item_total = item_subtotal + item_gst

            subtotal += item_subtotal
            gst_total += item_gst

            order_items.append({
                "product": product,
                "quantity": qty,
                "unit_price": unit_price,
                "gst_slab": gst_slab,
                "gst_amount": item_gst,
                "total_price": item_total,
            })

        grand_total = subtotal + gst_total - discount

        # Generate order number
        last_order = Order.objects.filter(shop=shop).order_by("-id").first()
        next_id = (last_order.id + 1) if last_order else 1
        order_number = f"ORD-{shop.id}-{next_id:06d}"

        # Create order
        order = Order.objects.create(
            order_number=order_number,
            customer=customer,
            shop=shop,
            subtotal=subtotal,
            gst_total=gst_total,
            discount=discount,
            grand_total=grand_total,
            status=Order.Status.COMPLETED,
            notes=notes,
        )

        # Create order items and deduct stock
        for item in order_items:
            product = item["product"]
            OrderItem.objects.create(order=order, **item)
            product.stock -= item["quantity"]
            product.save(update_fields=["stock"])

        return Response(OrderDetailSerializer(order).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["patch"])
    def cancel(self, request, pk=None):
        order = self.get_object()
        if order.status == Order.Status.CANCELLED:
            return Response({"error": "Order already cancelled"}, status=status.HTTP_400_BAD_REQUEST)
        if order.status == Order.Status.COMPLETED:
            with transaction.atomic():
                # Restore stock
                for item in order.items.all():
                    item.product.stock += item.quantity
                    item.product.save(update_fields=["stock"])
                order.status = Order.Status.CANCELLED
                order.save(update_fields=["status"])
        else:
            order.status = Order.Status.CANCELLED
            order.save(update_fields=["status"])
        return Response(OrderDetailSerializer(order).data)

    @action(detail=False, methods=["get"])
    def stats(self, request):
        user = request.user
        shop = user.shops.first()
        if not shop:
            return Response({"error": "No shop found"}, status=status.HTTP_400_BAD_REQUEST)
        orders = Order.objects.filter(shop=shop)
        total_orders = orders.count()
        total_revenue = sum(o.grand_total for o in orders)
        completed = orders.filter(status=Order.Status.COMPLETED).count()
        cancelled = orders.filter(status=Order.Status.CANCELLED).count()
        today_orders = orders.filter(created_at__date__isnull=False).count()
        return Response({
            "total_orders": total_orders,
            "total_revenue": total_revenue,
            "completed_orders": completed,
            "cancelled_orders": cancelled,
        })
