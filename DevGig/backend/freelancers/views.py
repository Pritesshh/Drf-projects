from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django.db.models import Q
from .models import FreelancerProfile, SavedFreelancer
from .serializers import FreelancerProfileSerializer, SavedFreelancerSerializer
from gigs.models import Gig, Proposal
from gigs.serializers import ProposalSerializer


class FreelancerPagination(PageNumberPagination):
    page_size = 6
    page_size_query_param = 'page_size'
    max_page_size = 100


class FreelancerListView(generics.ListAPIView):
    serializer_class = FreelancerProfileSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = FreelancerPagination

    def get_queryset(self):
        qs = FreelancerProfile.objects.select_related('user').filter(is_visible=True)
        search = self.request.query_params.get('search')
        role = self.request.query_params.get('role')
        rating_min = self.request.query_params.get('rating_min')
        if search:
            qs = qs.filter(
                Q(user__username__icontains=search) |
                Q(user__first_name__icontains=search) |
                Q(user__last_name__icontains=search) |
                Q(bio__icontains=search) |
                Q(skills__icontains=search) |
                Q(user__role__icontains=search)
            )
        if role:
            qs = qs.filter(user__role=role)
        if rating_min:
            qs = qs.filter(rating__gte=rating_min)
        return qs


class FreelancerDetailView(generics.RetrieveAPIView):
    queryset = FreelancerProfile.objects.select_related('user').all()
    serializer_class = FreelancerProfileSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'id'


class FreelancerProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = FreelancerProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        profile, _ = FreelancerProfile.objects.get_or_create(user=self.request.user)
        return profile


class SavedFreelancerListCreateView(generics.ListCreateAPIView):
    serializer_class = SavedFreelancerSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SavedFreelancer.objects.filter(client=self.request.user).select_related('freelancer__user')

    def perform_create(self, serializer):
        serializer.save(client=self.request.user)


class SavedFreelancerDeleteView(generics.DestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SavedFreelancer.objects.filter(client=self.request.user)


class ClientDashboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        saved = SavedFreelancer.objects.filter(client=request.user).select_related('freelancer__user')[:5]
        gigs = Gig.objects.filter(client=request.user)[:5]
        proposals = Proposal.objects.filter(gig__client=request.user).select_related('gig', 'freelancer')[:5]
        return Response({
            'saved_freelancers': SavedFreelancerSerializer(saved, many=True, context={'request': request}).data,
            'my_gigs': [
                {'id': g.id, 'title': g.title, 'budget': str(g.budget), 'status': g.status, 'created_at': g.created_at}
                for g in gigs
            ],
            'recent_proposals': [
                {
                    'id': p.id, 'gig_title': p.gig.title, 'gig_id': p.gig.id,
                    'freelancer': p.freelancer.username, 'bid_amount': str(p.bid_amount),
                    'created_at': p.created_at
                } for p in proposals
            ],
            'stats': {
                'total_gigs': Gig.objects.filter(client=request.user).count(),
                'total_proposals': Proposal.objects.filter(gig__client=request.user).count(),
                'saved_count': SavedFreelancer.objects.filter(client=request.user).count(),
            }
        })


class FreelancerDashboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        profile, _ = FreelancerProfile.objects.get_or_create(user=request.user)
        my_proposals = Proposal.objects.filter(freelancer=request.user).select_related('gig__client')[:10]
        return Response({
            'profile': FreelancerProfileSerializer(profile, context={'request': request}).data,
            'my_proposals': [
                {
                    'id': p.id, 'gig_id': p.gig.id, 'gig_title': p.gig.title,
                    'client': p.gig.client.username, 'bid_amount': str(p.bid_amount),
                    'status': p.gig.status, 'created_at': p.created_at
                } for p in my_proposals
            ],
            'stats': {
                'proposals_sent': Proposal.objects.filter(freelancer=request.user).count(),
                'active_gigs': Gig.objects.filter(freelancer=request.user, status='in_progress').count(),
                'completed': Gig.objects.filter(freelancer=request.user, status='completed').count(),
            }
        })
