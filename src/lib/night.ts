/* The evening around the hands: when the night ends, and a break for everyone. */
import type { Game, ID } from '../types';
import { duration, timeLabel } from './format';

const DAY = 864e5;
/** From this much time left, the finish time stands out. */
export const SOON_MS = 15 * 60000;

/** "01:00" from a time field as the next such time after `now`: past midnight is tomorrow. Null for an empty or bad field. */
export function nextAt(hhmm: string, now = Date.now()): number | null {
  const m = /^(\d{1,2}):(\d{2})/.exec(hhmm);
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  const d = new Date(now);
  d.setHours(+m[1], +m[2], 0, 0);
  if (d.getTime() <= now) d.setDate(d.getDate() + 1);
  return d.getTime();
}

/** A time as a time field holds it: "01:00". */
export const clockValue = (t: number) => { const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

/** What a new finish time starts from: the full hour at least two hours from now. */
export const firstFinish = (now = Date.now()) => { const d = new Date(now + DAY / 12); if (d.getMinutes() || d.getSeconds() || d.getMilliseconds()) d.setHours(d.getHours() + 1, 0, 0, 0); return d.getTime(); };

/** "45m left", or "20m over" once the time has passed. Minutes round up, so the last minute reads 1m. */
export function leftLabel(endBy: number, now = Date.now()): string {
  const ms = endBy - now;
  return ms > 0 ? `${duration(Math.ceil(ms / 60000) * 60000)} left` : `${duration(-ms)} over`;
}
export const finishLabel = (endBy: number, now = Date.now()) => `${timeLabel(endBy)}, ${leftLabel(endBy, now)}`;

/** The players a break paused and nobody brought back yet. A player who was away before the break is not one of them, and
    a player turned green by hand (or dealt into a hand) leaves the list. Empty means there is no break. */
export function onBreak(g: Pick<Game, 'breakAt' | 'status' | 'playerIds' | 'statusEvents'>): ID[] {
  if (g.breakAt === undefined || g.status !== 'live') return [];
  return g.playerIds.filter((p) => {
    const last = g.statusEvents.filter((e) => e.playerId === p).pop();
    return last?.status === 'away' && last.at === g.breakAt;
  });
}

/** Pauses everyone who is playing, or brings back the players that the break paused. Changes the game in place. */
export function toggleBreak(g: Game, at = Date.now()): void {
  const paused = onBreak(g);
  if (paused.length) {
    for (const playerId of paused) g.statusEvents.push({ playerId, status: 'playing', at });
    delete g.breakAt;
    return;
  }
  const last = new Map(g.statusEvents.map((e) => [e.playerId, e.status]));
  const playing = g.playerIds.filter((p) => last.get(p) === 'playing');
  if (!playing.length) return;
  for (const playerId of playing) g.statusEvents.push({ playerId, status: 'away', at });
  g.breakAt = at;
}
