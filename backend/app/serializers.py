from rest_framework import serializers
from .models import Transaction, SavingsGoal

class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        fields = ["id", "tx_type", "category", "title", "amount", "date_label", "created_at"]

class SavingsGoalSerializer(serializers.ModelSerializer):
    class Meta:
        model = SavingsGoal
        fields = ["id", "name", "saved", "target", "created_at"]
        