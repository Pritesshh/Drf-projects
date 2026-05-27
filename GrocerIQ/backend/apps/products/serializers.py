from rest_framework import serializers
from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"
        read_only_fields = ["shop"]

    def validate(self, data):
        if not self.instance:
            shop = self.context["request"].user.shops.first()
            if not shop:
                raise serializers.ValidationError("User has no associated shop.")
            data["shop"] = shop
        return data


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    stock_status = serializers.CharField(read_only=True)

    class Meta:
        model = Product
        fields = [
            "id", "name", "sku", "shop", "category", "category_name",
            "price", "gst_slab", "stock", "low_stock_threshold", "unit",
            "hsn_code", "batch_number", "expiry_date", "is_active",
            "price_with_gst", "gst_amount", "stock_status",
            "created_at", "updated_at",
        ]
        read_only_fields = ["shop", "created_at", "updated_at"]

    def validate(self, data):
        if not self.instance:
            shop = self.context["request"].user.shops.first()
            if not shop:
                raise serializers.ValidationError("User has no associated shop.")
            data["shop"] = shop
        return data


class ProductMinimalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ["id", "name", "sku", "price", "gst_slab", "stock", "unit"]
