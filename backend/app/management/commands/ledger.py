from django.core.management.base import BaseCommand
from ledger.models import Transaction, SavingsGoal

class Command(BaseCommand):
    help = "Seed initial Ledger personal money data"

    def handle(self, *args, **options):
        if not Transaction.objects.exists():
            Transaction.objects.bulk_create([
                Transaction(tx_type="Income", category="Income", title="Monthly Salary", amount=50000, date_label="Dec 01"),
                Transaction(tx_type="Expense", category="Needs", title="House Rent & Utilities", amount=8500, date_label="Dec 02"),
                Transaction(tx_type="Expense", category="Needs", title="Groceries & Fresh Produce", amount=2500, date_label="Dec 04"),
                Transaction(tx_type="Expense", category="Wants", title="Weekend Dinner & Coffee", amount=3200, date_label="Dec 06"),
                Transaction(tx_type="Expense", category="Wants", title="Mobile & Subscriptions", amount=2300, date_label="Dec 07"),
                Transaction(tx_type="Expense", category="Savings", title="Emergency Fund Transfer", amount=9000, date_label="Dec 07"),
            ])
        if not SavingsGoal.objects.exists():
            SavingsGoal.objects.bulk_create([
                SavingsGoal(name="Emergency Fund", saved=18000, target=30000),
                SavingsGoal(name="Beach Vacation", saved=7500, target=15000),
                SavingsGoal(name="New Laptop", saved=12000, target=45000),
            ])
        self.stdout.write(self.style.SUCCESS("Ledger sample data seeded."))
        