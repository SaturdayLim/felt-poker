/* What the endless practice shares: dealing, number answers, and the names of hands. No React. */
import { DECK, SUITS, SUIT_NAME, bestHand } from '../lib/cards';
import type { Card } from '../types';
import { handClass, openFrom, type ChoiceSpot } from './spots';

export type Rnd = () => number;
export const pick = <T,>(xs: readonly T[], r: Rnd) => xs[Math.floor(r() * xs.length)];
export function deal(n: number, r: Rnd): Card[] {
  const d = [...DECK];
  for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (d.length - i)); [d[i], d[j]] = [d[j], d[i]]; }
  return d.slice(0, n);
}

/** The seats in the order of the first round, without the BB. */
export const PRE = ['UTG', 'HJ', 'CO', 'BTN', 'SB'];
export const pct = (v: number) => `${Math.round(v * 100)}%`;
const NAMES: Record<number, string> = { 14: 'ace', 13: 'king', 12: 'queen', 11: 'jack' };
export const one = (v: number) => NAMES[v] ?? String(v), many = (v: number) => `${one(v)}s`, a1 = (v: number) => `${v === 14 || v === 8 ? 'an' : 'a'} ${one(v)}`;
/** The five values that decide a score, most important first (a pair of kings with A-9-7: 13, 14, 9, 7). */
export const keys = (score: number) => Array.from({ length: 5 }, (_, i) => Math.floor(score / 16 ** (4 - i)) % 16);
/** A made hand in words: "a pair of kings", "two pair, kings and 7s". */
export function madeText(h: { score: number; category: number }): string {
  const k = keys(h.score), c = h.category;
  return c === 0 ? `only a high card, ${a1(k[0])}` : c === 1 ? `a pair of ${many(k[0])}` : c === 2 ? `two pair, ${many(k[0])} and ${many(k[1])}` : c === 3 ? `three ${many(k[0])}`
    : c === 4 ? `a straight up to the ${one(k[0])}` : c === 5 ? `a flush, ${one(k[0])} high` : c === 6 ? `a full house, ${many(k[0])} with ${many(k[1])}` : c === 7 ? `four ${many(k[0])}` : `a straight flush up to the ${one(k[0])}`;
}
export const KIND = ['A high card', 'A pair', 'Two pair', 'Three of a kind', 'A straight', 'A flush', 'A full house', 'Four of a kind', 'A straight flush'];

/** Number answers, lowest first, so the place of an answer says nothing. Null when two of them look the same. */
export function numbers(right: number, wrong: [number, string][], why: string, show: (v: number) => string): ChoiceSpot['options'] | null {
  const all = [{ v: right, right: true, why }, ...wrong.map(([v, w]) => ({ v, right: false, why: w }))].sort((a, b) => a.v - b.v);
  const labels = all.map((x) => show(x.v));
  if (new Set(labels).size !== labels.length) return null;
  return all.map((x, i) => ({ label: labels[i], ...(x.right ? { right: true } : {}), why: x.why }));
}

