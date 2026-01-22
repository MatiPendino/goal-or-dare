from django.db import models


class Goal(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    start_date = models.DateField()
    deadline = models.DateField()
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    beneficiary = models.CharField(max_length=200)
    beneficiary_type = models.CharField(
        max_length=50,
        choices=[
            ("friend", "Friend"),
            ("family", "Family"),
            ("charity", "Charity"),
            ("anti_charity", "Anti-Charity"),
        ],
    )
    status = models.CharField(
        max_length=20,
        choices=[("active", "Active"), ("completed", "Completed"), ("failed", "Failed")],
        default="active",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.title
