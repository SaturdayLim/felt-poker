/* Endless practice: new hands dealt at random, in the same form as a lesson question. The gameplay critique grades the open
   and the price drills, and the cards decide the showdowns. A close or disputed hand is dealt again, so each answer is clear. */
import { DECK, SUIT_NAME, bestHand } from '../lib/cards';
import type { Card } from '../types';
import { critiqueOf, edgeOf, handClass, openFrom, tableOf, type HandSpot, type OpenFrom, type ShowdownSpot, type Spot } from './spots';

export type DrillId = 'open' | 'price' | 'showdown';
export const DRILLS: { id: DrillId; title: string; sub: string }[] = [
  { id: 'open', title: 'Raise or fold', sub: 'Your seat and two cards' },
  { id: 'price', title: 'Call or fold', sub: 'A draw and a price' },
  { id: 'showdown', title: 'Which hand wins', sub: 'Two hands and a board' },
];
type Rnd = () => number;
const pick = <T,>(xs: readonly T[], r: Rnd) => xs[Math.floor(r() * xs.length)];
function deal(n: number, r: Rnd): Card[] {
  const d = [...DECK];
  for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (d.length - i)); [d[i], d[j]] = [d[j], d[i]]; }
  return d.slice(0, n);
}

const PRE = ['UTG', 'HJ', 'CO', 'BTN', 'SB'];
const FROM: Record<Exclude<OpenFrom, 'fold'>, string[]> = { early: PRE, middle: PRE.slice(1), late: PRE.slice(2) };
const WHERE: Record<OpenFrom, string> = {
  early: 'Raise this hand from all seats.',
  middle: 'Raise this hand from the HJ and later. From UTG, fold it.',
  late: 'Raise this hand from the CO, the BTN and the SB. From an earlier seat, fold it.',
  fold: 'Fold this hand from all seats.',
};
function openDrill(r: Rnd): HandSpot | null {
  const hole = deal(2, r) as [Card, Card], pos = pick(PRE, r), from = openFrom(handClass(hole));
  // most deals are clear folds: keep one in three of them
  if (from === 'fold' && r() > 0.33) return null;
  const opens = from !== 'fold' && FROM[from].includes(pos);
  const s: HandSpot = { kind: 'hand', ask: pos === 'UTG' ? 'You are first to act. What do you do?' : 'All players before you fold. What do you do?', pos, hole, acts: [PRE.slice(0, PRE.indexOf(pos)).map((p) => `${p} folds`)], options: [] };
  const up = critiqueOf(s, 'raises to 6').g, down = critiqueOf(s, 'folds').g;
  if (!up || !down || (up === 'green') !== opens || (down === 'green') === opens) return null;
  const why = edgeOf(handClass(hole)) ? 'Raise this hand from all seats. From UTG, a fold is fine too.' : WHERE[from];
  return { ...s, options: [{ do: 'raises to 6', g: up, why }, { do: 'folds', g: down, why }] };
}

const pct = (v: number) => `${Math.round(v * 100)}%`;
/** `want`: the answer to deal for. Most random draws are folds, so the two answers take turns by a coin. */
function priceDrill(r: Rnd, want: boolean): HandSpot | null {
  const turn = r() < 0.4, cards = deal(turn ? 6 : 5, r), hole = cards.slice(0, 2) as [Card, Card], board = cards.slice(2);
  // two cards that a player would call a raise with
  if (openFrom(handClass(hole)) === 'fold') return null;
  // no pair of your own, no pair on the board: the draw is the whole hand
  if (new Set(cards.map((c) => c[0])).size !== cards.length) return null;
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
  const pot = 15, bet = pick(want ? [2, 3, 4, 5, 8] : [5, 8, 10, 15, 20], r);
  const s: HandSpot = { kind: 'hand', ask: `The CO bets ${bet} into a pot of ${pot}. What do you do?`, pos: 'BTN', hole, board,
    acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ...(turn ? [['CO checks', 'BTN checks']] : []), [`CO bets ${bet}`]], options: [] };
  const t = tableOf(s), need = t.toCall / (t.pot + t.toCall), chance = outs / (52 - cards.length);
  if (Math.abs(chance - need) < 0.03 || chance > need !== want) return null;
  const call = critiqueOf(s, 'calls').g, fold = critiqueOf(s, 'folds').g;
  if (!call || !fold || (call === 'green') !== chance > need || (fold === 'green') === chance > need) return null;
  // name the outs: the cards of the flush suit, then the other cards that make a straight
  const suit = (['s', 'h', 'd', 'c'] as const).find((x) => cards.filter((c) => c[1] === x).length === 4);
  const flush = suit ? helps.filter((c) => c[1] === suit).length : 0, line = outs - flush;
  const parts = [flush ? `${flush} ${SUIT_NAME[suit!].toLowerCase()} make a flush` : '', line ? `${line} ${flush ? 'other ' : ''}${line === 1 ? 'card makes' : 'cards make'} a straight` : ''].filter(Boolean).join(' and ');
  const why = `${parts}. ${outs} outs give about ${pct(chance)} on the next card. You pay ${t.toCall} for a pot of ${t.pot + t.toCall} after your call: ${pct(need)}.`;
  return { ...s, options: [{ do: 'calls', g: call, why }, { do: 'folds', g: fold, why }] };
}

const NAME = ['a high card', 'a pair', 'two pair', 'three of a kind', 'a straight', 'a flush', 'a full house', 'four of a kind', 'a straight flush'];
function showdownDrill(r: Rnd): ShowdownSpot | null {
  const c = deal(9, r), board = c.slice(0, 5), a = c.slice(5, 7) as [Card, Card], b = c.slice(7) as [Card, Card];
  const x = bestHand([...board, ...a])!, y = bestHand([...board, ...b])!;
  // two high cards teach little; one side needs two pair or better, or both sides the same kind of hand
  if (Math.max(x.category, y.category) < 2 && !(x.category === 1 && y.category === 1 && r() < 0.2)) return null;
  const why = x.score === y.score ? `Both best hands are the same five values: ${NAME[x.category]}. They split the pot.`
    : x.category === y.category ? `Both hands have ${NAME[x.category]}. Hand ${x.score > y.score ? 1 : 2} has the higher cards in its best five.`
    : `Hand 1 has ${NAME[x.category]}. Hand 2 has ${NAME[y.category]}. ${cap(NAME[Math.max(x.category, y.category)])} wins.`;
  return { kind: 'showdown', ask: 'Which hand wins?', board, a, b, why };
}
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

/** One new question. `r` gives numbers from 0 to 1 (a test passes its own). */
export function drill(id: DrillId, r: Rnd = Math.random): Spot {
  const want = r() < 0.5;
  const make = id === 'open' ? openDrill : id === 'price' ? (x: Rnd) => priceDrill(x, want) : showdownDrill;
  for (;;) { const s = make(r); if (s) return s; }
}
