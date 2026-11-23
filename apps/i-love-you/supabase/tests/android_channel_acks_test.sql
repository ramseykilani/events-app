-- Android channel acknowledgments (docs/i-love-you-design.md §4): a device
-- reports the notification channel ids it created along with its push token;
-- the claims hand that list to the payload builder, which targets only an
-- acknowledged id (falling back to the default channel) so no push is
-- dropped for want of a channel. The list belongs to the token.

\set ON_ERROR_STOP on

INSERT INTO auth.users (id, phone) VALUES
  ('e5000000-0000-0000-0000-00000000000a', '+15555550340'),
  ('e5000000-0000-0000-0000-00000000000b', '+15555550341'),
  ('e5000000-0000-0000-0000-00000000000c', '+15555550342');

DO $$
DECLARE v_code text; v record;
BEGIN
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000a', false);
  PERFORM public.set_display_name('Ramsey');
  SELECT invite_code INTO v_code FROM public.create_couple();
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000b', false);
  PERFORM public.set_display_name('Natasha');
  SELECT * INTO v FROM public.join_couple(v_code);
END $$;

SELECT set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000a', false);
SELECT set_config('t.everyday', (SELECT id::text FROM public.get_channels() WHERE name = 'Everyday'), false);

-- ===== T1: the token registers with the channels the device created; the
-- list is cleaned (ours only, de-duplicated, bounded), never refused =====
DO $$
DECLARE v text[];
BEGIN
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000b', false);
  PERFORM public.set_push_token('ExponentPushToken[b-phone]', ARRAY[
    'ily.messages', 'ily.urgent', 'ily.ring', 'ily.messages',
    'ily.c.' || current_setting('t.everyday'), 'ily.c.' || current_setting('t.everyday') || '.quiet',
    'expo_default', 'ily.<script>', NULL]);
  SELECT push_android_channels INTO v FROM public.users WHERE id = 'e5000000-0000-0000-0000-00000000000b';
  IF v <> ARRAY['ily.c.' || current_setting('t.everyday'), 'ily.c.' || current_setting('t.everyday') || '.quiet',
                'ily.messages', 'ily.ring', 'ily.urgent'] THEN
    RAISE EXCEPTION 'FAIL T1: stored list wrong: %', v;
  END IF;
  -- Bounded: a flood is cut, not refused.
  PERFORM public.set_push_token('ExponentPushToken[b-phone]',
    (SELECT array_agg('ily.c.' || g) FROM generate_series(1, 5000) g));
  IF (SELECT cardinality(push_android_channels) FROM public.users WHERE id = 'e5000000-0000-0000-0000-00000000000b') > 1000 THEN
    RAISE EXCEPTION 'FAIL T1: list not bounded';
  END IF;
  RAISE NOTICE 'PASS T1: token registers with a cleaned, bounded channel list';
END $$;

-- ===== T2: the message claim carries the partner device's list =====
DO $$
DECLARE v record;
BEGIN
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000b', false);
  PERFORM public.set_push_token('ExponentPushToken[b-phone]', ARRAY['ily.messages', 'ily.urgent', 'ily.ring']);
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000a', false);
  PERFORM public.send_message('e5000000-0000-0000-0000-0000000000a1', current_setting('t.everyday')::uuid, 'hi');
  SELECT * INTO v FROM public.claim_message_push('e5000000-0000-0000-0000-0000000000a1', 'e5000000-0000-0000-0000-00000000000a');
  IF v.partner_token <> 'ExponentPushToken[b-phone]'
     OR v.partner_android_channels <> ARRAY['ily.messages', 'ily.ring', 'ily.urgent'] THEN
    RAISE EXCEPTION 'FAIL T2: claim row wrong: %', row_to_json(v);
  END IF;
  RAISE NOTICE 'PASS T2: message claims carry the acknowledged channels';
END $$;

-- ===== T3: a channel the partner just created is not in the list until the
-- device reports it — the claim still goes out (the builder falls back to the
-- default channel); the report then adds it =====
DO $$
DECLARE v record; v_new uuid := 'e5000000-0000-0000-0000-0000000000c1';
BEGIN
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000a', false);
  PERFORM public.create_channel(v_new, 'Weekend', 'sunny-outline', 'blank');
  PERFORM public.send_message('e5000000-0000-0000-0000-0000000000a2', v_new, 'brunch?');
  SELECT * INTO v FROM public.claim_message_push('e5000000-0000-0000-0000-0000000000a2', 'e5000000-0000-0000-0000-00000000000a');
  IF NOT FOUND OR v.channel_name <> 'Weekend' THEN RAISE EXCEPTION 'FAIL T3: new channel did not claim'; END IF;
  IF ('ily.c.' || v_new) = ANY (v.partner_android_channels) THEN
    RAISE EXCEPTION 'FAIL T3: unreported channel listed';
  END IF;
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000b', false);
  PERFORM public.set_push_token('ExponentPushToken[b-phone]',
    ARRAY['ily.messages', 'ily.urgent', 'ily.ring', 'ily.c.' || v_new, 'ily.c.' || v_new || '.quiet']);
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000a', false);
  PERFORM public.send_message('e5000000-0000-0000-0000-0000000000a3', v_new, 'or lunch');
  SELECT * INTO v FROM public.claim_message_push('e5000000-0000-0000-0000-0000000000a3', 'e5000000-0000-0000-0000-00000000000a');
  IF NOT (('ily.c.' || v_new) = ANY (v.partner_android_channels)) THEN
    RAISE EXCEPTION 'FAIL T3: reported channel missing: %', v.partner_android_channels;
  END IF;
  RAISE NOTICE 'PASS T3: an unacknowledged channel still claims; the report acknowledges it';
