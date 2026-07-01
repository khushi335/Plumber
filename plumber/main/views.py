from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_protect
import json
import requests

# Create your views here.
def index(request):
    return render(request,"main/index.html")

def about(request):
    return render(request,"main/about.html")

def service(request):
    return render(request,"main/service.html")

def contact(request):
    return render(request,"main/contact.html")

def booking(request):
    return render(request,"main/booking.html")

@csrf_protect
def create_booking_api(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            
            # 1. Save data securely inside PostgreSQL database
            # Booking.objects.create(name=data['full_name'], phone=data['phone'], ...)

            # 2. Trigger n8n Webhook instantly for downstream automation
            n8n_webhook_url = "https://your-n8n-instance.com/webhook/booking-trigger"
            requests.post(n8n_webhook_url, json=data, timeout=5)

            return JsonResponse({"status": "success", "message": "Booking recorded"}, status=201)
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)