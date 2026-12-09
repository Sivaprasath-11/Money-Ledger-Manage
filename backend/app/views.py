from django.shortcuts import render
from decimal import Decimal
from django.db.models import Sum
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Transaction, SavingsGoal
from .serializers import TransactionSerializer, SavingsGoalSerializer


class TransactionViewSet(viewsets.ModelViewSet):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        cat = self.request.query_params.get("category")
        if cat and cat != "all":
            qs = qs.filter(category=cat)
        return qs


class SavingsGoalViewSet(viewsets.ModelViewSet):
    queryset = SavingsGoal.objects.all()
    serializer_class = SavingsGoalSerializer

    @action(detail=True, methods=["post"])
    def boost(self, request, pk=None):
        goal = self.get_object()
        amount = Decimal(str(request.data.get("amount", 1000)))
        goal.saved += amount
        goal.save()
        Transaction.objects.create(
            tx_type="Expense",
            category="Savings",
            title=f"Deposit to {goal.name}",
            amount=amount,
            date_label="Today",
        )
        return Response(self.get_serializer(goal).data, status=status.HTTP_200_OK)


class SummaryAPIView(APIView):
    def get(self, request):
        def total_for(cat):
            val = Transaction.objects.filter(category=cat).aggregate(s=Sum("amount"))["s"]
            return float(val or 0)

        income = total_for("Income")
        needs = total_for("Needs")
        wants = total_for("Wants")
        savings = total_for("Savings")
        spent = needs + wants
        balance = income - spent - savings
        safe_inc = income if income > 0 else 1

        return Response({
            "income": income,
            "needs": needs,
            "wants": wants,
            "savings": savings,
            "spent": spent,
            "balance": balance,
            "pct_needs": round((needs / safe_inc) * 100),
            "pct_wants": round((wants / safe_inc) * 100),
            "pct_savings": round((savings / safe_inc) * 100),
            
        })
        