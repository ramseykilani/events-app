import {
  CHIME_SOUND_FILE,
  DEFAULT_ANDROID_CHANNEL,
  MESSAGE_CATEGORY,
  RING_ANDROID_CHANNEL,
  URGENT_ANDROID_CHANNEL,
  androidChannelId,
  buildMessagePush,
  buildRingPush,
  messageExcerpt,
  resolveAndroidChannel,
} from '../../supabase/functions/_shared/notificationPayload';
import {
  acknowledgedAndroidChannels,
  androidChannelSignature,
  androidGroupId,
  planAndroidChannels,
} from '../../lib/notificationChannels';
import type { Channel } from '../../lib/types';

// The notification grammar (FEATURES.md -> Notifications): the title is the
// channel, the body is the message, and every per-channel personal setting
// shapes the push. Pinned here because no automated test can observe a real
// device notification.

const CH = '11111111-1111-1111-1111-111111111111';
// A device that has created everything for this channel.
const ACKED = [DEFAULT_ANDROID_CHANNEL, URGENT_ANDROID_CHANNEL, RING_ANDROID_CHANNEL, `ily.c.${CH}`, `ily.c.${CH}.quiet`];
const base = {
  token: 'ExponentPushToken[x]',
  channel: { id: CH, name: 'Logistics' },
  senderName: 'Natasha',
  message: { id: 'm1', kind: 'text', body: 'Did you book the vet?', urgent: false },
  androidChannels: ACKED,
};

describe('buildMessagePush', () => {
  it('notify: channel title, message body, sound, active, per-channel thread and Android channel', () => {
    const p = buildMessagePush({ ...base, settings: {} })!;
    expect(p.title).toBe('Logistics');
    expect(p.subtitle).toBe('Natasha');
    expect(p.body).toBe('Did you book the vet?');
    expect(p.sound).toBe('default');
    expect(p.interruptionLevel).toBe('active');
    expect(p.threadId).toBe(base.channel.id);
    expect(p.channelId).toBe(androidChannelId(base.channel.id, 'notify'));
    expect(p.categoryId).toBe(MESSAGE_CATEGORY);
    expect(p.data).toEqual({ kind: 'message', channelId: base.channel.id, messageId: 'm1' });
  });

  it('quiet: no sound, passive, the quiet Android channel', () => {
    const p = buildMessagePush({ ...base, settings: { notify_level: 'quiet', notify_sound: 'chime' } })!;
    expect(p.sound).toBeNull();
    expect(p.interruptionLevel).toBe('passive');
    expect(p.priority).toBe('normal');
    expect(p.channelId).toBe(androidChannelId(base.channel.id, 'quiet'));
  });

  it('Android channel ids are stable: level and sound never change them, only notify vs quiet picks one', () => {
    const ids = new Set(
      (['default', 'chime', 'none'] as const).map(
        (sound) => buildMessagePush({ ...base, settings: { notify_sound: sound } })!.channelId
      )
    );
    expect([...ids]).toEqual([`ily.c.${CH}`]);
    expect(androidChannelId(CH)).toBe(`ily.c.${CH}`);
    expect(androidChannelId(CH, 'quiet')).toBe(`ily.c.${CH}.quiet`);
  });

  it('none: nothing — unless the message needs them now', () => {
    expect(buildMessagePush({ ...base, settings: { notify_level: 'none' } })).toBeNull();
    const urgent = buildMessagePush({
      ...base,
      message: { ...base.message, urgent: true },
      settings: { notify_level: 'none', notify_preview: false },
    })!;
    expect(urgent.title).toBe('Needs you now · Logistics');
    expect(urgent.interruptionLevel).toBe('time-sensitive');
    expect(urgent.channelId).toBe(URGENT_ANDROID_CHANNEL);
    // Urgency pierces the level, not the reader's privacy choice: with
    // previews off the text stays hidden (the title still says it is urgent).
    expect(urgent.body).toBe('New message');
    expect(urgent.body).not.toContain('vet');
    const shown = buildMessagePush({ ...base, message: { ...base.message, urgent: true }, settings: { notify_level: 'quiet' } })!;
    expect(shown.body).toBe('Did you book the vet?');
    expect(shown.interruptionLevel).toBe('time-sensitive');
  });

  it('respects the preview choice and the chime sound', () => {
    expect(buildMessagePush({ ...base, settings: { notify_preview: false } })!.body).toBe('New message');
    expect(buildMessagePush({ ...base, settings: { notify_sound: 'chime' } })!.sound).toBe(CHIME_SOUND_FILE);
    expect(buildMessagePush({ ...base, settings: { notify_sound: 'none' } })!.sound).toBeNull();
  });

  it('excerpts photos, voice notes and long text', () => {
    expect(messageExcerpt('image', null)).toBe('Photo');
    expect(messageExcerpt('voice', null)).toBe('Voice note');
    const long = messageExcerpt('text', 'word '.repeat(100));
    expect(long.length).toBeLessThanOrEqual(181);
    expect(long.endsWith('…')).toBe(true);
  });

  it('ring pushes target the ring channel and open the room', () => {
    const p = buildRingPush('t', 'Natasha', ACKED);
    expect(p.channelId).toBe(RING_ANDROID_CHANNEL);
    expect(p.data).toEqual({ kind: 'ring' });
    expect(p.body).toContain('Natasha');
  });
});

