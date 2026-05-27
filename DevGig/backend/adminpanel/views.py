from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from django.shortcuts import get_object_or_404
from users.models import User
from freelancers.models import FreelancerProfile
from .serializers import AdminUserSerializer, AdminFreelancerSerializer


class DashboardStatsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        return Response({
            'total_users': User.objects.count(),
            'freelancers': User.objects.filter(role='freelancer').count(),
            'clients': User.objects.filter(role='client').count(),
            'banned_users': User.objects.filter(is_banned=True).count(),
            'verified_freelancers': FreelancerProfile.objects.filter(is_verified=True).count(),
            'pending_verification': FreelancerProfile.objects.filter(is_verified=False).count(),
        })


class UserListView(generics.ListAPIView):
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = AdminUserSerializer
    permission_classes = [IsAdminUser]


class UserBanView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, user_id):
        user = get_object_or_404(User, id=user_id)
        action = request.data.get('action')
        if action == 'ban':
            user.is_banned = True
        elif action == 'unban':
            user.is_banned = False
        else:
            return Response({'error': 'Invalid action'}, status=status.HTTP_400_BAD_REQUEST)
        user.save()
        return Response(AdminUserSerializer(user).data)


class UserDeleteView(APIView):
    permission_classes = [IsAdminUser]

    def delete(self, request, user_id):
        user = get_object_or_404(User, id=user_id)
        user.delete()
        return Response({'deleted': True})


class FreelancerVerifyView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, freelancer_id):
        profile = get_object_or_404(FreelancerProfile, id=freelancer_id)
        profile.is_verified = request.data.get('verified', True)
        profile.save()
        return Response(AdminFreelancerSerializer(profile).data)


class FreelancerListView(generics.ListAPIView):
    queryset = FreelancerProfile.objects.select_related('user').all().order_by('-created_at')
    serializer_class = AdminFreelancerSerializer
    permission_classes = [IsAdminUser]
