from rest_framework import serializers
from .models import Gig, Proposal


class GigSerializer(serializers.ModelSerializer):
    client_name = serializers.CharField(source='client.username', read_only=True)

    class Meta:
        model = Gig
        fields = '__all__'
        read_only_fields = ['id', 'client', 'client_name', 'created_at', 'updated_at']


class GigListSerializer(serializers.ModelSerializer):
    client_name = serializers.CharField(source='client.username', read_only=True)

    class Meta:
        model = Gig
        fields = ['id', 'title', 'budget', 'skills_required', 'status', 'client_name', 'created_at']


class ProposalSerializer(serializers.ModelSerializer):
    freelancer_name = serializers.CharField(source='freelancer.username', read_only=True)

    class Meta:
        model = Proposal
        fields = '__all__'
        read_only_fields = ['id', 'freelancer', 'freelancer_name', 'created_at']


class ProposalCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Proposal
        fields = ['cover_letter', 'bid_amount']
