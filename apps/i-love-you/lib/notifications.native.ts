import { Linking, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { api } from './api';
import type { Channel, Message } from './types';
import {
  CHIME_SOUND_FILE,
  MESSAGE_CATEGORY,
  androidChannelId,
  planAndroidChannels,
  acknowledgedAndroidChannels,
  type AndroidChannelSpec,
} from './notificationChannels';
import {
  REPLY_ACTION,
  createResponseDeduper,
  parseReplyResponse,
  replyActionOptions,
  replyMessageId,
  responseKey,
} from './notificationReply';

// Phone half of notifications (FEATURES.md -> Notifications,
// docs/i-love-you-design.md §4). Push comes from the send-push edge
// function; this module owns the device side:
//   - Android: every active app channel is an OS channel group holding two
//     stable OS channels (alerting and quiet), created with starting values
//     and renamed/removed in step with the app channel; sound, vibration and
//     importance belong to system settings from then on. The device reports
//     the OS channel ids it has created along with its push token, and the
//     server only targets those (falling back to "Messages").
//   - iOS: the server sets threadId per channel (grouping), the sound and the
//     interruption level (passive for quiet, time-sensitive for "needs you
//     now") from the reader's per-channel settings.
//   - Reply on message notifications: answered in the background on
//     Android, by opening the app on iOS (lib/notificationReply.ts says why).
//   - Foreground: a message for the channel already on screen is not shown.
//
// The OS permission prompt has exactly one call site: requestPermission()
// (Settings -> Notifications, and the one-time card after pairing).

export type PermissionState = 'granted' | 'denied' | 'undetermined' | 'unsupported';

type Handlers = {
  openChannel: (channelId: string) => void;
  // id: derived from the notification, so a repeated delivery of the same
  // reply is a no-op (ChatEngine.send).
  reply: (channelId: string, text: string, replyToId: string | null, id: string) => Promise<void>;
  openRoom: () => void;
};

let activeChannelId: string | null = null;
// The channel list the last sync saw; null until the shell has one, so a
// registration before then never mistakes "not loaded yet" for "no channels"
// and deletes the device's per-channel OS channels.
let knownChannels: Channel[] | null = null;
let syncChain: Promise<void> = Promise.resolve();

Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    const data = notification.request.content.data as { channelId?: string } | undefined;
    const onScreen = !!data?.channelId && data.channelId === activeChannelId;
    return {
      shouldShowAlert: !onScreen,
      shouldShowBanner: !onScreen,
      shouldShowList: !onScreen,
      shouldPlaySound: !onScreen,
      shouldSetBadge: false,
    };
  },
});

export function setActiveChannel(channelId: string | null): void {
  activeChannelId = channelId;
}

export async function getPermission(): Promise<PermissionState> {
  if (!Device.isDevice) return 'unsupported';
  const { status } = await Notifications.getPermissionsAsync();
  return status === 'granted' ? 'granted' : status === 'denied' ? 'denied' : 'undetermined';
}

export async function requestPermission(): Promise<PermissionState> {
  if (!Device.isDevice) return 'unsupported';
  // Android 13+ shows the prompt only once a notification channel exists.
  if (Platform.OS === 'android') await createAndroidChannels(planAndroidChannels(null, [], []).channels, []);
  const { status } = await Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowSound: true, allowBadge: false },
  });
  return status === 'granted' ? 'granted' : status === 'denied' ? 'denied' : 'undetermined';
}

async function expoPushToken(): Promise<string | null> {
  const projectId =
    (Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined)?.eas?.projectId ??
    Constants.easConfig?.projectId;
  if (!projectId) {
    console.warn('No EAS projectId: push tokens need `eas init` (SETUP.md -> EAS).');
    return null;
  }
  const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
  return data;
}

async function configureCategories(): Promise<void> {
  await Notifications.setNotificationCategoryAsync(MESSAGE_CATEGORY, [
    {
      identifier: REPLY_ACTION,
      buttonTitle: 'Reply',
      textInput: { submitButtonTitle: 'Send', placeholder: 'Reply' },
      // Android answers in the background (lib/notificationTask.native.ts);
      // iOS runs no JavaScript for a background action on a killed app, so
      // its Reply opens the app and sends from there.
      options: replyActionOptions(Platform.OS),
    },
  ]);
}

function soundFor(spec: AndroidChannelSpec): string | null {
  if (spec.sound === 'none') return null;
  return spec.sound === 'chime' ? CHIME_SOUND_FILE : 'default';
}

const IMPORTANCE = {
  max: Notifications.AndroidImportance.MAX,
  high: Notifications.AndroidImportance.HIGH,
  low: Notifications.AndroidImportance.LOW,
};

