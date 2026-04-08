from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FarmNodeViewSet, SensorReadingViewSet, AlertViewSet, CropYieldForecastViewSet

router = DefaultRouter()
router.register(r'nodes', FarmNodeViewSet)
router.register(r'sensors', SensorReadingViewSet)
router.register(r'alerts', AlertViewSet)
router.register(r'forecasts', CropYieldForecastViewSet)

urlpatterns = [
    path('', include(router.urls)),
]