// The phone half, lib/notifications.native.ts, run as Android against a fake
// OS channel store: the order that keeps "no push dropped" true — create the
// channels, report the ids that exist with the token, and only then delete —
// and the per-platform Reply action. A real device is still the only proof
// that Android shows the result (STATUS.md).
import type { Channel } from '../../lib/types';

const mockOsChannels = new Map<string, Record<string, unknown>>();
const mockOsGroups = new Map<string, Record<string, unknown>>();
const mockCalls: string[] = [];

jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  getPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
  requestPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
  getExpoPushTokenAsync: jest.fn(() => Promise.resolve({ data: 'ExponentPushToken[device]' })),
  setNotificationCategoryAsync: jest.fn(() => Promise.resolve(null)),
  setNotificationChannelGroupAsync: jest.fn((id: string, g: Record<string, unknown>) => {
    mockOsGroups.set(id, g);
    return Promise.resolve(null);
  }),
  setNotificationChannelAsync: jest.fn((id: string, c: Record<string, unknown>) => {
    mockCalls.push(`create ${id}`);
    // Android: re-creating an existing id keeps its importance and sound.
    const prev = mockOsChannels.get(id);
    mockOsChannels.set(id, prev ? { ...prev, name: c.name, description: c.description } : c);
    return Promise.resolve(null);
  }),
  getNotificationChannelsAsync: jest.fn(() => Promise.resolve([...mockOsChannels.keys()].map((id) => ({ id })))),
  getNotificationChannelGroupsAsync: jest.fn(() => Promise.resolve([...mockOsGroups.keys()].map((id) => ({ id })))),
  deleteNotificationChannelAsync: jest.fn((id: string) => {
    mockCalls.push(`delete ${id}`);
    mockOsChannels.delete(id);
    return Promise.resolve();
  }),
  deleteNotificationChannelGroupAsync: jest.fn((id: string) => {
    mockOsGroups.delete(id);
    return Promise.resolve();
  }),
  addNotificationResponseReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
  getLastNotificationResponse: jest.fn(() => null),
  clearLastNotificationResponse: jest.fn(),
  dismissNotificationAsync: jest.fn(() => Promise.resolve()),
  AndroidImportance: { MAX: 5, HIGH: 4, DEFAULT: 3, LOW: 2, MIN: 1 },
  AndroidNotificationVisibility: { PRIVATE: 0, PUBLIC: 1 },
}));
jest.mock('expo-device', () => ({ isDevice: true }));
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { expoConfig: { extra: { eas: { projectId: 'p' } }, android: { package: 'com.rkilani.iloveyou' } } },
}));
const mockSetPushToken = jest.fn((_token: string | null, _channels?: string[]) => {
  mockCalls.push('report');
  return Promise.resolve();
});
jest.mock('../../lib/api', () => ({ api: { setPushToken: (t: string | null, c?: string[]) => mockSetPushToken(t, c) } }));

const A = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
const B = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
const ch = (id: string, name: string, my: Record<string, string> = {}, archived = false): Channel => ({
  id,
  name,
  icon: 'leaf-outline',
  position: 1,
  archived_at: archived ? '2026-11-19T00:00:00Z' : null,
  settings: {},
  my_settings: my,
  last_message_at: null,
  last_message_sender: null,
  last_message_preview: null,
  last_read_at: null,
  unread: false,
  updated_at: '',
});

// A fresh module registry per load (not isolateModules: the RN preset's
// inline requires resolve Platform at call time, after an isolated registry
// is gone), with Platform.OS set on that registry's Platform.
function load(os: 'android' | 'ios'): typeof import('../../lib/notifications.native') {
  jest.resetModules();
  const { Platform } = require('react-native');
  Object.defineProperty(Platform, 'OS', { value: os, configurable: true });
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require('../../lib/notifications.native.ts');
}

beforeEach(() => {
  mockOsChannels.clear();
  mockOsGroups.clear();
  mockCalls.length = 0;
  mockSetPushToken.mockClear();
});