END $$;

-- ===== T4: the list belongs to the token =====
DO $$
DECLARE v text[];
BEGIN
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000b', false);
  -- Same token, no list (a plain re-registration): the list is kept.
  PERFORM public.set_push_token('ExponentPushToken[b-phone]');
  SELECT push_android_channels INTO v FROM public.users WHERE id = 'e5000000-0000-0000-0000-00000000000b';
  IF cardinality(v) <> 5 THEN RAISE EXCEPTION 'FAIL T4: re-registration forgot the list: %', v; END IF;
  -- A new token (new phone, reinstall) starts empty: the old device's
  -- channels say nothing about this one.
  PERFORM public.set_push_token('ExponentPushToken[b-new-phone]');
  SELECT push_android_channels INTO v FROM public.users WHERE id = 'e5000000-0000-0000-0000-00000000000b';
  IF v <> '{}' THEN RAISE EXCEPTION 'FAIL T4: new token inherited the list: %', v; END IF;
  PERFORM public.set_push_token('ExponentPushToken[b-new-phone]', ARRAY['ily.messages']);
  -- The token moves to another account: it leaves with its list.
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000c', false);
  PERFORM public.set_push_token('ExponentPushToken[b-new-phone]', ARRAY['ily.messages', 'ily.urgent']);
  IF (SELECT expo_push_token IS NOT NULL OR push_android_channels <> '{}' FROM public.users
      WHERE id = 'e5000000-0000-0000-0000-00000000000b') THEN
    RAISE EXCEPTION 'FAIL T4: previous account kept the token or its list';
  END IF;
  -- DeviceNotRegistered clears both.
  PERFORM public.clear_push_token('ExponentPushToken[b-new-phone]');
  IF (SELECT expo_push_token IS NOT NULL OR push_android_channels <> '{}' FROM public.users
      WHERE id = 'e5000000-0000-0000-0000-00000000000c') THEN
    RAISE EXCEPTION 'FAIL T4: clear_push_token left the list';
  END IF;
  -- Sign-out (NULL) clears both.
  PERFORM public.set_push_token('ExponentPushToken[c]', ARRAY['ily.messages']);
  PERFORM public.set_push_token(NULL);
  IF (SELECT expo_push_token IS NOT NULL OR push_android_channels <> '{}' FROM public.users
      WHERE id = 'e5000000-0000-0000-0000-00000000000c') THEN
    RAISE EXCEPTION 'FAIL T4: sign-out left the list';
  END IF;
  RAISE NOTICE 'PASS T4: the list is kept, replaced and cleared with its token';
END $$;

-- ===== T5: the ring claim carries the list too =====
DO $$
DECLARE v record;
BEGIN
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000b', false);
  PERFORM public.set_push_token('ExponentPushToken[b-phone]', ARRAY['ily.messages', 'ily.ring']);
  SELECT * INTO v FROM public.claim_ring_push('e5000000-0000-0000-0000-00000000000a');
  IF v.partner_token <> 'ExponentPushToken[b-phone]' OR v.partner_android_channels <> ARRAY['ily.messages', 'ily.ring'] THEN
    RAISE EXCEPTION 'FAIL T5: ring claim wrong: %', row_to_json(v);
  END IF;
  RAISE NOTICE 'PASS T5: ring claims carry the acknowledged channels';
END $$;

-- ===== T6: authenticated may register its own token; the helper and the
-- claims stay closed =====
BEGIN;
SET LOCAL ROLE authenticated;
DO $$
DECLARE v_failed boolean := false;
BEGIN
  PERFORM set_config('request.jwt.claim.sub', 'e5000000-0000-0000-0000-00000000000b', false);
  PERFORM public.set_push_token('ExponentPushToken[b-phone]', ARRAY['ily.messages']);
  BEGIN
    PERFORM public.clean_android_channel_ids(ARRAY['ily.messages']);
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'FAIL T6: helper callable by authenticated'; END IF;
  v_failed := false;
  BEGIN
    PERFORM public.claim_message_push('e5000000-0000-0000-0000-0000000000a1', 'e5000000-0000-0000-0000-00000000000a');
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'FAIL T6: authenticated can claim messages'; END IF;
END $$;
COMMIT;
DO $$ BEGIN RAISE NOTICE 'PASS T6: set_push_token is the only door'; END $$;

DO $$ BEGIN RAISE NOTICE 'ALL ANDROID CHANNEL ACK TESTS PASSED'; END $$;
