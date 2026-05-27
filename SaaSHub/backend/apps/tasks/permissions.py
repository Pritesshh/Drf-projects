from rest_framework import permissions


class IsTaskAssigneeOrProjectMember(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_superuser or user.is_staff:
            return True

        task = getattr(obj, 'task', obj)
        if user == task.assignee or user == task.reporter:
            return True

        return task.project.members.filter(user=user).exists()
