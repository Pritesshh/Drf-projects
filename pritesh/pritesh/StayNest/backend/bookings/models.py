from django.db import models
from django.contrib.auth.models import User
from hostels.models import Hostel


class Booking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='booking_entries')
    hostel = models.ForeignKey(Hostel, on_delete=models.CASCADE, related_name='bookings')
    message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.user.username} - {self.hostel.name}'