describe('Android channel sync and acknowledgment', () => {
  it('reports the token with exactly the channel ids that exist, after creating them', async () => {
    const n = load('android');
    await n.syncNotificationChannels([ch(A, 'Everyday')]);
    expect(mockSetPushToken).toHaveBeenCalledTimes(1);
    const [token, acked] = mockSetPushToken.mock.calls[0];
    expect(token).toBe('ExponentPushToken[device]');
    expect(acked).toEqual([`ily.c.${A}`, `ily.c.${A}.quiet`, 'ily.messages', 'ily.ring', 'ily.urgent']);
    expect(mockCalls.indexOf('report')).toBeGreaterThan(mockCalls.lastIndexOf(`create ily.c.${A}.quiet`));
    expect(mockOsGroups.get(`ily.g.${A}`)).toEqual({ name: 'Everyday' });
  });

  it('a level or sound change leaves the OS channels (and what the person tuned) untouched', async () => {
    const n = load('android');
    await n.syncNotificationChannels([ch(A, 'Everyday')]);
    mockOsChannels.set(`ily.c.${A}`, { ...mockOsChannels.get(`ily.c.${A}`), sound: 'user-picked.ogg', importance: 3 });
    await n.syncNotificationChannels([ch(A, 'Everyday', { notify_level: 'quiet', notify_sound: 'chime' })]);
    expect(mockCalls.filter((c) => c.startsWith('delete'))).toEqual([]);
    expect(mockOsChannels.get(`ily.c.${A}`)).toMatchObject({ sound: 'user-picked.ogg', importance: 3 });
  });

  it('archiving deletes only after the shrunken list has been reported', async () => {
    const n = load('android');
    await n.syncNotificationChannels([ch(A, 'Everyday'), ch(B, 'Weekend')]);
    mockCalls.length = 0;
    await n.syncNotificationChannels([ch(A, 'Everyday'), ch(B, 'Weekend', {}, true)]);
    const acked = mockSetPushToken.mock.calls[1][1]!;
    expect(acked).not.toContain(`ily.c.${B}`);
    expect(mockCalls.indexOf('report')).toBeLessThan(mockCalls.indexOf(`delete ily.c.${B}`));
    expect(mockOsChannels.has(`ily.c.${B}`)).toBe(false);
  });

  it('if the report fails nothing is deleted, so the server never targets a deleted channel', async () => {
    const n = load('android');
    await n.syncNotificationChannels([ch(A, 'Everyday'), ch(B, 'Weekend')]);
    mockSetPushToken.mockImplementationOnce(() => Promise.reject(new Error('offline')));
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    await n.syncNotificationChannels([ch(A, 'Everyday')]);
    spy.mockRestore();
    expect(mockOsChannels.has(`ily.c.${B}`)).toBe(true);
  });

  it('registering before the channel list is known keeps the per-channel channels', async () => {
    const n = load('android');
    mockOsChannels.set(`ily.c.${A}`, { name: 'Everyday' });
    await n.registerDevice();
    expect(mockOsChannels.has(`ily.c.${A}`)).toBe(true);
    expect(mockSetPushToken.mock.calls[0][1]).toContain(`ily.c.${A}`);
    expect(mockSetPushToken.mock.calls[0][1]).toContain('ily.messages');
  });
});

describe('platform split', () => {
  it('iOS registers the token without Android channels and makes none', async () => {
    const n = load('ios');
    await n.syncNotificationChannels([ch(A, 'Everyday')]);
    await n.registerDevice();
    expect(mockOsChannels.size).toBe(0);
    expect(mockSetPushToken).toHaveBeenCalledWith('ExponentPushToken[device]', undefined);
  });

  it('the Reply action opens the app on iOS and stays in the background on Android', async () => {
    for (const [os, opens] of [['ios', true], ['android', false]] as const) {
      const n = load(os);
      const Notifications = require('expo-notifications');
      await n.registerDevice();
      const [, actions] = Notifications.setNotificationCategoryAsync.mock.calls[0];
      expect(actions[0]).toMatchObject({ identifier: 'reply', options: { opensAppToForeground: opens } });
    }
  });
});
