from django.shortcuts import render

def home(request):
    return render(request, "core/home.html")
def login_view(request):
    return render(request, "auth/login.html")

def register_view(request):
    return render(request, "auth/register.html")

def forget_password_view(request):
    return render(request, "auth/forgot_password.html")

def reset_password_confirm_view(request):
    return render(request, "auth/reset_password_confirm.html")

def verify_email_view(request):
    return render(request, "auth/verify_email.html")