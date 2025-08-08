# Web App Configuration

This document outlines the environment variables required for running the web application.

An `.env.example` file is located in the root of the `web-app` directory to serve as a template. Copy this file to `.env` and fill in the values for your environment.

Next.js automatically detects the environment and loads the appropriate `.env` file.

-   `.env.development`: Used when running `pnpm dev`.
-   `.env.production`: Used when running `pnpm build` and `pnpm start`.
-   `.env`: Always loaded.

Variables in environment-specific files will override those in `.env`.

---

### `NEXT_PUBLIC_APP_ENV`

Specifies the application's environment.

-   **`development`**: For local development purposes. Enables debug features.
-   **`production`**: For the live, user-facing application.
-   **`staging`**: For a production-like environment for testing.

---

### `NEXT_PUBLIC_SITE_URL`

The full, public URL of the web application. This is crucial for authentication redirects, SEO, and generating absolute links. For local development, this is typically `http://localhost:3000`.

---

### `NEXT_PUBLIC_LANDING_URL`

The URL for the separate marketing or landing page, if one exists.

---

### `NEXT_PUBLIC_SUPABASE_URL`

The URL for your Supabase project. This can be found in your Supabase project's dashboard under `Settings > API`.

---

### `NEXT_PUBLIC_SUPABASE_ANON_KEY`

The public-safe "anonymous" key for your Supabase project. This key allows client-side access to your Supabase backend, respecting your Row Level Security policies. This can also be found in your Supabase project's dashboard under `Settings > API`.
