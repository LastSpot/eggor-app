## Formatter and import-sorting guide

This app uses Prettier as the single source of truth for code formatting and import organization.

### What Prettier formats

- **Scope**: Only files inside `app`, `components`, `docs`, `hooks`, `lib`, `services`, and `types`.
- **Languages**: Any file types supported by Prettier in those folders (JS/TS/TSX/JSX, JSON, Markdown, etc.).

### Commands

- **Format (write changes)**
    - `npm run format`
    - Runs Prettier with write mode against: `{app,components,docs,hooks,lib,services,types}/**/*`
- **Format check (no writes)**
    - `npm run format:check`
    - Runs Prettier in check mode on the same paths, failing if files are not formatted.

### Key Prettier settings (.prettierrc)

- **Semicolons**: required (`semi: true`)
- **Quotes**: single quotes (`singleQuote: true`)
- **Line width**: 100 (`printWidth: 100`)
- **Tabs**: tabs enabled, width 4 (`useTabs: true`, `tabWidth: 4`)
- **Trailing commas**: `all`
- **End of line**: `lf`
- **Bracket spacing**: true
- **Bracket same line**: false
- **Arrow parens**: `always`
- **Single attribute per line**: true
- **Quote props**: `as-needed`
- **Prose wrap**: `preserve`
- **Plugins**:
    - `prettier-plugin-organize-imports` (organizes/sorts imports for JS/TS)
    - `prettier-plugin-tailwindcss` (sorts Tailwind CSS classnames)

### Import sorting strategy (Prettier-only)

- Import organization is handled by Prettier via `prettier-plugin-organize-imports`.
- It runs automatically whenever Prettier formats code (CLI or on save).
- Tailwind classes are also normalized by `prettier-plugin-tailwindcss`.

ESLint import-sorting rules are disabled to avoid conflicts. ESLint still enforces:

- **Disallow `any`** via `@typescript-eslint/no-explicit-any` (error)
- **Unused imports/vars** via `eslint-plugin-unused-imports`

### Scripts and tooling

- `package.json` scripts:
    - `format`: Prettier write on the scoped paths
    - `format:check`: Prettier check on the scoped paths
    - `lint`, `lint:fix`: Project-wide lint
    - `typecheck`: TypeScript type-check

### Editor integration

- Set Prettier as the default formatter and enable format-on-save.
    - VS Code settings:
        - `"editor.defaultFormatter": "esbenp.prettier-vscode"`
        - `"editor.formatOnSave": true`
- You do not need a separate "Organize Imports on Save"—Prettier handles imports.

### CI recommendation

- Run `npm run format:check` to verify formatting.
- Optionally run `npm run lint` to enforce lint rules in CI.

### Reference files

- Prettier config: `.prettierrc`
- ESLint config: `eslint.config.js`
- Project scripts: `package.json` (`format`, `format:check`, `lint`, `lint:fix`, `typecheck`)

If you later want ESLint to own import sorting instead of Prettier, remove `prettier-plugin-organize-imports` and enable the `simple-import-sort` rules in `eslint.config.js`.
