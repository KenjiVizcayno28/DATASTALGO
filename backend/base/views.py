from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from .serializers import *
from .models import Product
from django.shortcuts import get_object_or_404
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from .products import products
# Create your views here.
@api_view(['GET'])
@permission_classes([IsAdminUser])
def get_routes(request):
    routes =[
        'api/',
        'api/products/',
        'api/products/create/',
    ]
    return Response(routes)

@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_product(request, pk):
    product = get_object_or_404(Product, _id=pk)
    
    serializer = ProductSerializer(product, many=False)
    return Response(serializer.data)

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)

        refresh = self.get_token(self.user)

        data["id"] = str(self.user.id)
        data["email"] = str(self.user.email)
        data["username"] = str(self.user.username)

        return data

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

@api_view(['GET'])
def get_user_profile(request):
    user = request.user
    serializer = UserSerializer(user, many=False)
    return Response(serializer.data)

@api_view(['POST'])
def register_user(request):
    print (request.data['username'])
    username_field = request.data['username']
    email_field = request.data['email']
    password_field = request.data['password']

    print (username_field, email_field, password_field)

    User.objects.create(
        username=username_field,
        email=email_field,
        password=make_password(password_field)
    )

    return Response({'detail':request.data})



    