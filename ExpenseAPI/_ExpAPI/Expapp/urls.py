from django.urls import path
from .views import *


urlpatterns = [
    path('Balance',BalanceAPIView.as_view()),
    path('Balance/delete/<int:id>/<str:types>',DeleteAPIView.as_view())
    
]