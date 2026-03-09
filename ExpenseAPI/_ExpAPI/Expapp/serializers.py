from rest_framework import serializers
from .models import Income, Expense, Inputt


class IncomeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Income
        fields = ('id','description','amount','date')

class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        fields = ('id','description','amount','date')

class NetBalanceSerializer(serializers.Serializer):
    net_balance = serializers.DecimalField(max_digits=10, decimal_places=2)

class InputSerializer(serializers.ModelSerializer):
    class Meta:
        model = Inputt
        fields = ('id','description','amount','date','types')


