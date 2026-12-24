/* The lesson that School suggests to the phone owner: the first thing to work on, read from all closed games, as Players >
   Stats shows it with the All period. Grading a night takes a moment, so it runs one game at a time, after the page is in. */
import { useEffect, useState } from 'react';
import { useStore } from '../store';
import { filterGames } from '../lib/stats';
import { gameDecisions, playerReads, ungraded } from '../report/readsApp';
import type { Read } from '../report/reads';
import type { Game, Settings } from '../types';

let kept: { games: Game[]; settings: Settings; focus: Read | null } | null = null;

export function useFocusRead(): Read | null {
  const games = useStore((s) => s.games), settings = useStore((s) => s.settings);
  const fresh = kept?.games === games && kept.settings === settings;
  const [, tick] = useState(0);
  useEffect(() => {
    const me = settings.me;
    if (fresh || !me) return;
    const list = filterGames(games, 'all', 'all');
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      const left = ungraded(list, me, settings);
      if (left.length) { gameDecisions([left[0]], me, settings); t = setTimeout(step, 16); return; }
      kept = { games, settings, focus: playerReads(list, me, settings).top.focus };
      tick((x) => x + 1);
    };
    // after the page or the tab has slid in
    t = setTimeout(step, 700);
    return () => clearTimeout(t);
  }, [fresh, games, settings]);
  // while a change is read again, the last answer for the same player stays, so the row does not blink
  return settings.me && kept && kept.settings.me === settings.me ? kept.focus : null;
}
