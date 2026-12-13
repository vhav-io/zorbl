from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from allauth.socialaccount.models import SocialAccount
from django.contrib.auth import logout
from django.contrib.auth import update_session_auth_hash
from django.contrib.auth.forms import PasswordChangeForm, SetPasswordForm
# Create your views here.

@login_required
def dashboard(request):
    return render(request, 'hosting/dashboard.html', {'active_nav' : 'projects'})

@login_required
def new_project(request):
    return render(request, "hosting/new_project.html", {"active_nav": "new"})


@login_required
def activity(request):
    return render(request, 'hosting/activity.html', {'active_nav': 'activity'})

from django.contrib import messages
from django.shortcuts import redirect
from django.views.decorators.http import require_POST

@login_required
@require_POST
def create_token(request):
    messages.info(request, "API token creation coming soon.")
    return redirect("hosting:settings")

@login_required
@require_POST
def revoke_token(request, token_id):
    messages.info(request, "API token revocation coming soon.")
    return redirect("hosting:settings")

@login_required
@require_POST
def delete_account(request):
    user = request.user
    logout(request)
    user.delete()
    messages.success(request, "Your account has been permanently deleted.")
    return redirect("/")

@login_required
def settings_view(request):
    github_account = SocialAccount.objects.filter(user=request.user, provider="github").first()
    google_account = SocialAccount.objects.filter(user=request.user, provider="google").first()
    if request.method == 'POST':
        action = request.POST.get('action')
        if action in ("password", "set_password"):
            form_cls = PasswordChangeForm if action == "password" else SetPasswordForm
            form = form_cls(request.user, request.POST)
            if form.is_valid():
                user = form.save()
                update_session_auth_hash(request, user)
                messages.success(request, "Password updated.")
            else:
                for errors in form.errors.values():
                    for err in errors:
                        messages.error(request, err)
            return redirect("hosting:settings")
        name = request.POST.get('display_name','').strip()
        parts = name.split(" ",1)
        request.user.first_name = parts[0]
        request.user.last_name = parts[1] if len(parts) > 1 else ""
        request.user.save(update_fields=['first_name','last_name'])
        messages.success(request, "Profile updated.")
    context = {"active_nav": "settings","github_account": github_account,"google_account": google_account}
    return render(request, "hosting/settings.html", context)


@login_required
def databases(request):
    return render(request, "hosting/databases.html", {"active_nav": "databases"})