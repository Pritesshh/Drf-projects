from rest_framework import serializers
from .models import User, Shop
from django.contrib.auth.hashers import make_password


class ShopSerializer(serializers.ModelSerializer):
    class Meta:
        model = Shop
        fields = "__all__"
        read_only_fields = ["created_at"]


class UserSerializer(serializers.ModelSerializer):
    shops = ShopSerializer(many=True, read_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "email", "phone", "role", "is_active", "shops", "date_joined"]
        read_only_fields = ["date_joined"]


class RegisterSerializer(serializers.ModelSerializer):
    shop_name = serializers.CharField(write_only=True)
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ["username", "email", "phone", "password", "shop_name"]

    def create(self, validated_data):
        shop_name = validated_data.pop("shop_name")
        validated_data["password"] = make_password(validated_data["password"])
        validated_data["role"] = User.Role.SHOP_OWNER
        user = super().create(validated_data)
        Shop.objects.create(name=shop_name, owner=user)
        return user


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()


class AdminUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "phone", "role", "is_active", "date_joined"]
        read_only_fields = ["date_joined"]

    def validate_role(self, value):
        if value == "ADMIN":
            request_user = self.context["request"].user
            if request_user.role != "ADMIN":
                raise serializers.ValidationError("Only admins can assign admin role.")
        return value


class AdminShopSerializer(serializers.ModelSerializer):
    owner_name = serializers.CharField(source="owner.username", read_only=True)

    class Meta:
        model = Shop
        fields = ["id", "name", "owner", "owner_name", "address", "phone", "gstin", "is_active", "created_at"]
        read_only_fields = ["created_at"]
