from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from contact.models import ContactMessage
from contact.serializers import ContactMessageSerializer


class ContactMessageViewSet(viewsets.GenericViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

    def get_permissions(self):
        if self.action == "create":
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    def create(self, request):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Thank you for your message. I'll get back to you soon."},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def list(self, request):
        messages = self.get_queryset()
        page = self.paginate_queryset(messages)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(messages, many=True)
        return Response(serializer.data)

    def retrieve(self, request, pk=None):
        message = self.get_object()
        serializer = self.get_serializer(message)
        return Response(serializer.data)
