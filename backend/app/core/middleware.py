import time
import datetime
import json
import pprint
from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.responses import Response
from starlette.types import ASGIApp


class LoggingMiddleware(BaseHTTPMiddleware):
    """
    Middleware to log incoming requests and their responses for development.
    This middleware will print the request path, method, the response status code,
    processing time, and a pretty-printed response body for JSON responses using pprint.
    """

    def __init__(self, app: ASGIApp):
        super().__init__(app)

    async def dispatch(
        self, request: Request, call_next: RequestResponseEndpoint
    ) -> Response:
        start_time = time.time()

        response = await call_next(request)

        process_time_ms = round((time.time() - start_time) * 1000, 2)

        response_body_bytes = b""
        async for chunk in response.body_iterator:
            response_body_bytes += chunk

        timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        log_message = (
            f'"{request.method} {request.url.path}" {response.status_code} |'
            f" {process_time_ms}ms"
        )

        print("┌─ Dev Log " + "─" * 60)
        print(f"│ {timestamp} | {log_message}")

        if "application/json" in response.headers.get("content-type", ""):
            try:
                body_json_str = response_body_bytes.decode("utf-8")
                if body_json_str:
                    parsed_json = json.loads(body_json_str)
                    # Use pprint.pformat for superior formatting
                    pretty_body = pprint.pformat(parsed_json, indent=2, width=120)

                    if len(pretty_body) > 1000:
                        pretty_body = pretty_body[:1000] + "\n..."

                    print("│ Response Body:")
                    for line in pretty_body.split("\n"):
                        print(f"│   {line}")
            except (UnicodeDecodeError, json.JSONDecodeError):
                print("│ Response Body: <Could not decode as JSON>")

        print("└" + "─" * 72)

        return Response(
            content=response_body_bytes,
            status_code=response.status_code,
            headers=dict(response.headers),
            media_type=response.media_type,
        )
