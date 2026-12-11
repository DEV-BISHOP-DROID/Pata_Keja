

from django.contrib import admin # type: ignore
from django.urls import path # type: ignore
from kejaapp import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('upload/', views.upload_property, name='upload_property'),
    path("api/register/", views.register_profile, name="register_profile"),
    path("api/login/", views.login_user, name="login_user"),




    
]