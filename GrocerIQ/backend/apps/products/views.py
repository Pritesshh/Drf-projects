from django.db import models as db_models
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer
from apps.users.permissions import HasShopAccess, IsAdmin, IsShopOwnerOrStaff


class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated, HasShopAccess]

    def get_queryset(self):
        user = self.request.user
        if user.role == "ADMIN":
            return Category.objects.all()
        shop = user.shops.first()
        if shop:
            return Category.objects.filter(shop=shop)
        return Category.objects.none()

    def perform_create(self, serializer):
        shop = self.request.user.shops.first()
        serializer.save(shop=shop)


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated, HasShopAccess]

    def get_queryset(self):
        user = self.request.user
        if user.role == "ADMIN":
            return Product.objects.all()
        shop = user.shops.first()
        if shop:
            qs = Product.objects.filter(shop=shop)
            category = self.request.query_params.get("category")
            if category:
                qs = qs.filter(category_id=category)
            is_active = self.request.query_params.get("is_active")
            if is_active is not None:
                qs = qs.filter(is_active=is_active == "true")
            return qs
        return Product.objects.none()

    def perform_create(self, serializer):
        shop = self.request.user.shops.first()
        serializer.save(shop=shop)

    @action(detail=False, methods=["get"])
    def low_stock(self, request):
        user = request.user
        shop = user.shops.first()
        if not shop:
            return Response([])
        products = Product.objects.filter(shop=shop, stock__lte=db_models.F("low_stock_threshold"))
        serializer = self.get_serializer(products, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"])
    def stats(self, request):
        user = request.user
        shop = user.shops.first()
        if not shop:
            return Response({"error": "No shop found"}, status=status.HTTP_400_BAD_REQUEST)
        products = Product.objects.filter(shop=shop)
        total = products.count()
        out_of_stock = products.filter(stock=0).count()
        low_stock = products.filter(stock__gt=0, stock__lte=db_models.F("low_stock_threshold")).count()
        total_value = sum(p.price * p.stock for p in products)
        return Response({
            "total_products": total,
            "out_of_stock": out_of_stock,
            "low_stock": low_stock,
            "total_inventory_value": total_value,
        })
