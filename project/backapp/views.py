from rest_framework.viewsets import ModelViewSet
from .models import Patient, LabTest, Bill, BillItem, Payment
from .serializers import (
    PatientSerializer,
    LabTestSerializer,
    BillSerializer,
    BillItemSerializer,
    PaymentSerializer
)


class PatientViewSet(ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer


class LabTestViewSet(ModelViewSet):
    queryset = LabTest.objects.all()
    serializer_class = LabTestSerializer


class BillViewSet(ModelViewSet):
    queryset = Bill.objects.all()
    serializer_class = BillSerializer


class BillItemViewSet(ModelViewSet):
    queryset = BillItem.objects.all()
    serializer_class = BillItemSerializer


class PaymentViewSet(ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer


# for login authentication
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework import status

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(username=username, password=password)
    if user:
        token, _ = Token.objects.get_or_create(user=user)
        return Response({'token': token.key})
    return Response({'error': 'Invalid Credentials'}, status=status.HTTP_401_UNAUTHORIZED)