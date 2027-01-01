import { useEffect } from 'react';
import { useStore } from '../store';

/** Can this phone hold its screen on? (iOS 16.4, Chrome 84 and later.) The switch in Settings shows only where it can. */
export const canKeepAwake = () => typeof navigator !== 'undefined' && 'wakeLock' in navigator;

/** Keeps the screen on while `on` is true and Nightcap is in front. The phone drops the lock itself when the app goes to the
    background, so it is asked for again on the way back. `idleMs`: with no touch for this long, the phone may lock as usual
    again (a recorder left open must not empty the battery), and the next touch turns it back on. */
export function useKeepAwake(on: boolean, idleMs?: number) {
  const allowed = useStore((s) => s.settings.keepAwake !== false);
  useEffect(() => {
    if (!on || !allowed || !canKeepAwake()) return;
    let lock: WakeLockSentinel | null = null, asking = false, dead = false, idle = false, timer = 0;
    const drop = () => { void lock?.release().catch(() => undefined); lock = null; };
    const hold = () => {
      if (dead || idle || asking || (lock && !lock.released) || document.visibilityState !== 'visible') return;
      asking = true;
      // refused (for example in low power mode): the phone locks as usual, and the next touch asks again
      navigator.wakeLock.request('screen').then((l) => { asking = false; lock = l; if (dead || idle) drop(); }, () => { asking = false; });
    };
    const touch = () => {
      idle = false;
      hold();
      if (!idleMs) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { idle = true; drop(); }, idleMs);
    };
    touch();
    document.addEventListener('visibilitychange', touch);
    document.addEventListener('pointerdown', touch, { capture: true, passive: true });
    return () => {
      dead = true;
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', touch);
      document.removeEventListener('pointerdown', touch, { capture: true });
      drop();
    };
  }, [on, allowed, idleMs]);
}
