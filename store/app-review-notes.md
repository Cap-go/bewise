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
2. If it is missing, or you are not sure, keep the push from releasing: put
   `[skip ci]` in the merge commit message, so GitHub starts no push workflow
   (as in a42c835). Then run **Mobile release** by hand with
   `release_target: native` and `submit_for_review` off, paste the block on
   the new version, and submit it for review from App Store Connect. For a new
   feature, also turn `publish_live_update` off (see below).

## What live updates may ship

Live updates carry bug fixes and small improvements only. A new user-visible
feature, a new permission or a change to what the app is for ships as a native
build and goes through App Review. The notes below and the Settings screen
promise this. To release one:

1. Merge with `[skip ci]` in the merge commit message. Otherwise the push
   publishes a web-only change as a live update at once. `[skip ci]` also
   skips the API and website deploys: if the change touches `apps/api`,
   `apps/translate`, `apps/website` or `en.json`, run those workflows by hand.
2. Run **Mobile release** by hand with `release_target: native` and
   `publish_live_update` off, so the new web build is not put on the
   `Production` channel before App Review (follow "When" above for the notes).
   Tag the commit you built (for example `review-3.0.50`).
3. Until App Review approves the build, any push that starts **Mobile
   release** would publish the pending feature as a live update. That is any
   change to `apps/mobile/**`, `bun.lock` (also changed by API or website
   dependency updates) or `.github/workflows/mobile.yml`. Hold those merges,
   or merge them with `[skip ci]` too.
4. Once App Review approves the build, run **Mobile release** from the tag
   ("Use workflow from" > the tag) with `release_target: ota`. This publishes
   the reviewed web build and makes it the channel's baseline for the next
   `capgo build needed` check. Normal pushes can resume after that.

## Notes block

```
Live updates disclosure (Capgo):
BeWise is built with Capacitor and uses Capgo (capgo.app), a live update service, so we can ship bug fixes quickly between App Store releases. Live updates only replace the app's web layer (HTML, CSS and JavaScript run by WKWebView). They never download or run native code, never change the app's primary purpose, and never add features or permissions that were not reviewed. Any change to native code, permissions or the app's purpose ships as a new build through App Review. The app states this to users in Settings (last tab), at the bottom of the screen under "Live updates". This follows section 3.3.1(B) of the Apple Developer Program License Agreement and App Review Guidelines 2.5.2 and 2.5.19.
```

No demo account is needed: every screen works without signing in.
