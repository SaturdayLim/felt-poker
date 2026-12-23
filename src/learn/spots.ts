/* A practice decision: one seat, the action so far, and a few answers. The page draws it, and the same data builds the
   written log that the gameplay critique reads (src/report/critique.ts). So a test can hold every lesson answer to the
   grade the critique gives, and the endless practice can take its grades straight from it. Pure functions, no React. */
import type { Card } from '../types';
import type { HandView } from '../report/model';
import { critiqueFor, type Bounty, type CritClose, type CritGrade } from '../report/critique';
import { positionsFor } from '../report/logText';

export const SB = 1, BB = 2;
export type Grade = CritGrade;
export type Street = 'Pre-flop' | 'Flop' | 'Turn' | 'River';
export const STREETS: Street[] = ['Pre-flop', 'Flop', 'Turn', 'River'];
/** What a player at the table has shown so far. The critique needs at least 6 earlier hands for a read. */
export type Read = 'station' | 'folder';

/** `do`: the action as the log writes it, without the seat: "raises to 6", "calls", "folds", "checks", "bets 5". */
export interface HandOption { do: string; g: Grade; why: string }
export interface HandSpot {
  kind: 'hand'; ask: string;
  /** Players dealt in. Default 6: SB, BB, UTG, HJ, CO, BTN. */
  seats?: number;
  pos: string; hole: [Card, Card]; board?: Card[];
  /** The action before this decision, one list per street, in the words of the log: "CO raises to 6". */
  acts: string[][];
  /** Chips at the start of the hand, by seat, when they matter. */
  stacks?: Record<string, number>;
  read?: { pos: string; is: Read };
  bounty?: Bounty;
  options: HandOption[];
}
/** Two hands and a board. The winner comes from the cards. */
export interface ShowdownSpot { kind: 'showdown'; ask: string; board: Card[]; a: [Card, Card]; b: [Card, Card]; why: string }
/** A question about words, seats or numbers. */
export interface ChoiceSpot { kind: 'choice'; ask: string; hole?: [Card, Card]; board?: Card[]; options: { label: string; right?: boolean; why: string }[] }
export type Spot = HandSpot | ShowdownSpot | ChoiceSpot;

export const seatsOf = (s: HandSpot) => positionsFor(s.seats ?? 6);
const split = (a: string): [string, string] => { const i = a.indexOf(' '); return [a.slice(0, i), a.slice(i + 1)]; };
const num = (verb: string) => Number(/(\d+)/.exec(verb)?.[1] ?? 0);

/** The pot, the price and who is still in, just before the decision. */
export function tableOf(s: HandSpot): { pot: number; toCall: number; put: number; live: string[] } {
  const out = new Set<string>();
  let pot = 0, high = 0, put: Record<string, number> = {};
  s.acts.forEach((street, i) => {
    put = {}; high = 0;
    if (i === 0) { put = { SB, BB }; high = BB; pot = SB + BB; }
    for (const a of street) {
      const [who, verb] = split(a);
      if (verb === 'folds') { out.add(who); continue; }
      if (verb === 'checks') continue;
      const to = verb === 'calls' ? high : num(verb);
      pot += to - (put[who] ?? 0);
      put[who] = to;
      high = Math.max(high, to);
    }
  });
  const mine = put[s.pos] ?? 0;
  return { pot, toCall: Math.max(0, high - mine), put: mine, live: seatsOf(s).filter((p) => !out.has(p)) };
}

/** An answer as the button says it: "Raise to 6", "Call 4", "Check". */
export function optionLabel(s: HandSpot, o: { do: string }): string {
  if (o.do === 'calls') return `Call ${tableOf(s).toCall}`;
  if (o.do === 'folds') return 'Fold';
  if (o.do === 'checks') return 'Check';
  return o.do.replace(/^is all-in/, 'All-in').replace(/^raises/, 'Raise').replace(/^bets/, 'Bet');
}

const join = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
/** One street as short sentences. Neighbouring players with the same action share one: "UTG and HJ fold." */
export function streetText(s: HandSpot, acts: string[]): string {
  const base = (v: string) => (v.startsWith('is ') ? `are ${v.slice(3)}` : v.replace(/^(\w+)s\b/, '$1'));
  const groups: { who: string[]; verb: string }[] = [];
  for (const a of acts) {
    const [who, verb] = split(a), last = groups[groups.length - 1];
    if (last && last.verb === verb && !/\d/.test(verb)) last.who.push(who); else groups.push({ who: [who], verb });
  }
  return groups.map(({ who, verb }) => {
    const names = who.map((w) => (w === s.pos ? 'You' : w)).sort((a, b) => Number(b === 'You') - Number(a === 'You'));
    return `${join(names)} ${names.length > 1 || names[0] === 'You' ? base(verb) : verb}.`;
  }).join(' ');
}

/* ------------------------------- the critique's grade ------------------------------- */