describe('no push is dropped for want of an Android channel', () => {
  const NEW = '22222222-2222-2222-2222-222222222222';
  const fresh = { ...base, channel: { id: NEW, name: 'Weekend' } };

  it('a channel the device has not created yet lands on the default channel, still titled with the channel', () => {
    const p = buildMessagePush({ ...fresh, settings: {} })!;
    expect(p.channelId).toBe(DEFAULT_ANDROID_CHANNEL);
    expect(p.title).toBe('Weekend');
    expect(p.threadId).toBe(NEW);
    const quiet = buildMessagePush({ ...fresh, settings: { notify_level: 'quiet' } })!;
    expect(quiet.channelId).toBe(DEFAULT_ANDROID_CHANNEL);
  });

  it('once the device reports the channel, pushes target it', () => {
    const p = buildMessagePush({ ...fresh, androidChannels: [...ACKED, `ily.c.${NEW}`], settings: {} })!;
    expect(p.channelId).toBe(`ily.c.${NEW}`);
  });

  it('a device that reported nothing (iOS, or an older Android build) gets no channel id at all', () => {
    for (const androidChannels of [undefined, null, [] as string[]]) {
      const p = buildMessagePush({ ...base, androidChannels, settings: {} })!;
      expect(p).not.toHaveProperty('channelId');
      const urgent = buildMessagePush({ ...base, androidChannels, message: { ...base.message, urgent: true }, settings: {} })!;
      expect(urgent).not.toHaveProperty('channelId');
      expect(buildRingPush('t', 'Natasha', androidChannels)).not.toHaveProperty('channelId');
    }
  });

  it('urgent and ring fall back like everything else', () => {
    expect(resolveAndroidChannel(URGENT_ANDROID_CHANNEL, [DEFAULT_ANDROID_CHANNEL])).toBe(DEFAULT_ANDROID_CHANNEL);
    expect(buildRingPush('t', 'N', [DEFAULT_ANDROID_CHANNEL]).channelId).toBe(DEFAULT_ANDROID_CHANNEL);
  });

  it('iOS fields do not depend on Android acknowledgments', () => {
    const a = buildMessagePush({ ...base, androidChannels: null, settings: { notify_sound: 'chime' } })!;
    expect(a.sound).toBe(CHIME_SOUND_FILE);
    expect(a.threadId).toBe(CH);
    expect(a.interruptionLevel).toBe('active');
  });
});

