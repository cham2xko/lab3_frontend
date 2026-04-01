from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import FarmNode, SensorReading, Alert, CropYieldForecast
from .serializers import FarmNodeSerializer, SensorReadingSerializer, AlertSerializer, CropYieldForecastSerializer

class FarmNodeViewSet(viewsets.ModelViewSet):
    queryset = FarmNode.objects.all()
    serializer_class = FarmNodeSerializer

class SensorReadingViewSet(viewsets.ModelViewSet):
    queryset = SensorReading.objects.all()
    serializer_class = SensorReadingSerializer

    @action(detail=False, methods=['get'])
    def latest(self, request):
        latest = SensorReading.objects.order_by('-timestamp')[:10]
        serializer = SensorReadingSerializer(latest, many=True)
        return Response(serializer.data)

class AlertViewSet(viewsets.ModelViewSet):
    queryset = Alert.objects.all()
    serializer_class = AlertSerializer

class CropYieldForecastViewSet(viewsets.ModelViewSet):
    queryset = CropYieldForecast.objects.all()
    serializer_class = CropYieldForecastSerializer