import json
from decimal import Decimal, InvalidOperation
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from .models import Property, registration
from datetime import timedelta
from django.utils import timezone


# 1. Property Upload View (matches your Property model & Landlords.jsx form)
@csrf_exempt
def upload_property(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST requests are allowed."}, status=405)

    try:
        title = request.POST.get("title", "").strip()
        property_type = request.POST.get("property_type", "").strip()
        location = request.POST.get("location", "").strip()
        contact = request.POST.get("contact", "").strip()
        description = request.POST.get("description", "").strip()
        amenities_list = request.POST.getlist("amenities")
        image = request.FILES.get("image")

        # Strip commas in case user typed "20,000" instead of "20000"
        raw_price = request.POST.get("price", "0").replace(",", "").strip()
        try:
            price = Decimal(raw_price)
        except InvalidOperation:
            return JsonResponse({"error": "Please enter a valid numeric price."}, status=400)

        prop = Property.objects.create(
            title=title,
            property_type=property_type,
            location=location,
            price=price,
            contact=contact,
            amenities=", ".join(amenities_list),
            description=description,
            image=image,
        )

        return JsonResponse(
            {
                "message": "Property uploaded successfully!",
                "id": prop.id,
            },
            status=201,
        )
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)


# 2. User Registration View (matches your registration model & Register.jsx form)
@csrf_exempt
def register_profile(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST requests are allowed."}, status=405)

    try:
        data = json.loads(request.body)
        first_name = data.get("firstName", "").strip()
        last_name = data.get("lastName", "").strip()
        phone = data.get("phone", "").strip()
        email = data.get("email", "").strip().lower()
        password = data.get("password", "")
        role = data.get("role", "tenant").strip()

        if not email or not password:
            return JsonResponse({"error": "Email and password are required."}, status=400)

        if User.objects.filter(username=email).exists() or registration.objects.filter(email=email).exists():
            return JsonResponse({"error": "An account with this email already exists."}, status=400)

        # Create Django auth user for secure login
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name,
        )

        # Save to your custom 'registration' model (with hashed password)
        registration.objects.create(
            first_name=first_name,
            last_name=last_name,
            phone=phone,
            email=email,
            password=make_password(password),
            role=role,
        )

        return JsonResponse(
            {
                "message": "Account created successfully!",
                "user": {
                    "firstName": user.first_name,
                    "lastName": user.last_name,
                    "email": user.email,
                    "phone": phone,
                    "role": role,
                },
            },
            status=201,
        )
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)


# 3. User Login View (matches Register.jsx Sign In mode)
@csrf_exempt
def login_user(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST requests are allowed."}, status=405)

    try:
        data = json.loads(request.body)
        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        user = authenticate(username=email, password=password)
        if not user:
            return JsonResponse({"error": "Invalid email or password."}, status=401)

        reg = registration.objects.filter(email=email).first()
        return JsonResponse(
            {
                "message": "Login successful!",
                "user": {
                    "firstName": user.first_name,
                    "lastName": user.last_name,
                    "email": user.email,
                    "phone": reg.phone if reg else "",
                    "role": reg.role if reg else "tenant",
                },
            },
            status=200,
        )
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)
