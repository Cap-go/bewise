# App Review notes

Source of truth for App Store Connect > App Review Information > Notes.
Neither `store/app-store.ts` nor the Capgo Cloud Build upload in
`.github/workflows/mobile.yml` sets these notes, so paste the block below into
that field on every submission. Keep any test steps you add for a given release
above it.

```
Live updates disclosure (Capgo):
BeWise is built with Capacitor and uses Capgo (capgo.app), a live update service, so we can ship bug fixes quickly between App Store releases. Live updates only replace the app's web layer (HTML, CSS and JavaScript run by WKWebView). They never download or run native code, never change the app's primary purpose, and never add features or permissions that were not reviewed. Any change to native code, permissions or the app's purpose ships as a new build through App Review. The app states this to users in Settings (last tab), at the bottom of the screen under "Live updates". This follows section 3.3.1(B) of the Apple Developer Program License Agreement and App Review Guidelines 2.5.2 and 2.5.19.
```

No demo account is needed: every screen works without signing in.
