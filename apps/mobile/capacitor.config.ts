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
      autoUpdate: true,
      autoSplashscreen: true,
      directUpdate: 'atInstall',
      version: pkg.version,
    },
    SplashScreen: {
      launchAutoHide: false,
      backgroundColor: '#0b1016',
      showSpinner: false,
      // show() calls (Capgo autoSplashscreen) draw drawable/splash: never stretch it.
      androidScaleType: 'CENTER_CROP',
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_bewise',
      iconColor: '#00c0ff',
    },
  },
}

export default config
