// The notification grammar (FEATURES.md -> Notifications). Pure, so Jest pins
// it and the app shares it: the client creates the Android notification
// channels with the same ids the server targets (lib/notificationChannels.ts
// re-exports these), so the two can never disagree about where a message
// lands.
//
// The design: every notification says, at a glance, that it is your partner
// and what kind of conversation it is. The title is the channel; the body is
// the message (or nothing but "New message" when the reader chose no
// preview). On iOS each channel is its own thread (threadId) with its own
// sound and interruption level, all set here per push from the reader's
// in-app settings. On Android each channel has its own stable OS
// notification channels, whose sound, vibration and importance belong to the
// OS (system settings) from the moment they are created
// (docs/i-love-you-design.md §4).

export type NotifyLevel = 'notify' | 'quiet' | 'none';
export type NotifySound = 'default' | 'chime' | 'none';

// Android: two stable OS channels per app channel — one that alerts, one
// that delivers quietly — so the in-app level picks which one a push targets
// and never has to replace a channel. Android fixes a channel's importance
// and sound at creation and only the person may change them afterwards (in
// system settings); because these ids never encode level or sound, whatever
// the person tunes there survives every in-app change. Deleting and later
// re-creating the same id (archive, then restore) brings Android's saved
// settings for it back.
export function androidChannelId(channelId: string, level: Exclude<NotifyLevel, 'none'> = 'notify'): string {
  return level === 'quiet' ? `ily.c.${channelId}.quiet` : `ily.c.${channelId}`;
}

// The always-present fallback ("Messages"): created before the push token is
// ever reported, so a push for an app channel this device has not created an
// OS channel for yet (the partner made it a moment ago) still shows — titled
// with the channel's name — instead of being dropped by Android.
export const DEFAULT_ANDROID_CHANNEL = 'ily.messages';

// Fixed OS channels outside the per-conversation ones: "needs you now" and
// rings each get one, created at high importance.
export const URGENT_ANDROID_CHANNEL = 'ily.urgent';
export const RING_ANDROID_CHANNEL = 'ily.ring';

// Where a push may land on this device. Expo does not display a push aimed
// at a channel id the device has not created, so the server only targets ids
// the device reported creating (set_push_token's p_android_channels):
// the wanted channel if acknowledged, else the default channel if
// acknowledged, else no channel id at all (Expo then uses its own "Default"
// channel, which it creates on demand) — never a drop.
export function resolveAndroidChannel(wanted: string, acknowledged: readonly string[] | null | undefined): string | undefined {
  const acked = acknowledged ?? [];
  if (acked.includes(wanted)) return wanted;
  if (acked.includes(DEFAULT_ANDROID_CHANNEL)) return DEFAULT_ANDROID_CHANNEL;
  return undefined;
}

// The interactive category: a Reply text action (lib/notifications.native.ts
// registers it per platform — see replyActionOptions).
export const MESSAGE_CATEGORY = 'ily.message';

// Bundled with the app (app.config.js -> expo-notifications sounds).
export const CHIME_SOUND_FILE = 'chime.wav';

export const PREVIEW_MAX = 180;

export type PushMessage = {
  to: string;
  title: string;
  subtitle?: string;
  body: string;
  data: Record<string, string>;
  sound: string | null;
  priority: 'default' | 'normal' | 'high';
  interruptionLevel: 'active' | 'passive' | 'time-sensitive';
  // Android only; omitted when the device has acknowledged no channel we
  // could use (resolveAndroidChannel).
  channelId?: string;
  threadId: string;
  categoryId?: string;
};

export type MessagePushInput = {
  token: string;
  channel: { id: string; name: string };
  senderName: string;
  message: { id: string; kind: string; body: string | null; urgent: boolean };
  settings: { notify_level?: unknown; notify_preview?: unknown; notify_sound?: unknown };
  // The Android notification channel ids the reader's device reported
  // creating; null/absent for iOS and for a device that reported none.
  androidChannels?: readonly string[] | null;
};

function asLevel(value: unknown): NotifyLevel {
  return value === 'quiet' || value === 'none' ? value : 'notify';
}

function asSound(value: unknown): NotifySound {
  return value === 'chime' || value === 'none' ? value : 'default';
}

export function messageExcerpt(kind: string, body: string | null): string {
  if (kind === 'image' && !body?.trim()) return 'Photo';
  if (kind === 'voice') return 'Voice note';
  const clean = (body ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= PREVIEW_MAX) return clean;
  const cut = clean.slice(0, PREVIEW_MAX);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : PREVIEW_MAX).trimEnd()}…`;
}

function soundValue(sound: NotifySound): string | null {
  if (sound === 'none') return null;
  return sound === 'chime' ? CHIME_SOUND_FILE : 'default';
}

function withChannel(push: Omit<PushMessage, 'channelId'>, channelId: string | undefined): PushMessage {
  return channelId ? { ...push, channelId } : push;
}

// null = do not notify. The SQL claim already drops 'none' unless urgent;
// this re-checks so the builder is safe on its own.
export function buildMessagePush(input: MessagePushInput): PushMessage | null {
  const level = asLevel(input.settings.notify_level);
  const sound = asSound(input.settings.notify_sound);
  const preview = input.settings.notify_preview !== false;
  const urgent = input.message.urgent;
  if (level === 'none' && !urgent) return null;

  // The reader's "show message text" choice holds for every push, "needs you
  // now" included: urgency pierces a quiet or off level, never privacy.
  const body = preview ? messageExcerpt(input.message.kind, input.message.body) : 'New message';
  const data = {
    kind: 'message',
    channelId: input.channel.id,
    messageId: input.message.id,
  };

  if (urgent) {
    return withChannel(
      {
        to: input.token,
        title: `Needs you now · ${input.channel.name}`,
        subtitle: input.senderName,
        body,
        data,
        sound: 'default',
        priority: 'high',
        interruptionLevel: 'time-sensitive',
        threadId: input.channel.id,
        categoryId: MESSAGE_CATEGORY,
      },
      resolveAndroidChannel(URGENT_ANDROID_CHANNEL, input.androidChannels)
    );
  }

  const quiet = level === 'quiet';
  return withChannel(
    {
      to: input.token,
      title: input.channel.name,
      subtitle: input.senderName,
      body,
      data,
      // iOS only (Expo ignores sound on Android 8+, where the OS channel's
      // own sound plays).
      sound: quiet ? null : soundValue(sound),
      priority: quiet ? 'normal' : 'high',
      interruptionLevel: quiet ? 'passive' : 'active',
      threadId: input.channel.id,
      categoryId: MESSAGE_CATEGORY,
    },
    resolveAndroidChannel(androidChannelId(input.channel.id, quiet ? 'quiet' : 'notify'), input.androidChannels)
  );
}

export function buildRingPush(
  token: string,
  callerName: string,
  androidChannels?: readonly string[] | null
): PushMessage {
  return withChannel(
    {
      to: token,
      title: 'Your room',
      subtitle: callerName,
      body: `${callerName} is in your room. Tap to join.`,
      data: { kind: 'ring' },
      sound: 'default',
      priority: 'high',
      interruptionLevel: 'time-sensitive',
      threadId: 'ily.room',
    },
    resolveAndroidChannel(RING_ANDROID_CHANNEL, androidChannels)
  );
}
