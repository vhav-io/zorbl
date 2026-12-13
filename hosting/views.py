from django.shortcuts import render
from django.contrib.auth.decorators import login_required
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
    messages.info(request, "Account deletion coming soon.")
    return redirect("hosting:settings")

@login_required
def settings_view(request):
    return render(request, "hosting/settings.html", {"active_nav": "settings"})


@login_required
def databases(request):
    return render(request, "hosting/databases.html", {"active_nav": "databases"})