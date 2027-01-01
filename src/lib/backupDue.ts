import { useSyncExternalStore } from 'react';
import type { Game } from '../types';

/* The games live on one phone only. This keeps when they were last saved to a file, so Home can say when a backup is due.
   It belongs to the phone: it is not in the store and never in a backup. */
const AT = 'felt-backup-at', LATER = 'felt-backup-later';
/** With a backup on record, a reminder waits for this many games. With none, the first closed game is enough. */
export const DUE_AFTER = 3;

const subs = new Set<() => void>();
const read = (k: string): number => { try { return Number(localStorage.getItem(k)) || 0; } catch { return 0; } };
const write = (k: string, v: number) => { try { if (v) localStorage.setItem(k, String(v)); else localStorage.removeItem(k); } catch { /* private mode */ } subs.forEach((f) => f()); };
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

/** A backup file now holds everything up to `at`. 0: no backup (all data erased). */
export const noteBackup = (at: number) => { write(AT, at); write(LATER, 0); };
/** Later: no reminder until another game closes. */
export const backupLater = (at = Date.now()) => write(LATER, at);
/** When the last backup was made. 0: none on record. */
export const useBackupAt = () => useSyncExternalStore(sub, () => read(AT));
export const useBackupLater = () => useSyncExternalStore(sub, () => read(LATER));

const closedAt = (g: Game) => g.endedAt ?? g.startedAt;
/** Closed games that the last backup does not hold. */
export const gamesSince = (games: Game[], at: number): number => games.filter((g) => g.status === 'closed' && closedAt(g) > at).length;

/** Is a reminder due? Never during a live game, and not again after Later until another game closes. */
export function backupDue(games: Game[], at: number, later: number): boolean {
  if (games.some((g) => g.status === 'live')) return false;
  return gamesSince(games, at) >= (at ? DUE_AFTER : 1) && gamesSince(games, Math.max(at, later)) > 0;
}
