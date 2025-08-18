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

To use a specific Python version (via the Python launcher):

```powershell
py -3.10 -m venv .venv
```

### Linux/macOS

To set up the development environment on Linux or macOS:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

To use a specific Python version (if installed from the python.org installer):

```bash
python3.10 -m venv .venv
```

Replace 3.10 with your installed version (e.g., 3.11, 3.12).

---

## Running the Application

The following commands are cross-platform and should be run in the terminal where you activated the virtual environment.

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
uvicorn app.main:app --host 0.0.0.0 --reload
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

Once executed, ngrok will provide a public URL that you can use to access your local application from the internet.
