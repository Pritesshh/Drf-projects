from rest_framework import serializers
from .models import FreelancerProfile, SavedFreelancer


class FreelancerProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)
    role = serializers.CharField(source='user.role', read_only=True)
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = FreelancerProfile
        fields = ['id', 'username', 'email', 'role', 'full_name', 'bio', 'skills', 'hourly_rate', 'rating', 'portfolio_links', 'profile_image', 'is_visible', 'is_verified', 'created_at', 'updated_at']
        read_only_fields = ['id', 'user', 'created_at', 'updated_at', 'rating']

    def get_full_name(self, obj):
        first = obj.user.first_name
        last = obj.user.last_name
        if first or last:
            return f'{first} {last}'.strip()
        return obj.user.username


class SavedFreelancerSerializer(serializers.ModelSerializer):
    freelancer = FreelancerProfileSerializer(read_only=True)
    freelancer_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = SavedFreelancer
        fields = ['id', 'freelancer', 'freelancer_id', 'created_at']
        read_only_fields = ['id', 'client', 'created_at']

    def validate_freelancer_id(self, value):
        if not FreelancerProfile.objects.filter(id=value).exists():
            raise serializers.ValidationError('Freelancer not found')
        return value

    def create(self, data):
        data['client'] = self.context['request'].user
        data['freelancer'] = FreelancerProfile.objects.get(id=data.pop('freelancer_id'))
        return super().create(data)
