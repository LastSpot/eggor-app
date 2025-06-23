# 🌱 Environment Variable Template

Copy the block below into **both** `.env.example` (committed) and `.env.local` (private) at the root of `web-app/`, then fill in the values for your local or production setup.

```dotenv
# General Configuration
NEXT_PUBLIC_BASE_URL=
NEXT_PUBLIC_APP_ENV=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Authentication
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GEMINI_API_KEY=

# Email Service
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=

# API Keys (External Services)
STRIPE_SECRET_KEY=
GEMINI_API_KEY=
OPENAI_API_KEY=
```

> IMPORTANT: Values beginning with `NEXT_PUBLIC_` are exposed to the browser; keep secrets in variables **without** that prefix.
