from rest_framework import serializers
from users.models import User
from freelancers.models import FreelancerProfile


class AdminUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'is_banned', 'is_staff', 'is_superuser', 'date_joined', 'last_login']
        read_only_fields = ['id', 'date_joined', 'last_login']


class AdminFreelancerSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = FreelancerProfile
        fields = ['id', 'username', 'email', 'full_name', 'bio', 'skills', 'hourly_rate', 'rating', 'is_visible', 'is_verified', 'created_at']

    def get_full_name(self, obj):
        first = obj.user.first_name
        last = obj.user.last_name
        if first or last:
            return f'{first} {last}'.strip()
        return obj.user.username