const nameOf = (s: HandSpot, pos: string) => (pos === s.pos ? 'You' : `Seat ${pos}`);
/** The written log of a hand from its streets. Every seat appears, because the critique counts the players it reads. */
function viewOf(s: HandSpot, n: number, streets: string[][], board: Card[], bareNames = false): HandView {
  const order = seatsOf(s), seen = new Set<string>();
  return {
    n, pot: 0, button: nameOf(s, 'BTN'), shown: [], result: '',
    streets: streets.map((acts, i) => ({
      street: STREETS[i], cards: i === 0 ? [] : board.slice(0, i + 2), lines: [],
      segs: acts.map((a) => {
        const [who, verb] = split(a), first = !seen.has(who);
        seen.add(who);
        return [{ t: first && !bareNames ? `${who} (${nameOf(s, who)})` : who, c: order.indexOf(who) }, { t: ` ${verb}.` }];
      }),
    })) as HandView['streets'],
    ...(s.stacks ? { stacks: Object.fromEntries(Object.entries(s.stacks).map(([p, v]) => [nameOf(s, p), v])) } : {}),
  };
}

/** Earlier hands that give one seat a clear habit: a station calls every bet, a folder plays few hands and folds to bets. */
function earlier(s: HandSpot): HandView[] {
  if (!s.read) return [];
  const { pos, is } = s.read, order = seatsOf(s), pre = [...order.slice(2), 'SB', 'BB'];
  const rival = pos === 'BB' ? 'BTN' : 'BB';
  return Array.from({ length: 10 }, (_, i) => {
    const plays = is === 'station' || i % 5 < 2;
    const first = pre.map((p) => (p === pos ? (plays ? (p === 'BB' ? 'BB checks' : `${p} calls`) : p === 'BB' ? 'BB checks' : `${p} folds`)
      : p === rival ? (p === 'BB' ? 'BB checks' : `${p} calls`) : `${p} folds`));
    // the BB cannot fold for free, so a BB read comes from calls and folds of raises
    if (pos === 'BB') first.splice(0, first.length, ...pre.map((p) => (p === rival ? `${p} raises to 6` : p === 'BB' ? (plays ? 'BB calls' : 'BB folds') : `${p} folds`)));
    const flop = plays ? (pos === 'BB' ? ['BB checks', `${rival} bets 5`, `BB ${is === 'station' ? 'calls' : 'folds'}`] : [`${rival} bets 3`, `${pos} ${is === 'station' ? 'calls' : 'folds'}`]) : null;
    return viewOf(s, i + 1, flop ? [first, flop] : [first], ['Kc', '7d', '2s']);
  });
}

/** What the gameplay critique says about one answer. Seats that did not act yet fold after it, so all of them count. */
export function critiqueOf(s: HandSpot, did: string): CritClose {
  const streets = s.acts.map((x) => [...x]);
  const acted = new Set(s.acts.flat().map((a) => split(a)[0]));
  const last = streets.length - 1, line = streets[last].length;
  streets[last].push(`${s.pos} ${did}`);
  acted.add(s.pos);
  for (const p of [...seatsOf(s).slice(2), 'SB', 'BB']) if (!acted.has(p)) streets[last].push(`${p} folds`);
  const n = 11;
  const crit = critiqueFor([...earlier(s), viewOf(s, n, streets, s.board ?? [])], 'You', { [n]: { cards: s.hole, lvl: null } }, { sb: SB, bb: BB }, { bounty: s.bounty ?? null });
  return crit.hands.find((h) => h.n === n)?.close?.[last]?.[line] ?? { text: '' };
}

/* ------------------------------- opening hands ------------------------------- */

/** The seats a hand opens from when nobody has entered the pot. Each group adds to the one before it. */
export type OpenFrom = 'early' | 'middle' | 'late' | 'fold';
const V = '23456789TJQKA';
const val = (r: string) => V.indexOf(r) + 2;
/** `hand` is written the usual way: "AA", "AKs" (one suit), "AKo" (two suits). Never wider than the critique (tested). */
export function openFrom(hand: string): OpenFrom {
  const a = val(hand[0]), b = val(hand[1]), hi = Math.max(a, b), lo = Math.min(a, b), suited = hand[2] === 's', gap = hi - lo;
  if (hi === lo) return hi >= 7 ? 'early' : 'middle';
  if (hi === 14 && lo >= 12) return 'early';
  if (suited && lo >= 10) return 'early';
  if (suited && (hi === 14 || (gap === 1 && lo >= 5))) return 'middle';
  if (lo >= 10) return 'middle';
  if (hi === 14 || (suited && (hi === 13 || (hi === 12 && lo >= 8) || (gap <= 2 && lo >= 5))) || (lo >= 9 && gap <= 2)) return 'late';
  return 'fold';
}
/** An early hand at the edge of the range: from UTG a raise is good, and a fold is fine too. */
export const edgeOf = (hand: string): boolean => {
  if (openFrom(hand) !== 'early') return false;
  const a = val(hand[0]), b = val(hand[1]);
  return a === b ? a < 10 : !['AK', 'AQ', 'AJ', 'KQ'].includes(hand.slice(0, 2));
};
export const handClass = ([a, b]: [Card, Card]): string => {
  const [x, y] = [a, b].sort((p, q) => val(q[0]) - val(p[0]));
  return x[0] === y[0] ? x[0] + y[0] : `${x[0]}${y[0]}${x[1] === y[1] ? 's' : 'o'}`;
};
/** Two cards that make a hand class. */
export const cardsOf = (hand: string): [Card, Card] => [`${hand[0]}s`, `${hand[1]}${hand[2] === 's' ? 's' : 'h'}`] as [Card, Card];