async function createAndroidChannels(
  channels: AndroidChannelSpec[],
  groups: { id: string; name: string }[]
): Promise<void> {
  for (const g of groups) {
    // Re-setting a group updates its name (a rename).
    await Notifications.setNotificationChannelGroupAsync(g.id, { name: g.name });
  }
  for (const spec of channels) {
    // Re-setting an existing id updates only its name, description and
    // group; Android keeps whatever importance, sound and vibration it has
    // (the starting values below, or the person's own choice).
    await Notifications.setNotificationChannelAsync(spec.id, {
      name: spec.name,
      description: spec.description,
      ...(spec.groupId ? { groupId: spec.groupId } : {}),
      importance: IMPORTANCE[spec.importance],
      sound: soundFor(spec),
      enableVibrate: spec.vibrate,
      vibrationPattern: spec.vibrate ? [0, 180, 100, 180] : null,
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PRIVATE,
    });
  }
}

// The one registration path: on Android it makes the OS channels, reports
// the token with the ids that now exist, and only then deletes stale ones,
// so the server's list is never ahead of the device. Never prompts.
async function registerOnce(): Promise<void> {
  if (!Device.isDevice || (await getPermission()) !== 'granted') {
    // No token to report; Android channels are still kept in step.
    if (Platform.OS === 'android' && knownChannels) await syncAndroid(null);
    return;
  }
  await configureCategories();
  if (Platform.OS !== 'android') {
    const token = await expoPushToken();
    if (token) await api.setPushToken(token);
    return;
  }
  // Expo: channels must exist before the token is requested.
  await syncAndroid(async (acknowledged) => {
    const token = await expoPushToken();
    if (token) await api.setPushToken(token, acknowledged);
  });
}

async function syncAndroid(report: ((acknowledged: string[]) => Promise<void>) | null): Promise<void> {
  const existingBefore = await Notifications.getNotificationChannelsAsync();
  const groupsBefore = await Notifications.getNotificationChannelGroupsAsync();
  const plan = planAndroidChannels(
    knownChannels,
    existingBefore.map((c) => c.id),
    groupsBefore.map((g) => g.id)
  );
  await createAndroidChannels(plan.channels, plan.groups);
  const existingAfter = (await Notifications.getNotificationChannelsAsync()).map((c) => c.id);
  if (report) await report(acknowledgedAndroidChannels(existingAfter, plan));
  for (const id of plan.deleteChannels) await Notifications.deleteNotificationChannelAsync(id);
  for (const id of plan.deleteGroups) await Notifications.deleteNotificationChannelGroupAsync(id);
}

function enqueue(): Promise<void> {
  syncChain = syncChain
    .then(registerOnce)
    .catch((err) => console.error('notification registration failed:', err));
  return syncChain;
}

// After permission is granted, on pairing, and whenever the app's channels
// change in a way the OS can see (androidChannelSignature).
export function registerDevice(): Promise<void> {
  return enqueue();
}

export function syncNotificationChannels(channels: Channel[]): Promise<void> {
  knownChannels = channels;
  return enqueue();
}

// Android: sound, vibration and importance live in system settings — this
// opens the channel's own page there (the app's notification page if the OS
// refuses the channel intent).
export async function openChannelSystemSettings(channelId: string): Promise<void> {
  const pkg = Constants.expoConfig?.android?.package;
  try {
    if (Platform.OS !== 'android' || !pkg) throw new Error('not android');
    await Linking.sendIntent('android.settings.CHANNEL_NOTIFICATION_SETTINGS', [
      { key: 'android.provider.extra.APP_PACKAGE', value: pkg },
      { key: 'android.provider.extra.CHANNEL_ID', value: androidChannelId(channelId, 'notify') },
    ]);
  } catch {
    await Linking.openSettings();
  }
}

const firstDelivery = createResponseDeduper();

export function setupResponseHandling(handlers: Handlers): () => void {
  const handle = (response: Notifications.NotificationResponse) => {
    const key = responseKey(response);
    if (key && !firstDelivery(key)) return;
    const data = response.notification.request.content.data as
      | { kind?: string; channelId?: string; messageId?: string }
      | undefined;
    if (data?.kind === 'ring') {
      handlers.openRoom();
      return;
    }
    if (response.actionIdentifier === REPLY_ACTION) {
      const reply = parseReplyResponse(response);
      if (!reply) return;
      handlers
        .reply(reply.channelId, reply.text, reply.replyToId, replyMessageId(reply.notificationId, reply.text))
        .then(() => Notifications.dismissNotificationAsync(response.notification.request.identifier))
        .catch((err) => console.error('reply from notification failed:', err));
      return;
    }
    if (!data?.channelId) return;
    handlers.openChannel(data.channelId);
  };
  // A tap (or an iOS Reply) that launched the app from killed. Cleared once
  // handled so a later re-run of this effect does not act on it again.
  const last = Notifications.getLastNotificationResponse();
  if (last) {
    handle(last);
    Notifications.clearLastNotificationResponse();
  }
  const sub = Notifications.addNotificationResponseReceivedListener(handle);
  return () => sub.remove();
}

// Phones get the server's push; nothing to present locally.
export function presentIncoming(_message: Message, _channel: Channel | undefined, _partnerName: string): void {}
