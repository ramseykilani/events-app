// The notification grammar shared with the send-push edge function — one
// definition, so the Android channel ids the app creates are the ids the
// server targets (FEATURES.md -> Notifications, docs/i-love-you-design.md §4).
export {
  androidChannelId,
  buildMessagePush,
  CHIME_SOUND_FILE,
  DEFAULT_ANDROID_CHANNEL,
  MESSAGE_CATEGORY,
  messageExcerpt,
  resolveAndroidChannel,
  RING_ANDROID_CHANNEL,
  URGENT_ANDROID_CHANNEL,
  type NotifyLevel,
  type NotifySound,
} from '../supabase/functions/_shared/notificationPayload';

import {
  androidChannelId,
  DEFAULT_ANDROID_CHANNEL,
  RING_ANDROID_CHANNEL,
  URGENT_ANDROID_CHANNEL,
  type NotifySound,
} from '../supabase/functions/_shared/notificationPayload';
import { settingValue } from './channelSettings';
import type { Channel } from './types';

// What an Android OS notification channel is created with. Android applies
// importance, sound and vibration only when the channel is first created;
// re-creating an existing id updates its name, description and group and
// leaves everything the person tuned in system settings alone. So these are
// starting values — the OS owns them from then on.
export type AndroidChannelSpec = {
  id: string;
  name: string;
  description: string;
  groupId: string | null;
  importance: 'max' | 'high' | 'low';
  sound: NotifySound;
  vibrate: boolean;
};

export type AndroidChannelGroupSpec = { id: string; name: string };

export type AndroidChannelPlan = {
  groups: AndroidChannelGroupSpec[];
  channels: AndroidChannelSpec[];
  // Ours, no longer wanted: delete only after the report of what exists has
  // landed (acknowledgedAndroidChannels), so the server's list is never
  // ahead of the device.
  deleteChannels: string[];
  deleteGroups: string[];
};

export const OUR_CHANNEL_ID = /^ily\./;
const CONVERSATION_GROUP_PREFIX = 'ily.g.';

export function androidGroupId(channelId: string): string {
  return `${CONVERSATION_GROUP_PREFIX}${channelId}`;
}

// The fixed channels every device has, created before the push token is
// first reported: the default "Messages" fallback, "Needs you now" and
// "Your room".
export function fixedAndroidChannels(): AndroidChannelSpec[] {
  return [
    {
      id: DEFAULT_ANDROID_CHANNEL,
      name: 'Messages',
      description: 'Messages in a channel this phone has not set up yet. The title still names the channel.',
      groupId: null,
      importance: 'high',
      sound: 'default',
      vibrate: true,
    },
    {
      id: URGENT_ANDROID_CHANNEL,
      name: 'Needs you now',
      description: 'Messages your partner flagged as needing you now.',
      groupId: null,
      importance: 'max',
      sound: 'default',
      vibrate: true,
    },
    {
      id: RING_ANDROID_CHANNEL,
      name: 'Your room',
      description: 'When your partner is in your room and asks you to join.',
      groupId: null,
      importance: 'max',
      sound: 'default',
      vibrate: true,
    },
  ];
}

// The whole Android channel state this device should have for a channel
// list. Every active app channel — muted or not, because muting is an in-app
// choice and must not throw away what the person tuned in system settings —
// is a group named like it holding two stable channels: one that alerts and
// one that delivers quietly. The in-app level picks which one the server
// targets (or neither, when off). Archived channels lose theirs; restoring
// re-creates the same ids, and Android brings their old settings back.
//
// channels === null means the app has no channel list yet (still booting):
// only the fixed channels are made and nothing is deleted.
export function planAndroidChannels(
  channels: Channel[] | null,
  existingIds: string[],
  existingGroupIds: string[]
): AndroidChannelPlan {
  const groups: AndroidChannelGroupSpec[] = [];
  const specs: AndroidChannelSpec[] = fixedAndroidChannels();
  for (const c of channels ?? []) {
    if (c.archived_at) continue;
    const groupId = androidGroupId(c.id);
    groups.push({ id: groupId, name: c.name });
    // The sound the person chose in the app seeds the alerting channel when
    // it is first made (a preset's chime, say); afterwards the OS owns it.
    const seed = settingValue(c, 'notify_sound') as NotifySound;
    specs.push(
      {
        id: androidChannelId(c.id, 'notify'),
        name: c.name,
        description: `Messages in ${c.name}.`,
        groupId,
        importance: 'high',
        sound: seed,
        vibrate: true,
      },
      {
        id: androidChannelId(c.id, 'quiet'),
        name: `${c.name} (quietly)`,
        description: `Messages in ${c.name} while it is set to deliver quietly.`,
        groupId,
        importance: 'low',
        sound: 'none',
        vibrate: false,
      }
    );
  }
  const keep = new Set(specs.map((s) => s.id));
  const keepGroups = new Set(groups.map((g) => g.id));
  if (channels === null) return { groups, channels: specs, deleteChannels: [], deleteGroups: [] };
  return {
    groups,
    channels: specs,
    // Includes the pre-stable-id format (ily.<uuid>.<level>.<sound>).
    deleteChannels: existingIds.filter((id) => OUR_CHANNEL_ID.test(id) && !keep.has(id)),
    deleteGroups: existingGroupIds.filter(
      (id) => (id.startsWith(CONVERSATION_GROUP_PREFIX) || id === 'ily.conversations') && !keepGroups.has(id)
    ),
  };
}

// What the device reports to the server (set_push_token): our ids that
// actually exist on the device after creation, minus those about to be
// deleted — what it has really created, never what it merely asked for.
export function acknowledgedAndroidChannels(existingIds: string[], plan: AndroidChannelPlan): string[] {
  const doomed = new Set(plan.deleteChannels);
  return existingIds.filter((id) => OUR_CHANNEL_ID.test(id) && !doomed.has(id)).sort();
}

// The identity of the Android channel state, so the shell re-syncs only when
// it would change something: a channel added, renamed, archived or restored.
// Level and sound are deliberately absent — they no longer touch the OS.
export function androidChannelSignature(channels: Channel[]): string {
  return channels
    .filter((c) => !c.archived_at)
    .map((c) => `${c.id}:${c.name}`)
    .join('|');
}
