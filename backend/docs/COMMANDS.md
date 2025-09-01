# Project Commands

This document lists the essential commands for managing and running the backend application using Poetry.

---

## Environment Setup (Poetry)

All commands are intended to run from the `backend` directory (or use `--directory backend`).

### 1) Ensure Poetry and Python are available (Python 3.13.7)

-   Install Poetry: https://python-poetry.org/docs/#installation
-   Use a consistent Python version on macOS and Windows (recommended: 3.11 or 3.12)

Set Poetry to use Python 3.13.7 for this project:

```powershell
# Windows PowerShell
poetry env use 3.13.7
```

```bash
# Linux/macOS
poetry env use python3.13
```

### 2) Install dependencies

```bash
poetry install
```

Tip: From the repo root, you can run `poetry --directory backend install`.

### 3) Running commands with Poetry

There are two ways:

-   Way 1 — Use the `poetry run` prefix (simple, recommended)

```bash
poetry run fastapi dev
poetry run uvicorn app.main:app --reload
```

-   Way 2 — Activate the venv from the command Poetry prints (Poetry 2.x)

Windows PowerShell (run inside backend/):

```powershell
poetry env activate
# Copy the printed command (starts with & "C:\\...Activate.ps1") and run it
fastapi dev
```

Linux/macOS (run inside backend/):

```bash
poetry env activate
# Copy the printed command (source .../bin/activate) and run it
fastapi dev
```

Note: In Poetry 2.x, `poetry shell` is not available. Use one of the two methods above.

---

## Running the Application

### Development Server

Start the FastAPI dev server with hot-reload at `http://localhost:8000`:

```bash
poetry run fastapi dev
```

### Production Server

Start the FastAPI server in production mode:

```bash
poetry run fastapi run
```

### Custom Server Configuration (uvicorn)

Run uvicorn directly (example with reload during development):

```bash
poetry run uvicorn app.main:app --host 0.0.0.0 --reload
```

### Exposing Local Server with Ngrok

To expose your local development server to the internet for tasks like testing webhooks or sharing progress, you can use [ngrok](https://ngrok.com/).

Before running any ngrok command, make sure your local FastAPI server is running.

The `ngrok` commands are cross-platform.

#### Configuring a Named Tunnel

To create a reusable tunnel with a consistent address, you first need to edit your ngrok configuration file. You can open it directly with this command:

```bash
ngrok config edit
```

This will open your `ngrok.yml` file. You can define a named tunnel inside it, for example:

```yaml
# ~/.config/ngrok/ngrok.yml
version: 3 # Check ngrok for latest
agent:
    authtoken: <your-auth-token>
endpoints:
    - name: your_tunnel_name # You can set any name you want
      url: <domain>
      upstream:
          url: <port>
```

Save the file after adding your tunnel configuration.

#### Starting a Tunnel

You can start your tunnel in one of two ways:

##### Using a Named Tunnel (Recommended)

This command starts the tunnel you defined in your configuration file (e.g., `your_tunnel_name`).

```bash
ngrok start your_tunnel_name
```

##### Ad-Hoc Tunneling

For a quick, temporary tunnel without any pre-configuration, use the following command.

```bash
ngrok http 8000
```

---

## Common Poetry Commands

-   Install deps (create/update venv as needed):

```bash
poetry install
```

-   Add a runtime dependency (example):

```bash
poetry add requests
```

-   Add a dev dependency (example):

```bash
poetry add --group dev pytest
```

-   Update lockfile and install changes:

```bash
poetry lock --no-update && poetry install
```

-   Export pinned requirements.txt (if a deployment still needs it):

```bash
poetry export -f requirements.txt -o requirements.txt --without-hashes
```

-   Show dependency tree:

```bash
poetry show --tree
```

-   Validate `pyproject.toml`:

```bash
poetry check
```

Once executed, ngrok will provide a public URL that you can use to access your local application from the internet.
