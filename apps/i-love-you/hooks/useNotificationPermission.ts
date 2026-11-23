import { useCallback, useEffect, useState } from 'react';
import { getPermission, registerDevice, requestPermission, type PermissionState } from '../lib/notifications';

// Permission state plus the one action that asks the OS. Asking is only ever
// the person's tap (the nudge card or Settings) — never on launch. When
// permission is granted the device is (re)registered for push.
export function useNotificationPermission() {
  const [state, setState] = useState<PermissionState>('undetermined');

  useEffect(() => {
    getPermission().then(setState).catch(() => setState('unsupported'));
  }, []);

  const ask = useCallback(async () => {
    const next = await requestPermission();
    setState(next);
    // Phones: the token (with Android's created channel ids) goes to the
    // server; a no-op on the web.
    if (next === 'granted') await registerDevice();
    return next;
  }, []);

  return { state, ask };
}
