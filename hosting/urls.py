from django.urls import path
from . import views

app_name = 'hosting'

urlpatterns = [
    path('dashboard/', views.dashboard, name='dashboard'),
    path("projects/new/", views.new_project, name="new_project"),
    path('settings/', views.settings_view, name='settings'),
    path('activity/', views.activity, name='activity'),
    path("settings/tokens/create/", views.create_token, name="create_token"),
    path("settings/tokens/<int:token_id>/revoke/", views.revoke_token, name="revoke_token"),
    path("settings/delete/", views.delete_account, name="delete_account"),
    path("databases/", views.databases, name="databases"),
]