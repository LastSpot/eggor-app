## iOS Deployment (App Store Connect via EAS)

This guide covers building and submitting the Expo app to App Store Connect using EAS.

### Prerequisites

-   Apple Developer account (paid)
-   App Store Connect access to your team
-   EAS CLI installed

```bash
npm install --global eas-cli
```

-   Logged in to Expo

```bash
eas login
```

### Verify app configuration

-   Bundle identifier must match the App Store Connect app record
    -   Current: `app.hongtdholding.eggor` (in `app.config.ts` → `ios.bundleIdentifier`)
-   App versioning
    -   Current version: `1.0.1` (in `app.config.ts` → `version`)
    -   `eas.json` is configured with `appVersionSource: "remote"` and `autoIncrement: true` for production builds. Build numbers will auto-increment on EAS.
-   iOS privacy usage descriptions are present (e.g., `NSLocationWhenInUseUsageDescription`).

### Optional: Environment variables / secrets

If you rely on environment variables for production, push them to EAS secrets:

```bash
eas env -h
eas env:push --path .env.production
```

### Build for iOS (EAS Build)

Build a production binary for iOS:

```bash
eas build --platform ios --profile production
```

-   This uses the `production` profile in `eas.json`.
-   EAS can manage iOS credentials automatically. Choose the default when prompted.

### Submit to App Store Connect (EAS Submit)

After the build finishes, submit the latest build:

```bash
eas submit --platform ios --latest
```

-   You can provide App Store Connect credentials during submission or configure an API key via `eas credentials` for a non-interactive flow.

### One-step: Build and auto-submit

If you prefer to build and submit in one command:

```bash
eas build --platform ios --profile production --auto-submit
```

### Common issues and tips

-   Bundle identifier mismatch: Ensure `ios.bundleIdentifier` in `app.config.ts` matches the app record in App Store Connect.
-   App record not found: Create the app in App Store Connect first (use the exact bundle identifier).
-   Credentials: Let EAS handle credentials by default, or set up an ASC API key via `eas credentials` for CI/CD.
-   Versioning: With `autoIncrement: true`, build numbers increment automatically. Update `version` in `app.config.ts` when you need to bump the marketing version shown to users.

### Useful commands

```bash
# Start dev server
npx expo start

# iOS simulator build/run
npx expo run:ios

# Production build
eas build --platform ios --profile production

# Submit latest iOS build
eas submit --platform ios --latest

# Build + auto-submit
eas build --platform ios --profile production --auto-submit
```

For a full command reference, see `docs/COMMANDS.md`.
