# BeWise

One wise quote a day. Open source showcase of a modern Capacitor app, built and shipped by [Capgo](https://capgo.app).

<a href="https://apps.apple.com/app/id1448918843">App Store</a> · <a href="https://bewise.love">bewise.love</a>

| Today | Archive | Themes | Settings |
| --- | --- | --- | --- |
| <img src="apps/website/public/screenshots/today.png" width="180" /> | <img src="apps/website/public/screenshots/archive.png" width="180" /> | <img src="apps/website/public/screenshots/themes.png" width="180" /> | <img src="apps/website/public/screenshots/settings.png" width="180" /> |

## What it shows

- **Capacitor 8** app written in Vue 3 + Tailwind 4, no UI framework.
- **Native tab bar and nav bar** (iOS 26 Liquid Glass, Android Material) with [`@capgo/capacitor-native-navigation`](https://github.com/Cap-go/capacitor-native-navigation).
- **Native-feeling page transitions** and iOS swipe back with [`@capgo/capacitor-transitions`](https://github.com/Cap-go/capacitor-transitions).
- **Cloudflare backend**: Hono API on Workers + D1 (87k quotes migrated from Supabase/Firebase), a daily cron that schedules the quote of the day, Astro website on Workers static assets.

## Layout

```
apps/mobile    Vue 3 + Capacitor 8 app (ios/, android/)
apps/api       Cloudflare Worker + D1 (api.bewise.love)
apps/website   Astro site (bewise.love)
```

## Develop

```bash
bun install
bun run dev                      # web preview of the app (browser tab bar fallback)
bun --cwd apps/api dev           # local API with a local D1
bun --cwd apps/website dev       # website
bun --cwd apps/mobile sync       # build web + cap sync
bunx cap open ios                # from apps/mobile
```

## Native releases

The app ships its web content in the store binary. Pushes run checks without publishing bundles. To release, use a manual native build with a new version, verify the listing and review notes in App Store Connect and submit the signed build. Keep bundle publication disabled.

Store listing text and screenshots live in `store/`.

## License

MIT
