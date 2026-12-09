from django.db import models

# Create your models here.

class Transaction(models.Model):
    CATEGORY_CHOICES = [
        ("Income", "Income"),
        ("Needs", "Needs"),
        ("Wants", "Wants"),
        ("Savings", "Savings"),
    ]
    tx_type = models.CharField(max_length=16, default="Expense")
    category = models.CharField(max_length=16, choices=CATEGORY_CHOICES)
    title = models.CharField(max_length=140)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date_label = models.CharField(max_length=32, default="Today")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at", "-id"]

    def __str__(self):
        return f"{self.category}: {self.title} ({self.amount})"


class SavingsGoal(models.Model):
    name = models.CharField(max_length=120)
    saved = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    target = models.DecimalField(max_digits=12, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return f"{self.name} ({self.saved}/{self.target})"
    