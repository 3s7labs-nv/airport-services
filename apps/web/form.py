from django import forms
from .models import Booking

class BookingForm(forms.ModelForm):
    class Meta:
        model = Booking
        fields = [
            'name',
            'fly',
            'date',
            'phone_number',
            'destination'
        ]

        widgets = {
            'name': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Enter your full name'}),
            'fly': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Enter your flight number'}),
            'date': forms.DateInput(attrs={'class': 'form-control', 'type': 'date'}),
            'phone_number': forms.TextInput(attrs={'class': 'form-control', 'placeholder':'Enter your phone number'}),
            'destination': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Enter your destination'})
        }