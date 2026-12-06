/* The hand the host has open in the recorder and not saved yet. The recorder keeps it on the phone as a draft
   (one per game), so a reload or a trip to the game page picks it up again. */
import type { Game, HandLog, ID } from '../types';
import { contributions } from './hand';

/** Where the recorder keeps the open hand of a game. */
export const draftKey = (gameId: string) => `felt-draft-${gameId}`;

/** Chips a player has in the pot of the open hand right now, and that hand's number. Null when no hand is open
    (no draft, or a draft of a hand already saved) or the player is not dealt in. */
export function openHandPot(g: Game, pid: ID): { n: number; chips: number } | null {
  let d: { v?: number; st?: { n?: number; log?: HandLog }; button?: ID } | null = null;
  try { d = JSON.parse(localStorage.getItem(draftKey(g.id)) ?? 'null'); } catch { return null; }
  const n = d?.st?.n, log = d?.st?.log;
  if (d?.v !== 1 || n === undefined || !log?.dealt?.includes(pid)) return null;
  if (g.hands.some((h) => h.n >= n)) return null;
  return { n, chips: contributions(g, log, log.button ?? d.button)[pid] ?? 0 };
}
