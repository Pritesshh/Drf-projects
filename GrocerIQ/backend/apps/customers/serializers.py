from rest_framework import serializers
from .models import Customer


class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = [
            "id", "name", "phone", "email", "address",
            "shop", "credit_limit", "opening_balance",
            "is_active", "notes", "created_at", "updated_at",
        ]
        read_only_fields = ["shop", "created_at", "updated_at"]

    def validate(self, data):
        if not self.instance:
            shop = self.context["request"].user.shops.first()
            if not shop:
                raise serializers.ValidationError("User has no associated shop.")
            data["shop"] = shop
        return data


class CustomerMinimalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ["id", "name", "phone", "credit_limit"]
