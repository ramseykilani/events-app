# Status

Living state for I Love You. Agents: read this before release or build work
and update it when any of it changes. Specs: `FEATURES.md`. Setup steps:
`SETUP.md`.

## Hosted services

| Service | State |
|---------|-------|
| Supabase project | **Not created.** Migrations and functions have only run on the CLI's local stack. |
| Twilio | **Not created.** |
| LiveKit Cloud | **Not created.** Calls verified only against a local `livekit-server --dev` (v1.9.12). |
| Expo / EAS project | **Not created.** `ILY_EAS_PROJECT_ID` unset; no EAS build exists (a local Android debug APK has been compiled, below). |
| Firebase (FCM) / APNs key | **Not created.** No push has been delivered to a device. |
| Web/PWA hosting | **None.** |
| App Store Connect / Play Console listings | **None.** Needs a privacy policy page first (FEATURES.md). |

## Code state (branch `i-love-you`, local commits only)

Verified in the cloud VM on 2026-11-23:

- `npm run typecheck`, `npm run test:conventions`: clean for both apps.
- Jest: I Love You 17 suites / 114 tests; Events unchanged at 41 / 354.
- SQL semantics (scratch Postgres 16): pairing 15, channels 13, messages 15,
  push claims 8, Android channel acks 6, pairing races 2 (two real sessions
  via dblink) — all pass; Events' SQL suite still passes.
- Migrations also applied cleanly to the Supabase CLI local stack
  (Postgres 17, with the real `realtime` and `storage` schemas), including
  `20261119000001_android_channel_acks`.
- Playwright (`e2e/`, Chromium, local stack + LiveKit dev server): setup +
  13 specs × desktop-chrome/mobile-chrome — 25 passed, 2 layout-specific
  skips by design (after the entry point moved to `index.js`). The earlier
  one-off reorder failure traced to a get_channels read racing a reorder;
  fixed in the engine and pinned in Jest; the link to the flake is
  inferred, not observed.
- Desktop shell: Linux debug build compiled and launched under Xvfb. **No
  macOS or Windows build.**

### Native build (Linux, no device)

- `npx expo-doctor`: 16/18. Failing: (1) SDK patch-version drift (expo
  54.0.33 vs ~54.0.37, expo-notifications, expo-router and four more patch
  bumps; `@types/jest` 30 vs 29) — the same report as Events, whose
  hoisted packages these are, so bumping them is a family-wide change left
  for its own task; (2) React Native Directory: `@supersami/rn-foreground-service`
  is "untested on New Architecture" (it runs through the interop layer;
  LiveKit's own RN example uses it on a New-Architecture-only RN 0.82) and
  `@livekit/react-native-expo-plugin` has no metadata.
- `npx expo prebuild` (Android and iOS, in a scratch copy): clean, no
  warnings (the earlier edge-to-edge and expo-system-ui warnings are fixed).
- **Android debug APK builds**: `./gradlew assembleDebug
  -PreactNativeArchitectures=arm64-v8a` (Gradle 8.14.3, AGP from RN 0.81.5,
  JDK 21, SDK platform 36, NDK 27.1.12297006) — BUILD SUCCESSFUL, 79 MB
  APK, New Architecture on. `@livekit/react-native` 2.9.8 and
  `@livekit/react-native-webrtc` 137.0.3 compile (libjingle_peerconnection_so
  packaged), as do the foreground-service package and expo-task-manager.
  The merged manifest has the microphone foreground services, both
  permissions, the task manager receivers, and not the foreground-service
  package's stray activity. Maven Central rate-limited this VM (HTTP 429);
  the build used Google's Maven Central mirror via a scratch Gradle init
  script.
- JS bundles for Android and iOS (`expo export`, Hermes bytecode) build.
- **Not run anywhere**: no emulator is possible here (no KVM), so the APK
  has never been installed or launched.
- iOS cannot be built on Linux. What prebuild generates was checked:
  Info.plist `UIBackgroundModes` = remote-notification, audio (the "fetch"
  expo-task-manager adds is removed by `plugins/withExactBackgroundModes.js`);
  camera/microphone/photo usage strings; entitlements `aps-environment`
  (development) and time-sensitive notifications; New Architecture on;
  autolinked pods include LiveKitExpoPlugin, livekit-react-native,
  livekit-react-native-webrtc, EXNotifications, EXTaskManager, ExpoSystemUI.
  No `pod install`, no Xcode build.

## Not verified anywhere yet

- Anything on a device: installing and launching either build, push
  delivery, the Android channel groups and their system-settings tuning
  surviving in-app changes, the "Messages" fallback for a new channel, iOS
  thread grouping/interruption levels, Reply from a locked or killed phone
  (Android background task; iOS opening the app), voice surviving
  background and screen lock (Android foreground service; iOS audio mode),
  native call audio routing, the native image picker/recorder, edge-to-edge
  layout on Android 14 and older.
- Calls over the public internet (TURN, LiveKit Cloud).
- `send-push` against the Expo push service (no device tokens exist; the
  claim and payload logic are tested in SQL and Jest).
- PWA installation on macOS/Windows by hand; Tauri on macOS/Windows.
