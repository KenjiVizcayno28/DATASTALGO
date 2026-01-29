from django.urls import path
from .views import *
urlpatterns=[
    path('', get_routes),
    path('products/', get_products),  
    path('products/<str:pk>/', get_product), 
    path('users/login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('users/profile/', get_user_profile),
    path('data/create/', register_user),  
]