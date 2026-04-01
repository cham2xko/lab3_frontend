from django.db import models

class FarmNode(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=200)
    status = models.CharField(max_length=10, default='online')
    crop_type = models.CharField(max_length=100, blank=True)
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class SensorReading(models.Model):
    node = models.ForeignKey(FarmNode, on_delete=models.CASCADE)
    soil_moisture = models.FloatField()
    soil_temperature = models.FloatField()
    soil_ph = models.FloatField()
    air_temperature = models.FloatField()
    humidity = models.FloatField()
    leaf_wetness = models.FloatField()
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']

class Alert(models.Model):
    node = models.ForeignKey(FarmNode, on_delete=models.CASCADE)
    type = models.CharField(max_length=10)
    message = models.TextField()
    sent_sms = models.BooleanField(default=False)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created']

class CropYieldForecast(models.Model):
    node = models.ForeignKey(FarmNode, on_delete=models.CASCADE)
    crop = models.CharField(max_length=100)
    expected_yield = models.FloatField()
    harvest_date = models.DateField()
    confidence = models.FloatField()
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created']