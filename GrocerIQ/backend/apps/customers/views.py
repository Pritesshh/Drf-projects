from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Customer
from .serializers import CustomerSerializer, CustomerMinimalSerializer
from apps.users.permissions import HasShopAccess, IsAdmin
from apps.orders.models import Order


class CustomerViewSet(viewsets.ModelViewSet):
    serializer_class = CustomerSerializer
    permission_classes = [IsAuthenticated, HasShopAccess]

    def get_queryset(self):
        user = self.request.user
        if user.role == "ADMIN":
            return Customer.objects.all()
        shop = user.shops.first()
        if shop:
            qs = Customer.objects.filter(shop=shop)
            search = self.request.query_params.get("search")
            if search:
                qs = qs.filter(name__icontains=search) | qs.filter(phone__icontains=search)
            return qs
        return Customer.objects.none()

    def perform_create(self, serializer):
        shop = self.request.user.shops.first()
        serializer.save(shop=shop)

    @action(detail=True, methods=["get"])
    def orders(self, request, pk=None):
        customer = self.get_object()
        orders = Order.objects.filter(customer=customer)
        from apps.orders.serializers import OrderListSerializer
        serializer = OrderListSerializer(orders, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"])
    def stats(self, request):
        user = request.user
        shop = user.shops.first()
        if not shop:
            return Response({"error": "No shop found"}, status=status.HTTP_400_BAD_REQUEST)
        customers = Customer.objects.filter(shop=shop)
        total = customers.count()
        active = customers.filter(is_active=True).count()
        total_purchases = sum(
            sum(o.grand_total for o in Order.objects.filter(customer=c))
            for c in customers
        )
        return Response({
            "total_customers": total,
            "active_customers": active,
            "total_purchases": total_purchases,
        })
