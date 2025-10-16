FROM alpine:latest
RUN apk add --no-cache curl bash
# -6 forces IPv6, -sS shows errors, -m 20 timeout; || true prevents non-zero exit
CMD ["sh","-c","curl -6 -sS -m 20 -v -X POST 'http://eggor-api.railway.internal/internal/merchant/send-invoices' -H 'secret_key: $INTERNAL_SECRET_KEY' || true"]
