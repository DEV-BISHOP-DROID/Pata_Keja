from django.db import models
from django.utils import timezone


class Property(models.Model):
    PROPERTY_TYPES = [
        ("Bedsitter", "Bedsitter"),
        ("Single Room", "Single Room"),
        ("1 Bedroom", "1 Bedroom"),
        ("2 Bedroom", "2 Bedroom"),
        ("3+ Bedroom", "3+ Bedroom"),
        ("Airbnb / Furnished", "Airbnb / Furnished"),
        ("Commercial", "Commercial Space"),
    ]

    title = models.CharField(max_length=200)
    property_type = models.CharField(max_length=50, choices=PROPERTY_TYPES)
    location = models.CharField(max_length=150)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    contact = models.CharField(max_length=20)
    amenities = models.TextField(blank=True)  # stores "Wi-Fi, CCTV, Parking"
    description = models.TextField(blank=True, default="")
    image = models.ImageField(upload_to="properties/")
    created_at = models.DateTimeField(auto_now_add=True)
    
    






    def __str__(self):
        return self.title


class registration(models.Model):

     PLAN_CHOICES = [
        ("Starter", "Starter (Free - Max 2)"),
        ("Pro", "Pro Landlord (Max 10)"),
        ("Agency", "Agency Unlimited"),
    ]
     
     first_name = models.CharField(max_length=200)
     last_name = models.CharField(max_length=200)
     phone = models.CharField(max_length=200)
     email = models.CharField(max_length=200)
     password = models.CharField(max_length=200)
     role = models.CharField(max_length=200)
     plan = models.CharField(max_length=50, choices=PLAN_CHOICES, default="Starter")
     plan_expires_at = models.DateTimeField(null=True, blank=True)

     def active_plan(self):
        # Downgrade to Starter automatically if a paid 30-day plan has expired
        if self.plan != "Starter" and self.plan_expires_at:
            if timezone.now() > self.plan_expires_at:
                return "Starter"
        return self.plan


     def __str__(self):
        return self.first_name

class MpesaPayment(models.Model):
    checkout_request_id = models.CharField(max_length=100, unique=True)
    phone = models.CharField(max_length=20)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    plan_name = models.CharField(max_length=50)  # "Pro" or "Agency"
    status = models.CharField(max_length=20, default="Pending")  # Pending, Completed, Failed
    mpesa_receipt = models.CharField(max_length=50, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.phone} - {self.plan_name} ({self.status})"