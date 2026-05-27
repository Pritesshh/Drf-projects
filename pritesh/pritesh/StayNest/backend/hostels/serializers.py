from rest_framework import serializers
from .models import Hostel


class HostelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hostel
        fields = '__all__'
        read_only_fields = ['slug', 'created_at', 'updated_at']
