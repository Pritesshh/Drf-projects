from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "ADMIN"


class IsShopOwner(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "SHOP_OWNER"


class IsStaff(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "STAFF"


class IsShopOwnerOrStaff(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in ["SHOP_OWNER", "STAFF"]


class HasShopAccess(BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        if request.user.role == "ADMIN":
            return True
        return request.user.role in ["SHOP_OWNER", "STAFF"]

    def has_object_permission(self, request, view, obj):
        if request.user.role == "ADMIN":
            return True
        shop = getattr(obj, "shop", None)
        if shop:
            return shop.owner == request.user or (
                hasattr(request.user, "staff_shops") and shop in request.user.staff_shops.all()
            )
        return True


class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return request.user.is_authenticated
        return request.user.is_authenticated and request.user.role == "ADMIN"
