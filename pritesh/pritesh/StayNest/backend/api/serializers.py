from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Hostel, Room, Amenity, Review, Booking


class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = ['id', 'name', 'icon']


class RoomSerializer(serializers.ModelSerializer):
    room_type_display = serializers.CharField(source='get_room_type_display', read_only=True)

    class Meta:
        model = Room
        fields = [
            'id', 'room_type', 'room_type_display', 'price_per_month',
            'security_deposit', 'total_beds', 'available_beds',
            'room_size', 'images', 'is_available'
        ]


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'user_name', 'rating', 'comment', 'created_at']
        read_only_fields = ['user']

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError('Rating must be between 1 and 5')
        return value


class HostelListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hostel
        fields = [
            'id', 'name', 'slug', 'short_description', 'location', 'city',
            'gender', 'rating', 'total_reviews', 'starting_price',
            'images', 'is_featured'
        ]


class HostelDetailSerializer(serializers.ModelSerializer):
    amenities = AmenitySerializer(many=True, read_only=True)
    rooms = RoomSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)

    class Meta:
        model = Hostel
        fields = [
            'id', 'name', 'slug', 'description', 'short_description',
            'location', 'city', 'state', 'latitude', 'longitude',
            'gender', 'rating', 'total_reviews', 'starting_price',
            'rules', 'amenities', 'rooms', 'reviews', 'images',
            'is_featured', 'created_at', 'updated_at'
        ]


class BookingSerializer(serializers.ModelSerializer):
    hostel_name = serializers.CharField(source='hostel.name', read_only=True)
    room_type = serializers.CharField(source='room.get_room_type_display', read_only=True)

    class Meta:
        model = Booking
        fields = [
            'id', 'hostel', 'hostel_name', 'room', 'room_type',
            'check_in', 'check_out', 'months', 'total_amount',
            'status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'status']

    def validate(self, data):
        room = data.get('room')
        if room and room.available_beds < 1:
            raise serializers.ValidationError('No beds available in this room')
        return data


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name']

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user
