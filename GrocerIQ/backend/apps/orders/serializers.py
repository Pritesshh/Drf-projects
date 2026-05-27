from rest_framework import serializers
from .models import Order, OrderItem
from apps.products.models import Product
from apps.products.serializers import ProductMinimalSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)
    product_sku = serializers.CharField(source="product.sku", read_only=True)

    class Meta:
        model = OrderItem
        fields = [
            "id", "order", "product", "product_name", "product_sku",
            "quantity", "unit_price", "gst_slab", "gst_amount", "total_price",
        ]
        read_only_fields = ["order", "gst_amount", "total_price"]


class OrderItemCreateSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)


class OrderListSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source="customer.name", read_only=True)
    customer_phone = serializers.CharField(source="customer.phone", read_only=True)
    item_count = serializers.IntegerField(source="items.count", read_only=True)

    class Meta:
        model = Order
        fields = [
            "id", "order_number", "customer", "customer_name", "customer_phone",
            "subtotal", "gst_total", "discount", "grand_total",
            "status", "item_count", "notes", "created_at",
        ]


class OrderDetailSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source="customer.name", read_only=True)
    customer_phone = serializers.CharField(source="customer.phone", read_only=True)
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id", "order_number", "customer", "customer_name", "customer_phone",
            "shop", "subtotal", "gst_total", "discount", "grand_total",
            "status", "items", "notes", "created_at", "updated_at",
        ]
        read_only_fields = [
            "order_number", "shop", "subtotal", "gst_total",
            "grand_total", "created_at", "updated_at",
        ]


class OrderCreateSerializer(serializers.Serializer):
    customer_id = serializers.IntegerField()
    discount = serializers.DecimalField(max_digits=10, decimal_places=2, default=0)
    notes = serializers.CharField(required=False, allow_blank=True)
    items = OrderItemCreateSerializer(many=True)

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError("At least one item is required.")
        product_ids = [item["product_id"] for item in items]
        products = Product.objects.filter(id__in=product_ids, is_active=True)
        if len(products) != len(set(product_ids)):
            raise serializers.ValidationError("One or more products not found or inactive.")
        product_map = {p.id: p for p in products}
        for item in items:
            product = product_map[item["product_id"]]
            if product.stock < item["quantity"]:
                raise serializers.ValidationError(
                    f"Insufficient stock for {product.name}. Available: {product.stock}"
                )
            item["_product"] = product
        return items

    def create(self, validated_data):
        return validated_data
