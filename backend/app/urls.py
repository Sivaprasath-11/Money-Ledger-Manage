from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TransactionViewSet, SavingsGoalViewSet, SummaryAPIView

router = DefaultRouter()
router.register(r"transactions", TransactionViewSet, basename="transaction")
router.register(r"goals", SavingsGoalViewSet, basename="goal")

urlpatterns = [
    path("", include(router.urls)),
    path("summary/", SummaryAPIView.as_view(), name="summary"),
]
