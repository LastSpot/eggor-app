# Testing Guide

This guide explains how to test background job processing locally with Redis and RQ, and how to avoid using the Redis public URL in production.

---

## Local Redis + RQ Worker (Queue Testing)

Use this to test webhooks and background jobs locally without the Railway public Redis URL.

### Start Redis locally (Docker)

```bash
docker run --name dev-redis -p <PORT>:6379 -d redis:7-alpine
```

Useful Docker commands:

```bash
# See running containers
docker ps

# Stop and remove when done
docker stop dev-redis && docker rm dev-redis
```

Alternatives if you don't use Docker:

-   Windows (native): install a Redis-compatible server like Memurai and use `redis://localhost:<PORT>`.
-   WSL (Ubuntu): `sudo apt update && sudo apt install -y redis-server && sudo service redis-server start`.

### Configure environment

Set the local Redis URL so the app and worker connect to your local Redis:

```env
# backend/.env
REDIS_URL=redis://localhost:<PORT>
```

Note on ports:

-   The port must match the host port your Redis is listening on. If you mapped a different port, update `REDIS_URL` accordingly.
-   Examples:
    -   If you started Docker with `-p <PORT>:6379`, use `REDIS_URL=redis://localhost:<PORT>`.
    -   If your Railway public URL includes a custom port (e.g., `rediss://...:<PORT>`), use that exact port.
-   Quick checks:
    -   Docker: `docker ps` and inspect the `PORTS` column (e.g., `0.0.0.0:6380->6379/tcp`).
    -   Verify via Python:
        -   `python -c "import redis; print(redis.Redis.from_url('redis://localhost:<PORT>').ping())"` → should print `True`.

Or set it temporarily in your shell for this session only:

```powershell
# Windows PowerShell
$env:REDIS_URL='redis://localhost:<PORT>'
```

```bash
# Linux/macOS
export REDIS_URL=redis://localhost:<PORT>
```

### Verify connectivity

```powershell
cd backend
.\.venv\Scripts\python -c "from app.tasks.queue import redis_conn; print('PING:', redis_conn.ping())"
.\.venv\Scripts\python -c "from app.tasks.queue import transactions_queue; print('QUEUED:', transactions_queue.count)"
```

Expected output: `PING: True` and a numeric queue count.

### Start the RQ worker

Run the worker from the `backend` directory so imports like `app.tasks.jobs` resolve.

```powershell
cd backend
# Windows: use SimpleWorker (no fork)
rq worker -u redis://localhost:<PORT> -w rq.worker.SimpleWorker transactions
```

```bash
# Linux/macOS
cd backend
rq worker -u redis://localhost:<PORT> transactions
```

You should see: `*** Listening on transactions...`.

### Run the web app

```bash
cd backend
fastapi dev
```

### Test the webhook (example)

With the web app running locally:

```bash
curl -X POST http://localhost:8000/plaid/webhooks/log-transaction \
  -H "Content-Type: application/json" \
  -d '{
    "item_id": "<sandbox_item_id>",
    "webhook_code": "SYNC_UPDATES_AVAILABLE",
    "webhook_type": "TRANSACTIONS",
    "environment": "development"
  }'
```

Expected: HTTP 200 with `{ "message": "Transaction logging queued", ... }`. The worker terminal should show the job being processed.

### Optional: RQ dashboard

```bash
pip install rq-dashboard
rq-dashboard -u redis://localhost:<PORT>
# Open http://127.0.0.1:9181
```

---

## Production notes (Railway)

-   On Railway Web and Worker services, set `REDIS_URL` to the private internal URL (not `REDIS_PUBLIC_URL`).
-   Keep Web and Worker in the same Railway project to use private networking.
-   Example worker command (Linux/Railway):

```bash
bash -lc "cd backend && rq worker -u $REDIS_URL transactions"
```

-   For local development only, you can use the public Redis URL or a local Redis instance. Avoid using the public URL from Railway services to prevent egress.

---

## Troubleshooting

-   Windows worker crashes with `os.fork` error:

    -   Use `-w rq.worker.SimpleWorker` as shown above.

-   `ValueError: Redis URL must specify scheme`:

    -   Ensure the URL starts with `redis://` or `rediss://` (not `http://`).

-   Docker error about daemon / pipe:
    -   Start Docker Desktop and wait for "Docker engine running", or use WSL/Memurai alternatives.
