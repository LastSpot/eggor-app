# Configuration

This document outlines the environment variables required for the backend application.
An example environment file can be found in `.env.example`.

## Application

| Variable          | Description                                       |
| ----------------- | ------------------------------------------------- |
| `APP_NAME`        | The name of the application.                      |
| `ADMIN_EMAIL`     | The email address of the administrator.           |
| `APP_VERSION`     | The current version of the backend.               |
| `APP_ENVIRONMENT` | The deployment environment (e.g., `dev`, `prod`). |

## Supabase

| Variable               | Description                                                    |
| ---------------------- | -------------------------------------------------------------- |
| `SUPABASE_URL`         | The public URL for the Supabase project.                       |
| `SUPABASE_SERVICE_KEY` | The service role key for Supabase. **Do not expose publicly.** |

## Plaid

| Variable                  | Description                                          |
| ------------------------- | ---------------------------------------------------- |
| `PLAID_CLIENT_ID`         | The client ID for Plaid.                             |
| `PLAID_SANDBOX_SECRET`    | The Plaid secret key for the sandbox environment.    |
| `PLAID_PRODUCTION_SECRET` | The Plaid secret key for the production environment. |
