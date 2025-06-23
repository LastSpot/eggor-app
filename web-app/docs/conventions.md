# 🎨 Coding Conventions & Guidelines

This document answers the question **"Where should I put X?"** every time you add a new file. Consistency keeps the codebase approachable.

## 1. Route Segments (`app/`)

| Scenario                     | Folder                | Notes                                         |
| ---------------------------- | --------------------- | --------------------------------------------- |
| Public marketing content     | `app/(marketing)`     | The landing page, pricing, blog, legal pages… |
| Public auth pages            | `app/(auth)`          | `/signin`, `/signup`, `/forgot-password`      |
| Authenticated application UI | `app/(authenticated)` | Dashboards, settings, etc.                    |
| API route (server)           | `app/api/`            | Follows Next.js route-handler conventions     |

> Use **parallel routes** or **group segments** if a page belongs to multiple categories.

## 2. Components (`src/components/`)

- `components/ui/` – **Design tokens**: Buttons, inputs, form fields, icons. Must be dependency-free & reusable everywhere.
- `components/global/` – Project-wide chrome: Logo, header icons, `ThemeToggle`…
- `components/auth/` – Widgets only relevant to auth flows (e.g. `GoogleSignin`).
- Create new feature-specific folders if a component is **domain-specific** and **reused** by multiple pages (e.g. `components/dashboard/`).

### Naming

```
✅ PascalCase  ➜  UserCard.tsx
❌ snake_case  ➜  user_card.tsx
```

Components exporting a single React component should default-export it (ease of import). Complex folders may expose named exports via `index.ts` barrels.

## 3. Server Logic (`src/lib/`)

| Folder          | Purpose                                                       |
| --------------- | ------------------------------------------------------------- |
| `lib/actions/`  | Server Actions (Next 13+), e.g. form submissions.             |
| `lib/auth/`     | Auth-related helpers that DO NOT produce UI (token parsing…). |
| `lib/data/`     | Database queries / ORMs / repositories.                       |
| `lib/supabase/` | Supabase client, server helper, edge middleware.              |

## 4. Styling

TailwindCSS is enabled. Prefer **utility classes** over ad-hoc CSS. Extract reusable class sets with `class-variance-authority` when variants explode.

## 5. Tests

_Not yet set up._ Suggested structure:

```
/tests
  ├─ unit/
  ├─ integration/
  └─ e2e/
```

Use Vitest + @testing-library/react for unit/integration, and Playwright for e2e.

## 6. Commit Messages

Follows [_Conventional Commits_](https://www.conventionalcommits.org/en/v1.0.0/):

```
feat(auth): add magic-link login flow
fix(ui): button disabled styles in dark mode
```

## 7. Pull Request Checklist

- [ ] Lints pass & build succeeds (`pnpm build`)
- [ ] Added/updated docs if needed
- [ ] No debug `console.log` left behind
- [ ] Screenshots for UI changes

---

When unsure, open a discussion in the PR – it's easier to agree on conventions **early** than refactor later.
