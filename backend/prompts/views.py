import json
import os
from typing import Any

import redis
from django.core.exceptions import ValidationError
from django.http import HttpRequest, JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Prompt


redis_client = redis.Redis(
    host=os.getenv("REDIS_HOST", "redis"),
    port=int(os.getenv("REDIS_PORT", "6379")),
    db=0,
    decode_responses=True,
)


def _prompt_to_dict(prompt: Prompt, include_content: bool = False, view_count: int | None = None) -> dict[str, Any]:
    data: dict[str, Any] = {
        "id": prompt.id,
        "title": prompt.title,
        "complexity": prompt.complexity,
        "created_at": prompt.created_at.isoformat(),
    }
    if include_content:
        data["content"] = prompt.content
    if view_count is not None:
        data["view_count"] = view_count
    return data


@csrf_exempt
def prompt_list_create(request: HttpRequest) -> JsonResponse:
    if request.method == "GET":
        prompts = Prompt.objects.order_by("-created_at")
        return JsonResponse([_prompt_to_dict(prompt) for prompt in prompts], safe=False)

    if request.method == "POST":
        try:
            payload = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON body."}, status=400)

        prompt = Prompt(
            title=str(payload.get("title", "")).strip(),
            content=str(payload.get("content", "")).strip(),
            complexity=payload.get("complexity", 0),
        )

        try:
            prompt.full_clean()
            prompt.save()
        except ValidationError as exc:
            return JsonResponse({"errors": exc.message_dict}, status=400)

        return JsonResponse(_prompt_to_dict(prompt, include_content=True), status=201)

    return JsonResponse({"error": "Method not allowed."}, status=405)


def prompt_detail(request: HttpRequest, prompt_id: int) -> JsonResponse:
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed."}, status=405)

    try:
        prompt = Prompt.objects.get(id=prompt_id)
    except Prompt.DoesNotExist:
        return JsonResponse({"error": "Prompt not found."}, status=404)

    key = f"prompt:{prompt.id}:views"
    view_count = redis_client.incr(key)

    return JsonResponse(_prompt_to_dict(prompt, include_content=True, view_count=view_count))
