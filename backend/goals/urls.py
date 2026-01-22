from django.urls import include, path
from rest_framework.routers import DefaultRouter

from goals.views import GoalViewSet

router = DefaultRouter()
router.register("goals", GoalViewSet)

urlpatterns = [
    path("", include(router.urls)),
]
