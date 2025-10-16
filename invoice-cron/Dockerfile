FROM alpine:latest
RUN apk add --no-cache curl bash
CMD curl -X POST "http://eggor-api.railway.internal/internal/generate-invoices" \
    -H "secret_key: $INTERNAL_SECRET_KEY"
