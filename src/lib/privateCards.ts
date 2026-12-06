import type { Card, ID } from '../types';

/* Private cards entered on the host phone while a hand is recorded (Player cards sheet). The recorder for a new
   hand stays on screen from one hand to the next (Save, next hand), so each entry carries the id of its hand: an
   entry from an earlier hand never counts for the next one. */

export interface PrivDraft {
  /** The hand these cards belong to. */
  hand: string;
  cards: Record<ID, Card[]>;
}

/** The cards entered for this hand. An entry for another hand counts as nothing. */
export function draftFor(d: PrivDraft | null | undefined, hand: string): Record<ID, Card[]> {
  return d && d.hand === hand ? d.cards : {};
}

/** Add or replace one player's cards for this hand. An entry for another hand is dropped first. */
export function draftWith(d: PrivDraft | null | undefined, hand: string, p: ID, cards: Card[]): PrivDraft {
  return { hand, cards: { ...draftFor(d, hand), [p]: cards } };
}

/** The hand's private cards with one player's cards set (or removed when empty). */
export function privateWith(cur: Record<ID, Card[]> | undefined, p: ID | null, cards: Card[]): Record<ID, Card[]> | undefined {
  const out = { ...(cur ?? {}) };
  if (p) { if (cards.length) out[p] = cards; else delete out[p]; }
  return Object.keys(out).length ? out : undefined;
}

/** The phone owner's own cards for this hand: entered in the sheet, else typed under You, else saved with the hand.
    Undefined = nil (no cards). */
export function ownCards(extra: Record<ID, Card[]>, mine: Card[], saved: Record<ID, Card[]> | undefined, me: ID): Card[] | undefined {
  return extra[me] ?? (mine.length === 2 ? mine : saved?.[me]);
}
