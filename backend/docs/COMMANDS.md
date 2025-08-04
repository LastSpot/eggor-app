# Project Commands

This document lists the essential commands for managing and running the backend application.

---

## Environment Setup

### Windows PowerShell

To set up the development environment on Windows:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### Linux/macOS

To set up the development environment on Linux or macOS:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

---

## Running the Application

### Development Server

This command starts the FastAPI development server with hot-reloading enabled. The application will be available at `http://localhost:8000`.

```bash
fastapi dev
```

### Production Server

To start the FastAPI server in production mode:

```bash
fastapi run
```

### Custom Server Configuration

For custom server configurations using uvicorn directly (example with uvicorn):

```bash
uvicorn main:app --host 0.0.0.0 --reload
```

### Exposing Local Server with Ngrok

To expose your local development server to the internet for tasks like testing webhooks or sharing progress, you can use [ngrok](https://ngrok.com/).

Before running the command below, make sure your local FastAPI server is running. This command will create a public URL that securely tunnels to your local server on port 8000.

```bash
ngrok http 8000
```

Once executed, ngrok will provide a public URL (e.g., `https://<unique_id>.ngrok.io`) that you can use to access your local application from the internet.
