from django.db import models
import uuid

# Create your models here.
class Booking(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100, blank=False, null=False, verbose_name="Full Name", help_text='Enter your full name')
    fly = models.CharField(max_length=100, blank=False, null=False, verbose_name="Flight Number", help_text='Enter your flight number')
    date = models.DateField(verbose_name="Booking Date", help_text='Enter the booking date')
    phone_number = models.CharField(max_length=15, blank=False, null=False, verbose_name="Phone Number", help_text='Enter your phone number')
    destination = models.CharField(max_length=100, blank=False, null=False, verbose_name="Destination", help_text='Enter your destination')
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Last Updated", help_text='The date and time when the booking was last updated')
    ticket_number = models.CharField(max_length=100, editable=False, unique=True, verbose_name="Ticket Number")

    def save(self, *args, **kwargs):
        if not self.ticket_number:
            self.ticket_number = self.name[:3].upper() + self.fly[:3].upper() + str(uuid.uuid4().int)[:3].upper()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} - {self.fly} - {self.destination} - {self.ticket_number}"

    class Meta:
        verbose_name = "Booking"
        verbose_name_plural = "Bookings"
        ordering = ['date']