## Reading data from JSON
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

##Reading data from DB
from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework.generics import ListAPIView
from rest_framework.permissions import BasePermission, IsAuthenticated

## Reading data from JSON
class HealthView(APIView):
    """Report process liveness without reading sessions or database state."""

    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({
            "status": "ok",
            "message": "API is running successfully",
            "version": "v1",
        })

##Reading data from DB
class CanViewUsers(BasePermission):
    def has_permission(self, request, view):
        return request.user.has_perm("auth.view_user")


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = [
            "id",
            "username",
            "first_name",
            "last_name",
            "is_active",
            "is_superuser",
            "date_joined",
            "last_login",
            "is_active",
        ]

class UserListView(ListAPIView):
    queryset = get_user_model().objects.order_by("id")
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated, CanViewUsers]