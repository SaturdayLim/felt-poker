import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { NAV_DRAG, neighbour, type NavDrag } from '../lib/tabSwipe';
import { SPRING, calm, navMs, spring } from '../lib/motion';
import { leftSchool } from '../router';

/* The page beside the open tab, while a finger drags across it. The open page follows the finger (tabSwipe.ts), and this layer keeps
   the neighbour one screen width away from it, so the finger pulls the next page in and never an empty screen. It is a picture of the
   page: inert, hidden from screen readers, its header invisible (the band and its title belong to App). A committed change opens the
   real page in the same place (SlidePane carries on from the finger), and the layer goes in that same frame. */

interface Beside { tab: string; from: string; dir: -1 | 1 }

export function TabPeek({ at, screen }: { at: string; screen: (tab: string) => ReactNode }) {
  const [beside, setBeside] = useState<Beside | null>(null);
  const el = useRef<HTMLDivElement>(null);
  // the drag, 0 to 1, as the last event gave it: the layer reads it when it mounts
  const p = useRef(0);
  const live = useRef<Beside | null>(null);
  const going = useRef<Animation | null>(null);

  /** The place for a drag of `q` toward side `dir`: one page width from where the open page is. */
  const x = (dir: -1 | 1, q: number) => dir * ((el.current?.offsetWidth ?? window.innerWidth) - q * window.innerWidth);
  const place = () => { if (el.current && live.current) el.current.style.transform = `translateX(${x(live.current.dir, p.current)}px)`; };

  useEffect(() => {
    const show = (b: Beside | null) => { live.current = b; setBeside(b); };
    const on = (e: Event) => {
      const { p: q, dir, end } = (e as CustomEvent<NavDrag>).detail;
      if (end === 'commit') return;
      if (end === 'back') {
        const b = live.current;
        if (!b || !el.current) { show(null); return; }
        p.current = q;
        const a = going.current = spring(el.current, (t) => ({ transform: `translateX(${x(b.dir, q * (1 - t))}px)` }), SPRING.settle, { fill: 'forwards' });
        if (a) a.onfinish = () => { if (going.current === a) { going.current = null; show(null); } }; else show(null);
        return;
      }
      going.current?.cancel();
      going.current = null;
      p.current = q;
      // `dir` 1 is the tab on the right, which a drag to the left (a negative distance) brings in
      const tab = neighbour(at, -dir);
      // a lesson left with the tab bar opens again in place of the School list: that page is not drawn here
      if (tab === undefined || calm() || navMs() === 0 || (tab === 'learn' && leftSchool())) { if (live.current) show(null); return; }
      if (live.current?.tab !== tab || live.current.from !== at) show({ tab, from: at, dir });
      else place();
    };
    window.addEventListener(NAV_DRAG, on);
    return () => { window.removeEventListener(NAV_DRAG, on); going.current?.cancel(); going.current = null; live.current = null; setBeside(null); };
  }, [at]); // eslint-disable-line react-hooks/exhaustive-deps

  // a page that opened takes the place of the layer in the same frame
  const shown = beside?.from === at ? beside : null;
  useLayoutEffect(place, [shown]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!shown) return null;
  return <div ref={el} className="felt-peek" aria-hidden="true" {...({ inert: '' } as object)}>{screen(shown.tab)}</div>;
}
