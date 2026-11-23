import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import { supabase } from '@family/infra';
import { api } from './api';
import { createCache } from './cache';
import { deliverReplyDirect, parseReplyResponse } from './notificationReply';

// Reply from a notification while the app is backgrounded or killed —
// Android only. expo-notifications runs this task for an action response
// when the app is not in the foreground ("only on Android, the task also
// runs in response to a notification action tap when the app is backgrounded
// or terminated"); iOS never runs JavaScript for one, which is why its Reply
// opens the app instead (lib/notificationReply.ts).
//
// Defined at module scope and imported by index.js before expo-router, as
// the docs require ("define and register the task in the module scope of a
// JS module which is required early by your app"): the task may run with no
// UI at all, in a JS context that loaded only the bundle.
export const REPLY_TASK = 'ily.notification-reply';

if (Platform.OS === 'android') {
  TaskManager.defineTask<Notifications.NotificationTaskPayload>(REPLY_TASK, async ({ data, error }) => {
    if (error) {
      console.error('notification task error:', error);
      return;
    }
    const reply = parseReplyResponse(data);
    if (!reply) return; // a tap or a received notification — nothing to do here
    try {
      const result = await deliverReplyDirect(reply, {
        userId: async () => (await supabase.auth.getSession()).data.session?.user.id ?? null,
        send: async ({ id, channelId, body, replyToId }) => {
          await api.sendMessage({ id, channelId, body, kind: 'text', attachment: null, replyToId, urgent: false });
        },
        // Awaited here (the app's notifyMessage is fire-and-forget): the task
        // may be suspended as soon as it returns.
        notify: async (messageId) => {
          await supabase.functions.invoke('send-push', { body: { kind: 'message', messageId } });
        },
        loadCouple: async (userId) => (await createCache(userId).load()).couple,
        loadOutbox: async (userId) => (await createCache(userId).load()).outbox,
        saveOutbox: (userId, outbox) => createCache(userId).saveOutboxNow(outbox),
        now: () => Date.now(),
      });
      const id = (data as { notification?: { request?: { identifier?: string } } }).notification?.request?.identifier;
      // Sent or safely queued: the notification's job is done.
      if (id && result !== 'signed-out') await Notifications.dismissNotificationAsync(id).catch(() => {});
    } catch (err) {
      console.error('background reply failed:', err);
    }
  });
  Notifications.registerTaskAsync(REPLY_TASK).catch((err) => console.error('notification task registration failed:', err));
}
