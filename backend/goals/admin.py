from django.contrib import admin

from goals.models import Goal


@admin.register(Goal)
class GoalAdmin(admin.ModelAdmin):
    list_display = ("title", "deadline", "amount", "beneficiary", "status")
    list_filter = ("status", "beneficiary_type")
    search_fields = ("title", "beneficiary")