/** A hand with a draw and no pair on the flop or the turn: the draw is the whole hand. `sure` stops early when the suits cannot fit. */
export function dealDraw(r: Rnd, sure: (suited: boolean) => boolean = () => true): { hole: [Card, Card]; board: Card[]; cards: Card[]; helps: Card[]; outs: number; flush: number; suit?: 's' | 'h' | 'd' | 'c'; parts: string } | null {
  const turn = r() < 0.4, cards = deal(turn ? 6 : 5, r), hole = cards.slice(0, 2) as [Card, Card], board = cards.slice(2);
  // two cards that a player would call a raise with
  if (openFrom(handClass(hole)) === 'fold') return null;
  // no pair of your own, no pair on the board: the draw is the whole hand
  if (new Set(cards.map((c) => c[0])).size !== cards.length) return null;
  const suit = (['s', 'h', 'd', 'c'] as const).find((x) => cards.filter((c) => c[1] === x).length === 4);
  if (!sure(!!suit)) return null;
  const seen = new Set(cards), helps = DECK.filter((c) => {
    if (seen.has(c)) return false;
    const now = bestHand([...cards, c])!.category;
    // the board alone must not make the hand
    return now >= 4 && (board.length < 4 || now > bestHand([...board, c])!.category);
  });
  const outs = helps.length;
  if ((bestHand(cards)?.category ?? 0) >= 4 || outs < 4) return null;
  // a draw with one suit three times on the board, or a board that leaves a straight with one card, can hit and still lose: skip
  if (['s', 'h', 'd', 'c'].some((x) => board.filter((c) => c[1] === x).length >= 3)) return null;
  // name the outs: the cards of the flush suit, then the other cards that make a straight
  const flush = suit ? helps.filter((c) => c[1] === suit).length : 0, line = outs - flush;
  const parts = [flush ? `${flush} ${SUIT_NAME[suit!].toLowerCase()} make a flush` : '', line ? `${line} ${flush ? 'other ' : ''}${line === 1 ? 'card makes' : 'cards make'} a straight` : ''].filter(Boolean).join(' and ');
  return { hole, board, cards, helps, outs, flush, suit, parts };
}

/** The names of a hand after the flop, weakest first, with what each one means. */
export const HAND_NAMES: [string, string][] = [
  ['Nothing yet', 'You have no pair, and you need more than one card for a straight or a flush.'],
  ['A straight draw', 'You need one more card to have five in a row.'],
  ['A flush draw', 'You have four cards of one suit and need one more for a flush.'],
  ['A pair below the top card', 'You have a pair, but there is a higher card on the board.'],
  ['Top pair', 'One of your cards pairs the highest card on the board.'],
  ['An overpair', 'Your own two cards are a pair that is higher than all the cards on the board.'],
  ['Two pair', 'Each of your two cards pairs a card on the board.'],
  ['Trips', 'There is a pair on the board, and you hold the third one.'],
  ['A set', 'You hold a pair, and the third one is on the board.'],
  ['A straight', 'You have five cards in a row.'],
  ['A flush', 'You have five cards of one suit.'],
  ['A full house', 'You have three of a kind and a pair as well.'],
];
/** The place in HAND_NAMES, or -1 for a hand with two fair names (a pair with a draw, two pair from the board). */
export function nameAt(hole: Card[], board: Card[]): number {
  const all = [...hole, ...board], h = bestHand(all)!, val = (c: Card) => '23456789TJQKA'.indexOf(c[0]);
  const on = board.map(val), [x, y] = hole.map(val), top = Math.max(...on), pocket = x === y, paired = new Set(on).size < on.length;
  if (h.category >= 7) return -1;
  if (h.category >= 4) {
    // the board must need your cards
    if (board.length === 5 && bestHand(board)!.score === h.score) return -1;
    return h.category + 5;
  }
  const seen = new Set(all), next = board.length === 5 ? [] : DECK.filter((c) => !seen.has(c) && bestHand([...all, c])!.category >= 4 && bestHand([...all, c])!.category <= 5);
  const suited = SUITS.some((s) => all.filter((c) => c[1] === s).length === 4);
  if (h.category === 0) {
    if (!next.length) return 0;
    const line = next.some((c) => bestHand([...all, c])!.category === 4);
    // the draw must be yours, and only one kind
    if (board.length === 4 && (SUITS.some((s) => board.filter((c) => c[1] === s).length === 4) || next.some((c) => bestHand([...board, c])!.category >= 4))) return -1;
    return suited && line ? -1 : suited ? 2 : 1;
  }
  if (next.length) return -1;
  if (h.category === 3) return pocket && on.includes(x) ? 8 : !pocket && paired && (on.filter((v) => v === x).length === 2 || on.filter((v) => v === y).length === 2) ? 7 : -1;
  if (h.category === 2) return !pocket && !paired && on.includes(x) && on.includes(y) ? 6 : -1;
  if (paired) return -1;
  return pocket ? (x > top ? 5 : 3) : Math.max(on.includes(x) ? x : -1, on.includes(y) ? y : -1) === top ? 4 : 3;
}
