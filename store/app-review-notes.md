# App Review notes

Source of truth for App Store Connect > App Review Information > Notes.
Neither `store/app-store.ts` nor the Capgo Cloud Build upload in
`.github/workflows/mobile.yml` sets these notes, so they are entered by hand.
Keep any test steps you add for a given release above the block.

## When

The notes must be on the version before it reaches App Review. A push to `main`
that needs a native build uploads it and submits it for review right away, so:

1. Before merging a change that needs a native build, open the app in App Store
   Connect and check that App Review Information > Notes contains the block
   below. App Store Connect usually carries App Review Information over from
   the previous version, but check it every time.
2. If it is missing, or you are not sure, do not let the push submit: run the
   **Mobile release** workflow by hand with `submit_for_review` off, paste the
   block on the new version, then submit it for review from App Store Connect.

## What live updates may ship

Live updates carry bug fixes and small improvements only. A new user-visible
feature, a new permission or a change to what the app is for ships as a native
build (**Mobile release** with `release_target: native`) and goes through App
Review. The notes below and the Settings screen promise this.

## Notes block

```
Live updates disclosure (Capgo):
BeWise is built with Capacitor and uses Capgo (capgo.app), a live update service, so we can ship bug fixes quickly between App Store releases. Live updates only replace the app's web layer (HTML, CSS and JavaScript run by WKWebView). They never download or run native code, never change the app's primary purpose, and never add features or permissions that were not reviewed. Any change to native code, permissions or the app's purpose ships as a new build through App Review. The app states this to users in Settings (last tab), at the bottom of the screen under "Live updates". This follows section 3.3.1(B) of the Apple Developer Program License Agreement and App Review Guidelines 2.5.2 and 2.5.19.
```

No demo account is needed: every screen works without signing in.
