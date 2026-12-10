import type { CapacitorConfig } from '@capacitor/cli'
import pkg from './package.json' with { type: 'json' }

const config: CapacitorConfig = {
  appId: 'ee.forgr.bewise',
  appName: 'BeWise',
  webDir: 'dist',
  backgroundColor: '#0b1016',
  ios: {
    contentInset: 'never',
    // Long press on a link must not open a Safari preview.
    allowsLinkPreview: false,
    // Fixed app shell: pages scroll inside <cap-content>, the document itself never does.
    scrollEnabled: false,
  },
  plugins: {
    CapacitorUpdater: {
      // Updater 9 removed directUpdate; 'atInstall' applies an update right after a fresh install or store update.
      autoUpdate: 'atInstall',
      autoSplashscreen: true,
      version: pkg.version,
    },
    SplashScreen: {
      launchAutoHide: false,
      backgroundColor: '#0b1016',
      showSpinner: false,
      // Capacitor 9 changed the Android default to 0: keep the 200ms fade the app shipped with.
      launchFadeOutDuration: 200,
      // show() calls (Capgo autoSplashscreen) draw drawable/splash: never stretch it.
      androidScaleType: 'CENTER_CROP',
    },
    SystemBars: {
      // Capacitor 9 defaults to 'native', which stops injecting --safe-area-inset-*;
      // src/style.css reads --safe-area-inset-top for the Android large-title padding.
      insetsHandling: 'css',
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_bewise',
      iconColor: '#00c0ff',
    },
  },
}

export default config
