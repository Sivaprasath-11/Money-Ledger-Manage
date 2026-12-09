from django.contrib import admin
from .models import Transaction, SavingsGoal
# Register your models here.

admin.site.register(Transaction)
admin.site.register(SavingsGoal)
