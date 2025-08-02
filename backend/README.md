### Windows PowerShell

To set up the development environment on Windows:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements-windows.txt
```

### Linux/macOS

To set up the development environment on Linux or macOS:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-unix.txt
```

ngrok http 8000
