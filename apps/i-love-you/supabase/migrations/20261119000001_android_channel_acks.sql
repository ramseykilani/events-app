-- Android notification channels a device has acknowledged
-- (docs/i-love-you-design.md §4, FEATURES.md -> Notifications).
--
-- Expo does not display a push aimed at an Android notification channel id
-- the device has not created. A channel the partner just made has no OS
-- channel on this device until the app next syncs, so a push aimed straight
-- at it would be silently lost. Each device therefore reports, with its push
-- token, the notification channel ids it has actually created; the claims
-- return that list and the payload builder (send-push's
-- buildMessagePush/resolveAndroidChannel) targets only an acknowledged id,
-- falling back to the always-present default channel ("Messages"), and
-- failing that to no channel id at all.
--
-- The list belongs to the token: it is replaced when the token changes,
-- cleared with it, and never outlives it on another account.

ALTER TABLE public.users
  ADD COLUMN push_android_channels text[] NOT NULL DEFAULT '{}';

-- Only our own ids, bounded: the list is device-reported input. Anything
-- else is dropped, not refused — a malformed entry must not stop the token
-- from registering.
CREATE FUNCTION public.clean_android_channel_ids(p_ids text[])
RETURNS text[]
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT COALESCE(array_agg(DISTINCT id ORDER BY id), '{}')
  FROM (
    SELECT id FROM unnest(COALESCE(p_ids, '{}')) AS id
    WHERE id ~ '^ily\.[a-z0-9.-]{1,80}$'
    LIMIT 1000
  ) s
$$;

-- set_push_token(p_token, p_android_channels):
--   - NULL token clears the token and its list (sign-out).
--   - A token re-registered by another account is taken off the old one
--     (with its list), so a shared phone never gets the previous person's
--     notifications.
--   - A new token starts from the list given (empty if none).
--   - The same token with a list replaces the list; with NULL keeps it, so a
--     plain re-registration (iOS, or before the channel sync ran) never
--     forgets what the device already acknowledged.
DROP FUNCTION public.set_push_token(text);
CREATE FUNCTION public.set_push_token(p_token text, p_android_channels text[] DEFAULT NULL)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_token text := NULLIF(btrim(p_token), '');
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF v_token IS NULL THEN
    UPDATE public.users SET expo_push_token = NULL, push_android_channels = '{}' WHERE id = auth.uid();
    RETURN;
  END IF;
  UPDATE public.users SET expo_push_token = NULL, push_android_channels = '{}'
    WHERE expo_push_token = v_token AND id <> auth.uid();
  UPDATE public.users u SET
    push_android_channels = CASE
      WHEN p_android_channels IS NOT NULL THEN public.clean_android_channel_ids(p_android_channels)
      WHEN u.expo_push_token IS DISTINCT FROM v_token THEN '{}'
      ELSE u.push_android_channels
    END,
    expo_push_token = v_token
  WHERE u.id = auth.uid();
END;
$$;

CREATE OR REPLACE FUNCTION public.clear_push_token(p_token text)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.users SET expo_push_token = NULL, push_android_channels = '{}' WHERE expo_push_token = p_token
$$;

-- The claims, unchanged in what they decide, now also return the partner
-- device's acknowledged Android channels (a return-type change, hence drop
-- and create).
DROP FUNCTION public.claim_message_push(uuid, uuid);
CREATE FUNCTION public.claim_message_push(p_message_id uuid, p_caller uuid)
RETURNS TABLE (
  message_id uuid,
  message_kind text,
  message_body text,
  urgent boolean,
  channel_id uuid,
  channel_name text,
  sender_name text,
  partner_token text,
  partner_settings jsonb,
  partner_android_channels text[]
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_message public.messages;
  v_partner uuid;
  v_token text;
  v_channels text[];
  v_settings jsonb;
BEGIN
  UPDATE public.messages m SET notified_at = clock_timestamp()
    WHERE m.id = p_message_id AND m.sender_id = p_caller AND m.notified_at IS NULL AND m.deleted_at IS NULL
    RETURNING m.* INTO v_message;
  IF NOT FOUND THEN RETURN; END IF;

  SELECT cm.user_id INTO v_partner FROM public.couple_members cm
    WHERE cm.couple_id = v_message.couple_id AND cm.user_id <> p_caller;
  IF v_partner IS NULL THEN RETURN; END IF;

  SELECT u.expo_push_token, u.push_android_channels INTO v_token, v_channels
    FROM public.users u WHERE u.id = v_partner;
  IF v_token IS NULL THEN RETURN; END IF;

  v_settings := public.effective_settings('personal', COALESCE(
    (SELECT cp.settings FROM public.channel_prefs cp WHERE cp.channel_id = v_message.channel_id AND cp.user_id = v_partner),
    '{}'::jsonb));

  -- "Needs you now" overrides the partner's quiet or off level — it exists
  -- only where both of them left the shared allow_urgent setting on.
  IF v_settings ->> 'notify_level' = 'none' AND NOT v_message.urgent THEN RETURN; END IF;

  RETURN QUERY
  SELECT v_message.id, v_message.kind, v_message.body, v_message.urgent,
         c.id, c.name, COALESCE(u.display_name, 'Your partner'), v_token, v_settings, v_channels
  FROM public.channels c
  LEFT JOIN public.users u ON u.id = p_caller
  WHERE c.id = v_message.channel_id;
END;
$$;

DROP FUNCTION public.claim_ring_push(uuid);
CREATE FUNCTION public.claim_ring_push(p_caller uuid)
RETURNS TABLE (partner_token text, caller_name text, couple_id uuid, partner_android_channels text[])
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_couple uuid;
  v_token text;
  v_channels text[];
BEGIN
  SELECT cm.couple_id INTO v_couple FROM public.couple_members cm WHERE cm.user_id = p_caller;
  IF v_couple IS NULL THEN RETURN; END IF;

  UPDATE public.couples c SET last_ring_at = now()
    WHERE c.id = v_couple AND c.paired_at IS NOT NULL
      AND (c.last_ring_at IS NULL OR c.last_ring_at < now() - interval '1 minute');
  IF NOT FOUND THEN RETURN; END IF;

  SELECT u.expo_push_token, u.push_android_channels INTO v_token, v_channels
    FROM public.couple_members cm JOIN public.users u ON u.id = cm.user_id
    WHERE cm.couple_id = v_couple AND cm.user_id <> p_caller;
  IF v_token IS NULL THEN RETURN; END IF;

  RETURN QUERY SELECT v_token, COALESCE((SELECT u.display_name FROM public.users u WHERE u.id = p_caller), 'Your partner'), v_couple, v_channels;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.clean_android_channel_ids(text[]) FROM PUBLIC, anon, authenticated;

DO $$
DECLARE f text;
BEGIN
  FOREACH f IN ARRAY ARRAY[
    'public.claim_message_push(uuid, uuid)',
    'public.claim_ring_push(uuid)',
    'public.clear_push_token(text)'
  ] LOOP
    EXECUTE format('REVOKE EXECUTE ON FUNCTION %s FROM PUBLIC, anon, authenticated', f);
    EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role', f);
  END LOOP;
  EXECUTE 'REVOKE EXECUTE ON FUNCTION public.set_push_token(text, text[]) FROM PUBLIC, anon';
  EXECUTE 'GRANT EXECUTE ON FUNCTION public.set_push_token(text, text[]) TO authenticated';
END $$;
