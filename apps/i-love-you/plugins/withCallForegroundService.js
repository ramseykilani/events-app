// Config plugin: the Android manifest entries a call's foreground service
// needs (lib/call/callService.android.ts). LiveKit's React Native SDK
// documents this setup (README -> Background Processing -> Android) with
// @supersami/rn-foreground-service, whose own postinstall edits
// android/app/src/main/AndroidManifest.xml — which a prebuild regenerates —
// so the same entries are applied here instead, on every prebuild.
//
//   - the two services, typed "microphone" (Android 14+ requires a type, and
//     it must cover what startForeground asks for);
//   - the notification channel name/description the package reads for the
//     ongoing "in your room" notification;
//   - removal of an extra exported launcher-style activity the package's
//     library manifest declares, which this app never uses.
//
// The FOREGROUND_SERVICE and FOREGROUND_SERVICE_MICROPHONE permissions are
// listed in app.config.js -> android.permissions.
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

const PKG = 'com.supersami.foregroundservice';
const SERVICE_TYPE = 'microphone';

function upsertByName(list, name, entry) {
  const rest = (list ?? []).filter((item) => item?.$?.['android:name'] !== name);
  return [...rest, entry];
}

function applyCallService(manifest) {
  manifest.manifest.$ = manifest.manifest.$ ?? {};
  manifest.manifest.$['xmlns:tools'] = manifest.manifest.$['xmlns:tools'] ?? 'http://schemas.android.com/tools';
  const app = AndroidConfig.Manifest.getMainApplicationOrThrow(manifest);

  for (const name of [`${PKG}.ForegroundService`, `${PKG}.ForegroundServiceTask`]) {
    app.service = upsertByName(app.service, name, {
      $: { 'android:name': name, 'android:foregroundServiceType': SERVICE_TYPE, 'android:exported': 'false' },
    });
  }

  app['meta-data'] = upsertByName(app['meta-data'], `${PKG}.notification_channel_name`, {
    $: { 'android:name': `${PKG}.notification_channel_name`, 'android:value': 'Calls' },
  });
  app['meta-data'] = upsertByName(app['meta-data'], `${PKG}.notification_channel_description`, {
    $: {
      'android:name': `${PKG}.notification_channel_description`,
      'android:value': 'Shown while you are in your room, so the call keeps going when you leave the app.',
    },
  });

  app.activity = upsertByName(app.activity, `${PKG}.MainActivity`, {
    $: { 'android:name': `${PKG}.MainActivity`, 'tools:node': 'remove' },
  });
  return manifest;
}

const withCallForegroundService = (config) =>
  withAndroidManifest(config, (c) => {
    c.modResults = applyCallService(c.modResults);
    return c;
  });

module.exports = withCallForegroundService;
module.exports.applyCallService = applyCallService;
