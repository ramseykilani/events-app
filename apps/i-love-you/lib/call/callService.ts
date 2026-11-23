// Keeping a call alive in the background, per platform. Android needs a
// foreground service (callService.android.ts). iOS keeps the call's audio
// running with the screen locked or the app in the background through the
// `audio` UIBackgroundModes entry (app.config.js) and the active audio
// session LiveKit starts (lib/call/platform.native.ts); the web needs
// nothing. So everywhere but Android these are no-ops.
export function setupCallService(): void {}

export async function startCallService(): Promise<void> {}

export async function stopCallService(): Promise<void> {}
