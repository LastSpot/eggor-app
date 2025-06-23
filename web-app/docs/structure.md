# 🗂️ Folder Structure Overview

This template is organised according to **Next.js App Router** best-practices, with opinionated folders for authentication, marketing pages, and shared UI.

```text
web-app/
├─ app/                 # Route handlers (Next.js App Router)
│  ├─ (auth)/           # Public authentication flows (login, signup, etc.)
│  │  ├─ _components/   # Auth-specific UI (forms, providers)
│  │  ├─ signin/        # /signin page route
│  │  ├─ signup/        # /signup page route
│  │  └─ forgot-password/
│  ├─ (authenticated)/  # App pages **behind** Supabase auth (TBD)
│  ├─ (marketing)/      # Public-facing marketing site
│  │  ├─ _components/   # Re-usable marketing UI (navigation, footer)
│  │  ├─ (main)/page.tsx# Landing page `/`
│  │  ├─ privacy/       # /privacy policy
│  │  └─ terms/         # /terms of service
│  ├─ api/              # Route handlers (e.g. /api/auth/callback)
│  ├─ layout.tsx        # Root layout (fonts, metadata, providers)
│  └─ globals.css       # Global Tailwind layer
│
├─ components/          # **Shared** components (usable anywhere)
│  ├─ global/           # Branding, icons, theme toggle, etc.
│  ├─ auth/             # Top-level auth widgets (e.g. GoogleSignin)
│  ├─ ui/               # Low-level design-system primitives (button, input…)
│  └─ ThemeProvider.tsx # Dark / light mode provider
│
├─ lib/                 # Application logic (non-UI)
│  ├─ supabase/         # Supabase client, server helpers, edge middleware
│  ├─ auth/             # Auth-related server actions (zod-validated)
│  ├─ actions/          # **Your** server actions live here 👈 (currently empty)
│  ├─ data/             # Database helpers / repositories (currently empty)
│  └─ utils.ts          # Small pure utility helpers
│
├─ middleware.ts        # Global Next.js middleware (e.g. auth redirects)
└─ package.json         # Scripts & dependencies
```

## What goes where?

1. **Pages vs Components**  
   • If it **has a URL**, it belongs under `app/` as a route segment.  
   • If it is a **reusable UI element**, put it in `components/` (or a sub-folder).

2. **Marketing vs Auth vs App**  
   • Public landing pages & static content → `(marketing)`  
   • Sign-in / Sign-up flows → `(auth)`  
   • Authenticated product UI → `(authenticated)` (create route segments as you build features).

3. **Server logic**  
   • Supabase helpers → `lib/supabase/`  
   • Other server actions (e.g. form submissions, mutations) → `lib/actions/`  
   • Data-layer abstractions (SQL queries, ORMs) → `lib/data/`.

4. **Design-system**  
   Primitive, highly-reusable components (buttons, inputs) live in `components/ui/`. Compose them into higher-level widgets elsewhere.

> Following these conventions keeps the project scalable and newcomer-friendly.
