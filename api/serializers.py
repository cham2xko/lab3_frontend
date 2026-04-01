from rest_framework import serializers
from .models import FarmNode, SensorReading, Alert, CropYieldForecast

class FarmNodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = FarmNode
        fields = '__all__'

class SensorReadingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SensorReading
        fields = '__all__'

class AlertSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alert
        fields = '__all__'

class CropYieldForecastSerializer(serializers.ModelSerializer):
    class Meta:
        model = CropYieldForecast
        fields = '__all__'