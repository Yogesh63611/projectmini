from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_http_methods
import json
import requests

@ensure_csrf_cookie
def index(request):
    return render(request, 'translator/index.html')


import requests
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
import json

@require_http_methods(["POST"])
def translate_text(request):
    data = json.loads(request.body)
    text = data.get('text', '')
    target_lang = data.get('target_lang', 'en')  # corresponds to "to" in your API

    api_url = "http://localhost:8000/translate"
    payload = {
        "text": text,
        "to": target_lang
    }

    try:
        response = requests.post(api_url, json=payload)
        response_data = response.json()
        translated_text = response_data.get('translatedText', '')
    except Exception as e:
        translated_text = f"Error: {str(e)}"

        print("translated text :", translate_text)

    return JsonResponse({
        'success': True,
        'translated_text': translated_text
    })


