# 🏗️ Common Commands & Workflows

Below is a curated list of day-to-day commands you will run while working on this project. All commands should be executed from the `web-app/` directory unless stated otherwise.

## Development

| Purpose                      | Command       |
| ---------------------------- | ------------- |
| Start dev server (Turbopack) | `pnpm dev`    |
| Start dev server (npm)       | `npm run dev` |
| Lint & type-check            | `pnpm lint`   |
| Run a **production** build   | `pnpm build`  |
| Start the built app locally  | `pnpm start`  |

> We recommend using **pnpm** for its workspace support, but the npm/yarn equivalents also work.

## Supabase

The template expects a Supabase project. Install the CLI once globally:

```bash
npm install -g supabase
```

Typical Supabase workflows:

| Purpose                                | Command            |
| -------------------------------------- | ------------------ |
| Start local Supabase studio & postgres | `supabase start`   |
| Stop local services                    | `supabase stop`    |
| Push SQL migrations                    | `supabase db push` |

## Formatting & Linting

The project relies on **ESLint** with the Next.js shareable config. Run:

```bash
pnpm lint
```

Optionally integrate with your editor (VSCode + ESLint extension) so files are automatically fixed on save.

## Adding Dependencies

```bash
pnpm add <package>
# or for dev-only
pnpm add -D <package>
```

The `pnpm-lock.yaml` file should always be committed to ensure repeatable installs.

## Environment Variables

Copy the example file and fill in your secrets:

```bash
cp .env.example .env.local
```

Next.js automatically loads `.env.local` at runtime. **Never commit this file.**

## Useful Scripts Cheat-Sheet

```bash
# Clean node_modules + build artefacts
pnpm clean

# Upgrade all deps (interactive)
pnpm up -i --latest

# Check for outdated packages
pnpm outdated
```