describe('Android notification channels follow the app channels', () => {
  const ch = (id: string, name: string, my: Record<string, string>, archived = false): Channel => ({
    id,
    name,
    icon: 'leaf-outline',
    position: 1,
    archived_at: archived ? '2026-11-18T00:00:00Z' : null,
    settings: {},
    my_settings: my,
    last_message_at: null,
    last_message_sender: null,
    last_message_preview: null,
    last_read_at: null,
    unread: false,
    updated_at: '2026-11-18T00:00:00Z',
  });
  const a = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
  const b = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
  const c = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
  const d = 'dddddddd-dddd-dddd-dddd-dddddddddddd';

  it('fixed channels always; each active app channel — muted ones too — is a named group of two stable channels', () => {
    const plan = planAndroidChannels(
      [
        ch(a, 'Everyday', {}),
        ch(b, 'Heart-to-heart', { notify_level: 'quiet' }),
        ch(c, 'Muted', { notify_level: 'none' }),
        ch(d, 'Old', {}, true),
      ],
      [],
      []
    );
    expect(plan.groups).toEqual([
      { id: androidGroupId(a), name: 'Everyday' },
      { id: androidGroupId(b), name: 'Heart-to-heart' },
      { id: androidGroupId(c), name: 'Muted' },
    ]);
    expect(plan.channels.map((s) => s.id)).toEqual([
      DEFAULT_ANDROID_CHANNEL,
      URGENT_ANDROID_CHANNEL,
      RING_ANDROID_CHANNEL,
      `ily.c.${a}`,
      `ily.c.${a}.quiet`,
      `ily.c.${b}`,
      `ily.c.${b}.quiet`,
      `ily.c.${c}`,
      `ily.c.${c}.quiet`,
    ]);
    const everyday = plan.channels.find((s) => s.id === `ily.c.${a}`)!;
    expect(everyday).toMatchObject({ name: 'Everyday', groupId: androidGroupId(a), importance: 'high', sound: 'default' });
    const quiet = plan.channels.find((s) => s.id === `ily.c.${a}.quiet`)!;
    expect(quiet).toMatchObject({ name: 'Everyday (quietly)', importance: 'low', sound: 'none', vibrate: false });
  });

  it('the in-app sound only seeds a new channel; changing level or sound never replaces or deletes one', () => {
    const before = planAndroidChannels([ch(a, 'Everyday', {})], [], []);
    const existing = before.channels.map((s) => s.id);
    const changes: Record<string, string>[] = [
      { notify_level: 'quiet' },
      { notify_level: 'none' },
      { notify_sound: 'chime' },
      { notify_sound: 'none' },
    ];
    for (const my of changes) {
      const after = planAndroidChannels([ch(a, 'Everyday', my)], existing, [androidGroupId(a)]);
      expect(after.channels.map((s) => s.id)).toEqual(existing);
      expect(after.deleteChannels).toEqual([]);
      expect(after.deleteGroups).toEqual([]);
    }
    expect(planAndroidChannels([ch(a, 'E', { notify_sound: 'chime' })], [], []).channels[3].sound).toBe('chime');
  });

  it('a rename keeps the ids and renames the group and channels', () => {
    const plan = planAndroidChannels([ch(a, 'Daily', {})], [`ily.c.${a}`, `ily.c.${a}.quiet`], [androidGroupId(a)]);
    expect(plan.groups).toEqual([{ id: androidGroupId(a), name: 'Daily' }]);
    expect(plan.channels.find((s) => s.id === `ily.c.${a}`)!.name).toBe('Daily');
    expect(plan.deleteChannels).toEqual([]);
  });

  it('archiving removes the channel\'s group and channels; foreign and fixed channels are left alone; the old id format is cleaned up', () => {
    const existing = [
      DEFAULT_ANDROID_CHANNEL,
      URGENT_ANDROID_CHANNEL,
      `ily.c.${a}`,
      `ily.c.${a}.quiet`,
      `ily.c.${d}`,
      `ily.c.${d}.quiet`,
      `ily.${a}.notify.default`,
      'expo_default',
      'com.supersami.foregroundservice.channel',
    ];
    const plan = planAndroidChannels([ch(a, 'Everyday', {}), ch(d, 'Old', {}, true)], existing, [
      androidGroupId(a),
      androidGroupId(d),
      'ily.conversations',
      'someone.else',
    ]);
    expect(plan.deleteChannels).toEqual([`ily.c.${d}`, `ily.c.${d}.quiet`, `ily.${a}.notify.default`]);
    expect(plan.deleteGroups).toEqual([androidGroupId(d), 'ily.conversations']);
  });

  it('before the channel list is known, only the fixed channels are made and nothing is deleted', () => {
    const plan = planAndroidChannels(null, [`ily.c.${a}`, `ily.c.${a}.quiet`], [androidGroupId(a)]);
    expect(plan.channels.map((s) => s.id)).toEqual([DEFAULT_ANDROID_CHANNEL, URGENT_ANDROID_CHANNEL, RING_ANDROID_CHANNEL]);
    expect(plan.deleteChannels).toEqual([]);
    expect(plan.deleteGroups).toEqual([]);
  });

  it('the device acknowledges what exists, never what it is about to delete or what is not ours', () => {
    const plan = planAndroidChannels([ch(a, 'Everyday', {})], [`ily.c.${d}`], []);
    const exists = [DEFAULT_ANDROID_CHANNEL, `ily.c.${a}`, `ily.c.${d}`, 'expo_default'];
    expect(acknowledgedAndroidChannels(exists, plan)).toEqual([`ily.c.${a}`, DEFAULT_ANDROID_CHANNEL]);
  });

  it('re-syncs only for changes the OS can see (add, rename, archive) — not level or sound', () => {
    const sig = androidChannelSignature([ch(a, 'Everyday', {})]);
    expect(androidChannelSignature([ch(a, 'Everyday', { notify_level: 'none', notify_sound: 'chime' })])).toBe(sig);
    expect(androidChannelSignature([ch(a, 'Daily', {})])).not.toBe(sig);
    expect(androidChannelSignature([ch(a, 'Everyday', {}, true)])).not.toBe(sig);
    expect(androidChannelSignature([ch(a, 'Everyday', {}), ch(b, 'New', {})])).not.toBe(sig);
  });
});
