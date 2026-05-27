from rest_framework import permissions

from .models import ProjectMember


class IsProjectOwnerOrAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_superuser or user.is_staff:
            return True
        if obj.owner == user:
            return True
        try:
            member = obj.members.get(user=user)
            return member.role in (ProjectMember.Role.ADMIN, ProjectMember.Role.MANAGER)
        except ProjectMember.DoesNotExist:
            return False


class IsProjectMember(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_superuser or user.is_staff:
            return True
        return obj.members.filter(user=user).exists()
