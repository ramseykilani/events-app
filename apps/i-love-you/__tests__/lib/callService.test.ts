// Android keeps a call alive in the background with a microphone foreground
// service (LiveKit RN README -> Background Processing). The device is the
// only proof the microphone survives a locked screen (STATUS.md); what can
// be pinned here is the contract: the right service type, one start per
// call, a stop that is safe to repeat, and manifest entries that match.
const mockFgs = {
  register: jest.fn(),
  start: jest.fn(() => Promise.resolve()),
  stopAll: jest.fn(() => Promise.resolve()),
};
jest.mock('@supersami/rn-foreground-service', () => ({ __esModule: true, default: mockFgs }));

// eslint-disable-next-line @typescript-eslint/no-require-imports
const android = require('../../lib/call/callService.android.ts') as typeof import('../../lib/call/callService.android');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { applyCallService } = require('../../plugins/withCallForegroundService');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const appConfig = require('../../app.config.js').default;

describe('Android call foreground service', () => {
  it('starts once per call as a microphone service with a quiet ongoing notification', async () => {
    await android.startCallService();
    await android.startCallService();
    expect(mockFgs.register).toHaveBeenCalledTimes(1);
    expect(mockFgs.start).toHaveBeenCalledTimes(1);
    expect(mockFgs.start).toHaveBeenCalledWith(
      expect.objectContaining({ ServiceType: 'microphone', importance: 'low', icon: 'notification_icon' })
    );
  });

  it('stops once, and a second stop (teardown after a failed join) is a no-op', async () => {
    await android.stopCallService();
    await android.stopCallService();
    expect(mockFgs.stopAll).toHaveBeenCalledTimes(1);
    // The next call starts it again (clearMocks resets the count per test).
    await android.startCallService();
    expect(mockFgs.start).toHaveBeenCalledTimes(1);
  });

  it('the web/iOS module is inert', async () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const other = require('../../lib/call/callService.ts') as typeof import('../../lib/call/callService');
    await expect(other.startCallService()).resolves.toBeUndefined();
    await expect(other.stopCallService()).resolves.toBeUndefined();
  });
});

describe('manifest and config', () => {
  const manifest = () => ({
    manifest: {
      $: { 'xmlns:android': 'http://schemas.android.com/apk/res/android' },
      application: [{ $: { 'android:name': '.MainApplication' }, activity: [{ $: { 'android:name': '.MainActivity' } }] }],
    },
  });

  it('declares both services as microphone type, names the channel, and drops the package\'s stray activity', () => {
    const out = applyCallService(manifest());
    const app = out.manifest.application[0];
    expect(app.service.map((s: { $: Record<string, string> }) => s.$)).toEqual([
      { 'android:name': 'com.supersami.foregroundservice.ForegroundService', 'android:foregroundServiceType': 'microphone', 'android:exported': 'false' },
      { 'android:name': 'com.supersami.foregroundservice.ForegroundServiceTask', 'android:foregroundServiceType': 'microphone', 'android:exported': 'false' },
    ]);
    expect(app.activity).toContainEqual({ $: { 'android:name': 'com.supersami.foregroundservice.MainActivity', 'tools:node': 'remove' } });
    expect(app.activity).toContainEqual({ $: { 'android:name': '.MainActivity' } });
    expect(out.manifest.$['xmlns:tools']).toBe('http://schemas.android.com/tools');
    // Idempotent: a second prebuild pass adds nothing.
    expect(applyCallService(out).manifest.application[0].service).toHaveLength(2);
  });

  it('the service type the code starts is a type the manifest declares, with its permission', () => {
    expect(android.CALL_SERVICE_CONFIG.ServiceType).toBe('microphone');
    expect(appConfig.expo.android.permissions).toEqual(
      expect.arrayContaining(['FOREGROUND_SERVICE', 'FOREGROUND_SERVICE_MICROPHONE', 'RECORD_AUDIO'])
    );
    expect(appConfig.expo.plugins).toContain('./plugins/withCallForegroundService');
    expect(appConfig.expo.ios.infoPlist.UIBackgroundModes).toContain('audio');
  });
});
