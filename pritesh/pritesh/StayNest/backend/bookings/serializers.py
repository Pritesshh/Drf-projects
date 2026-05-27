from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)
    hostel_name = serializers.CharField(source='hostel.name', read_only=True)

    class Meta:
        model = Booking
        fields = ['id', 'user', 'user_name', 'hostel', 'hostel_name', 'message', 'created_at']
        read_only_fields = ['user']
