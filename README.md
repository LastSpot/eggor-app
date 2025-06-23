# Full-Stack Template

This is a full-stack application template.

## 🏗️ Architecture & Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Language**: TypeScript 5 + React 19
- **UI / Styling**:
  - Tailwind CSS 4
  - shadcn/ui (Radix-based component library)
  - Radix UI primitives & `@radix-ui/*` components
  - Lucide React icons
  - `class-variance-authority` + `tailwind-merge` for variant handling
- **State & Forms**: React Hook Form + Zod validation (`@hookform/resolvers`)
- **Notifications**: Sonner
- **Auth / Database**: Supabase (Postgres, Row-Level Security) via `@supabase/ssr` & `@supabase/supabase-js`
- **Tooling**:
  - pnpm workspaces
  - ESLint (Next.js config)
  - Turbopack dev server
  - GitHub Actions-ready (add your workflows)
- **Hosting**: Vercel-friendly out-of-the-box

## 📚 Documentation

For detailed setup, configuration, and deployment instructions, refer to the documentation in each project folder:

- [Documentation](./web-app/docs/)
