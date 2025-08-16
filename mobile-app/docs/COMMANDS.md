## Mobile App Commands (Expo + EAS)

A quick reference ordered from setup to release.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npx expo start
```

### iOS Simulator (Expo Run)

Builds the native iOS app and opens the Simulator.

-   **Default**:

```bash
npx expo run:ios
```

-   **Choose device interactively**:

```bash
npx expo run:ios --device
```

-   **Clean build (no cache)**:

```bash
npx expo run:ios --no-build-cache
```

### Environment secrets (EAS)

-   Help and available commands:

```bash
eas env -h
```

-   Push env file to EAS secrets (defaults to .env.local; override with --path):

```bash
eas env:push --path .env.local
```

### Build for iOS (EAS Build)

```bash
eas build --platform ios
```

### Submit to App Store Connect (EAS Submit)

-   Submit the latest finished build:

```bash
eas submit --platform ios --latest
```

-   Or build and auto-submit in one step:

```bash
eas build --platform ios --auto-submit
```

### Maintenance

-   Reset to a fresh project (dangerous; only if necessary):

```bash
npm run reset-project
```
