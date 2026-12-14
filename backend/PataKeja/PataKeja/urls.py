"""
URL configuration for PataKeja project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin  # type: ignor e
from django.urls import path, include # type: ignore
from django.conf import settings
from django.conf.urls.static import static
from kejaapp import views


urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('kejaapp.urls')),
    path('api/mpesa/', include('payments.urls')),
    path("api/dashboard/", views.landlord_dashboard_data, name="landlord_dashboard_data"),
    path("api/properties/<int:prop_id>/update/", views.update_property_price, name="update_property_price"),
    path("api/properties/<int:prop_id>/delete/", views.delete_property, name="delete_property"),

]


