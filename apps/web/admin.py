from django.contrib import admin
from .models import Booking

# Register your models here.
admin.site.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('name', 'fly', 'date', 'phone_number', 'destination', 'ticket_number', 'updated_at')
    search_fields = ('name', 'fly', 'destination', 'ticket_number')
    list_filter = ('date', 'destination')
    ordering = ('-date',)