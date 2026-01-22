from rest_framework import serializers

from goals.models import Goal


class GoalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Goal
        fields = [
            "id",
            "title",
            "description",
            "start_date",
            "deadline",
            "amount",
            "beneficiary",
            "beneficiary_type",
            "status",
            "created_at",
        ]
