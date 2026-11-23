import type { Couple } from './types';
import type { OutboxEntry } from './outbox';

// Reply from a notification (FEATURES.md -> Notifications). Pure pieces, so
// Jest pins them; lib/notifications.native.ts and lib/notificationTask.native.ts
// wire them to expo-notifications.
//
// Where the reply runs, per what current expo-notifications supports:
//   - Android: the Reply action does not open the app. A response while the
//     app is backgrounded or killed runs the background notification task
//     (Notifications.registerTaskAsync — "only on Android, the task also
//     runs in response to a notification action tap when the app is
//     backgrounded or terminated"), which sends straight to the server. The
//     same response is also handed to the in-app listener when the app is
//     (or later becomes) alive.
//   - iOS: Expo runs no JavaScript for an action response while the app is
//     not running, so a background-only Reply would silently do nothing from
//     a killed app. The iOS Reply action therefore opens the app
//     (opensAppToForeground), and the response is handled on launch.
// Either way the same reply can be delivered twice (task and listener, or
// listener and launch response), so its message id is derived from the
// notification and the text: send_message is insert-or-return on the id, and
// the second delivery is a no-op instead of a duplicate message.

export type ReplyRequest = {
  notificationId: string;
  channelId: string;
  replyToId: string | null;
  text: string;
};

export const REPLY_ACTION = 'reply';

export function replyActionOptions(platform: string): { opensAppToForeground: boolean } {
  return { opensAppToForeground: platform === 'ios' };
}

// 128 bits from four independently seeded FNV-1a passes over the UTF-16
// code units, shaped as an RFC 9562 version-8 ("custom") UUID. Not
// cryptographic — it only has to be stable for the same reply and distinct
// for different ones.
export function replyMessageId(notificationId: string, text: string): string {
  const input = `ily-reply\u0000${notificationId}\u0000${text}`;
  const seeds = [0x811c9dc5, 0x01000193, 0x9e3779b9, 0x85ebca6b];
  const words = seeds.map((seed) => {
    let h = seed >>> 0;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
      h ^= h >>> 15;
    }
    return h >>> 0;
  });
  const hex = words.map((w) => w.toString(16).padStart(8, '0')).join('').split('');
  hex[12] = '8';
  hex[16] = ((parseInt(hex[16], 16) & 0x3) | 0x8).toString(16);
  const s = hex.join('');
  return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20, 32)}`;
}

type Loose = Record<string, unknown> | null | undefined;

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : null;
}

// The message data of a response, from either shape it arrives in: the
// listener's NotificationResponse (content.data is an object) or the Android
// background task's serialized bundle (content.data, or content.dataString
// when the payload had nested JSON).
function responseData(content: Loose): Record<string, unknown> | null {
  const data = asRecord(content?.data);
  if (data && Object.keys(data).length > 0) return data;
  if (typeof content?.dataString === 'string') {
    try {
      return asRecord(JSON.parse(content.dataString));
    } catch {
      return null;
    }
  }
  return data;
}

// A Reply action with text on a message notification, or null for anything
// else (a tap, a ring, an empty reply).
export function parseReplyResponse(response: unknown): ReplyRequest | null {
  const r = asRecord(response);
  if (!r || r.actionIdentifier !== REPLY_ACTION) return null;
  const text = typeof r.userText === 'string' ? r.userText.trim() : '';
  if (!text) return null;
  const request = asRecord(asRecord(r.notification)?.request);
  const content = asRecord(request?.content);
  const data = responseData(content);
  if (!data || data.kind !== 'message' || typeof data.channelId !== 'string') return null;
  const notificationId = typeof request?.identifier === 'string' && request.identifier ? request.identifier : null;
  // Without an identifier there is nothing stable to dedupe on; the message
  // id it replies to is the next best anchor.
  const anchor = notificationId ?? (typeof data.messageId === 'string' ? `m:${data.messageId}` : null);
  if (!anchor) return null;
  return {
    notificationId: anchor,
    channelId: data.channelId,
    replyToId: typeof data.messageId === 'string' ? data.messageId : null,
    text,
  };
}

// In-process guard: the same response object can reach the handler more
// than once (getLastNotificationResponse on every effect re-run, plus the
// listener). The id derivation makes repeats harmless on the server; this
// keeps them from even reaching the outbox.
export function createResponseDeduper(limit = 50) {
  const seen: string[] = [];
  return (key: string): boolean => {
    if (seen.includes(key)) return false;
    seen.push(key);
    if (seen.length > limit) seen.shift();
    return true;
  };
}

export function responseKey(response: unknown): string | null {
  const r = asRecord(response);
  const id = asRecord(asRecord(r?.notification)?.request)?.identifier;
  return typeof id === 'string' && id ? `${id}:${String(r?.actionIdentifier ?? '')}` : null;
}

// ----- sending without the app's engine (the Android background task) -----

export type DirectReplyDeps = {
  userId: () => Promise<string | null>;
  send: (input: { id: string; channelId: string; body: string; replyToId: string | null }) => Promise<void>;
  notify: (messageId: string) => Promise<void>;
  loadCouple: (userId: string) => Promise<Couple | null>;
  loadOutbox: (userId: string) => Promise<OutboxEntry[]>;
  saveOutbox: (userId: string, outbox: OutboxEntry[]) => Promise<void>;
  now: () => number;
};

export type DirectReplyResult = 'sent' | 'queued' | 'signed-out';

// Send the reply now; if that fails (no signal in a lift), leave it in the
// signed-in account's persisted outbox so the app sends it — same id, so
// still exactly once — the next time it starts.
export async function deliverReplyDirect(reply: ReplyRequest, deps: DirectReplyDeps): Promise<DirectReplyResult> {
  const userId = await deps.userId();
  if (!userId) return 'signed-out';
  const id = replyMessageId(reply.notificationId, reply.text);
  try {
    await deps.send({ id, channelId: reply.channelId, body: reply.text, replyToId: reply.replyToId });
  } catch (err) {
    const couple = await deps.loadCouple(userId);
    if (!couple) throw err;
    const outbox = await deps.loadOutbox(userId);
    if (!outbox.some((e) => e.id === id)) {
      const entry: OutboxEntry = {
        id,
        couple_id: couple.couple_id,
        channel_id: reply.channelId,
        sender_id: userId,
        kind: 'text',
        body: reply.text,
        reply_to_id: reply.replyToId,
        urgent: false,
        created_at: new Date(deps.now()).toISOString(),
        attempts: 1,
        status: 'sending',
      };
      await deps.saveOutbox(userId, [...outbox, entry]);
    }
    return 'queued';
  }
  await deps.notify(id).catch(() => {});
  return 'sent';
}
