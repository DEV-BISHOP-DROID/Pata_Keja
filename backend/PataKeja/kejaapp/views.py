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




def _normalize_phone(raw_phone):
    digits = "".join(ch for ch in str(raw_phone) if ch.isdigit())
    return digits[-9:] if len(digits) >= 9 else digits


@csrf_exempt
def landlord_dashboard_data(request):
    phone = request.GET.get("phone", "").strip()
    if not phone:
        return JsonResponse({"error": "Phone number is required."}, status=400)

    phone_key = _normalize_phone(phone)

    landlord = None
    for reg in registration.objects.all():
        if _normalize_phone(reg.phone) == phone_key:
            landlord = reg
            break

    plan = getattr(landlord, "plan", "Free") if landlord else "Free"
    plan_limits = {
        "Free": 3,
        "Starter": 3,
        "Pro": 10,
        "Agency": None,
    }
    max_listings = plan_limits.get(plan, 3)

    my_properties = []
    for prop in Property.objects.all().order_by("-created_at"):
        if _normalize_phone(prop.contact) == phone_key:
            my_properties.append({
                "id": prop.id,
                "title": prop.title,
                "property_type": prop.property_type,
                "location": prop.location,
                "price": str(prop.price),
                "contact": prop.contact,
                "amenities": prop.amenities,
                "description": prop.description,
                "image": request.build_absolute_uri(prop.image.url) if prop.image else None,
                "created_at": prop.created_at.strftime("%d %b %Y"),
            })

    used_listings = len(my_properties)
    remaining_listings = (
        max(0, max_listings - used_listings) if max_listings is not None else None
    )

    return JsonResponse({
        "landlord": {
            "name": f"{landlord.first_name} {landlord.last_name}".strip() if landlord else "Property Owner",
            "phone": landlord.phone if landlord else phone,
            "email": landlord.email if landlord else "",
            "role": landlord.role if landlord else "Landlord",
            "plan": plan,
            "max_listings": max_listings,
            "used_listings": used_listings,
            "remaining_listings": remaining_listings,
        },
        "properties": my_properties,
    })


@csrf_exempt
def update_property_price(request, prop_id):
    if request.method not in ["POST", "PATCH"]:
        return JsonResponse({"error": "Method not allowed."}, status=405)

    try:
        prop = Property.objects.get(id=prop_id)
        data = json.loads(request.body)
        raw_price = str(data.get("price", "")).replace(",", "").strip()
        prop.price = Decimal(raw_price)
        prop.save()
        return JsonResponse({"message": "Rent updated!", "price": str(prop.price)})
    except Property.DoesNotExist:
        return JsonResponse({"error": "Property not found."}, status=404)
    except (InvalidOperation, ValueError):
        return JsonResponse({"error": "Enter a valid numeric amount."}, status=400)


@csrf_exempt
def delete_property(request, prop_id):
    if request.method not in ["DELETE", "POST"]:
        return JsonResponse({"error": "Method not allowed."}, status=405)

    try:
        prop = Property.objects.get(id=prop_id)
        prop.delete()
        return JsonResponse({"message": "Property deleted!"})
    except Property.DoesNotExist:
        return JsonResponse({"error": "Property not found."}, status=404)



