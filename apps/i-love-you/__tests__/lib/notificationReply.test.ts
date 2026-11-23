import {
  createResponseDeduper,
  deliverReplyDirect,
  parseReplyResponse,
  replyActionOptions,
  replyMessageId,
  responseKey,
  type DirectReplyDeps,
} from '../../lib/notificationReply';
import type { OutboxEntry } from '../../lib/outbox';
import type { Couple } from '../../lib/types';

// Reply from a notification (FEATURES.md -> Notifications). No automated
// test can tap a real notification, so the parts that decide what happens
// are pinned here: where each platform's Reply runs, how both response shapes
// are read, and why a reply delivered twice is still one message.

const CH = '11111111-1111-1111-1111-111111111111';

// The in-app listener's NotificationResponse.
const listenerResponse = (over: Record<string, unknown> = {}) => ({
  actionIdentifier: 'reply',
  userText: '  on my way  ',
  notification: {
    request: {
      identifier: 'notif-1',
      content: { title: 'Logistics', data: { kind: 'message', channelId: CH, messageId: 'm1' } },
    },
  },
  ...over,
});

// The Android background task's serialized bundle (data as a JSON string
// when the payload carried nested JSON — NotificationSerializer.toBundle).
const taskPayload = {
  actionIdentifier: 'reply',
  userText: 'on my way',
  notification: {
    request: {
      identifier: 'notif-1',
      content: { title: 'Logistics', dataString: JSON.stringify({ kind: 'message', channelId: CH, messageId: 'm1' }) },
    },
  },
};

describe('where Reply runs', () => {
  it('opens the app on iOS (Expo runs no JS for a killed app\'s action); answers in the background on Android', () => {
    expect(replyActionOptions('ios')).toEqual({ opensAppToForeground: true });
    expect(replyActionOptions('android')).toEqual({ opensAppToForeground: false });
  });
});

describe('parseReplyResponse', () => {
  it('reads the listener shape and the background-task shape the same way', () => {
    const expected = { notificationId: 'notif-1', channelId: CH, replyToId: 'm1', text: 'on my way' };
    expect(parseReplyResponse(listenerResponse())).toEqual(expected);
    expect(parseReplyResponse(taskPayload)).toEqual(expected);
  });

  it('ignores taps, empty replies, rings and junk', () => {
    expect(parseReplyResponse(listenerResponse({ actionIdentifier: 'expo.modules.notifications.actions.DEFAULT' }))).toBeNull();
    expect(parseReplyResponse(listenerResponse({ userText: '   ' }))).toBeNull();
    expect(
      parseReplyResponse({
        ...listenerResponse(),
        notification: { request: { identifier: 'r', content: { data: { kind: 'ring' } } } },
      })
    ).toBeNull();
    expect(parseReplyResponse({ notification: { request: { content: { dataString: '{nope' } } } })).toBeNull();
    expect(parseReplyResponse(null)).toBeNull();
    // A received (not answered) notification as the task sees it.
    expect(parseReplyResponse({ notification: null, data: { dataString: '{}' } })).toBeNull();
  });
});

describe('replyMessageId', () => {
  it('is a stable UUID for the same reply and distinct for different ones', () => {
    const id = replyMessageId('notif-1', 'on my way');
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-8[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(replyMessageId('notif-1', 'on my way')).toBe(id);
    expect(replyMessageId('notif-1', 'on my way!')).not.toBe(id);
    expect(replyMessageId('notif-2', 'on my way')).not.toBe(id);
    const many = new Set(Array.from({ length: 2000 }, (_, i) => replyMessageId(`n${i}`, 'ok')));
    expect(many.size).toBe(2000);
  });
});

describe('response de-duplication', () => {
  it('lets each notification action through once per process', () => {
    const first = createResponseDeduper();
    const key = responseKey(listenerResponse())!;
    expect(key).toBe('notif-1:reply');
    expect(first(key)).toBe(true);
    expect(first(key)).toBe(false);
    expect(first(responseKey({ ...listenerResponse(), actionIdentifier: 'default' })!)).toBe(true);
  });
});

describe('deliverReplyDirect (the Android background task)', () => {
  const couple = { couple_id: 'cp1' } as Couple;
  const reply = parseReplyResponse(taskPayload)!;
  const deps = (over: Partial<DirectReplyDeps> = {}) => {
    let stored: OutboxEntry[] = [];
    const d: DirectReplyDeps & { stored: () => OutboxEntry[] } = {
      userId: jest.fn().mockResolvedValue('me'),
      send: jest.fn().mockResolvedValue(undefined),
      notify: jest.fn().mockResolvedValue(undefined),
      loadCouple: jest.fn().mockResolvedValue(couple),
      loadOutbox: jest.fn(async () => stored),
      saveOutbox: jest.fn(async (_u: string, o: OutboxEntry[]) => {
        stored = o;
      }),
      now: () => Date.parse('2026-11-19T08:00:00Z'),
      stored: () => stored,
      ...over,
    };
    return d;
  };

  it('sends with the derived id and notifies the partner', async () => {
    const d = deps();
    await expect(deliverReplyDirect(reply, d)).resolves.toBe('sent');
    const id = replyMessageId('notif-1', 'on my way');
    expect(d.send).toHaveBeenCalledWith({ id, channelId: CH, body: 'on my way', replyToId: 'm1' });
    expect(d.notify).toHaveBeenCalledWith(id);
  });

  it('the same reply reaching the app as well sends the same id (one message)', async () => {
    const d = deps();
    await deliverReplyDirect(reply, d);
    await deliverReplyDirect(parseReplyResponse(listenerResponse())!, d);
    const ids = (d.send as jest.Mock).mock.calls.map((c) => c[0].id);
    expect(new Set(ids).size).toBe(1);
  });

  it('with no signal, queues it once in the account\'s outbox for the app to send on next start', async () => {
    const d = deps({ send: jest.fn().mockRejectedValue(new Error('offline')) });
    await expect(deliverReplyDirect(reply, d)).resolves.toBe('queued');
    await deliverReplyDirect(reply, d);
    expect(d.stored()).toHaveLength(1);
    expect(d.stored()[0]).toMatchObject({
      id: replyMessageId('notif-1', 'on my way'),
      couple_id: 'cp1',
      channel_id: CH,
      sender_id: 'me',
      kind: 'text',
      body: 'on my way',
      reply_to_id: 'm1',
      status: 'sending',
    });
    expect(d.notify).not.toHaveBeenCalled();
  });

  it('does nothing when signed out', async () => {
    const d = deps({ userId: jest.fn().mockResolvedValue(null) });
    await expect(deliverReplyDirect(reply, d)).resolves.toBe('signed-out');
    expect(d.send).not.toHaveBeenCalled();
  });
});
