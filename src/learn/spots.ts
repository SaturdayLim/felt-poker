/* A practice decision: one seat, the action so far, and a few answers. The page draws it, and the same data builds the
   written log that the gameplay critique reads (src/report/critique.ts). So a test can hold every lesson answer to the
   grade the critique gives, and the endless practice can take its grades straight from it. Pure functions, no React. */
import type { Card } from '../types';
import type { HandView } from '../report/model';
import { BTN_ONLY, critiqueFor, type Bounty, type CritClose, type CritGrade } from '../report/critique';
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
  /** The chance that the next card completes the hand, from 0 to 1, for the picture beside the price. */
  chance?: number;
  options: HandOption[];
}
/** Two hands and a board. The winner comes from the cards. */
export interface ShowdownSpot { kind: 'showdown'; ask: string; board: Card[]; a: [Card, Card]; b: [Card, Card]; why: string }
/** Two hands before the end: which one wins more often? `share` = the part of the pot that Hand 1 wins on average (0 to 1). */
export interface BetterSpot { kind: 'better'; ask: string; board: Card[]; a: [Card, Card]; b: [Card, Card]; share: number; why: string }
/** One line of a picture: a share from 0 to 1. */
export interface Bar { label: string; v: number; tone?: 'good' | 'bad' }
/** A question about words, seats or numbers. Pictures: `chips` shows the pot and the bet with the question. With the answer
    come `bars`, `seats` (the seats to light), `sum` (piles that add up) and `five` (the five cards of the best hand). */
export interface ChoiceSpot { kind: 'choice'; ask: string; /** What happened before the question, one line per step. */ steps?: string[]; /** The played hand: the page draws the table and lists the action, and `steps` then holds what you know about a player. */ hand?: Pick<HandSpot, 'pos' | 'acts' | 'seats' | 'stacks'>; hole?: [Card, Card]; board?: Card[]; chips?: { pot: number; bet: number; call?: true }; bars?: Bar[]; seats?: string[]; sum?: [string, number][]; five?: Card[]; options: { label: string; right?: boolean; why: string }[] }
export type Spot = HandSpot | ShowdownSpot | BetterSpot | ChoiceSpot;

/** What the table picture needs of a hand. */
export type Scene = Pick<HandSpot, 'pos' | 'seats' | 'acts'>;
export const seatsOf = (s: Pick<HandSpot, 'seats'>) => positionsFor(s.seats ?? 6);
/** The seats in the order they act before the flop, and after it. With two players the BTN has the SB and acts first before the flop. */
export const preOrder = (s: Pick<HandSpot, 'seats'>): string[] => { const q = seatsOf(s); return q.length === 2 ? q : [...q.slice(2), 'SB', 'BB']; };
export const postOrder = (s: Pick<HandSpot, 'seats'>): string[] => { const q = seatsOf(s); return q.length === 2 ? [...q].reverse() : q; };
const blindsOf = (s: Pick<HandSpot, 'seats'>): Record<string, number> => (s.seats === 2 ? { BTN: SB, BB } : { SB, BB });
const split = (a: string): [string, string] => { const i = a.indexOf(' '); return [a.slice(0, i), a.slice(i + 1)]; };
const num = (verb: string) => Number(/(\d+)/.exec(verb)?.[1] ?? 0);

/** The pot, the price and who is still in, just before the decision. */
export function tableOf(s: Scene): { pot: number; toCall: number; put: number; live: string[] } {
  const out = new Set<string>();
  let pot = 0, high = 0, put: Record<string, number> = {};
  s.acts.forEach((street, i) => {
    put = {}; high = 0;
    if (i === 0) { put = blindsOf(s); high = BB; pot = SB + BB; }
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

/** The table in the picture: each seat in order, with what it did on this street. `act` is empty for a seat still to act. */
export function seatsNow(s: Scene): { pos: string; out: boolean; bet: number; act: string }[] {
  const street = s.acts[s.acts.length - 1], pre = s.acts.length === 1;
  const bet: Record<string, number> = pre ? blindsOf(s) : {}, act: Record<string, string> = {};
  let high = pre ? BB : 0;
  for (const a of street) {
    const [who, verb] = split(a);
    act[who] = verb.replace(/^is /, '').split(' ')[0];
    if (verb === 'folds' || verb === 'checks') continue;
    high = verb === 'calls' ? high : num(verb);
    bet[who] = high;
  }
  const live = new Set(tableOf(s).live);
  return seatsOf(s).map((pos) => ({ pos, out: !live.has(pos), bet: bet[pos] ?? 0, act: act[pos] ?? '' }));
}
/** The decision in plain words, one line each: the pot, the price, and how many players still act in this round. */
export function plainSpot(s: HandSpot): string[] {
  const t = tableOf(s);
  let left = new Set(seatsOf(s)), high = s.acts.length === 1 ? BB : 0;
  for (const a of s.acts[s.acts.length - 1]) {
    const [who, verb] = split(a), to = verb === 'calls' ? 0 : num(verb);
    // a bet or a raise gives all the others a new turn
    if (to > high) { high = to; left = new Set(seatsOf(s)); }
    left.delete(who);
  }
  const after = t.live.filter((p) => left.has(p) && p !== s.pos).length;
  return [`You sit in the ${s.pos} seat.`, `There ${t.pot === 1 ? 'is 1 chip' : `are ${t.pot} chips`} in the pot.`, t.toCall ? `It costs you ${t.toCall} to stay in.` : 'It costs you nothing to stay in.',
    after === 0 ? 'You are the last to act in this round.' : after === 1 ? 'One player still acts after you.' : `${after} players still act after you.`];
}
/** The seats that raise this hand when no player has entered. */
export function raiseSeats(hand: string): string[] {
  const from = openFrom(hand), all = ['UTG', 'HJ', 'CO', 'BTN', 'SB'];
  return from === 'fold' ? [] : from === 'button' ? ['BTN'] : all.slice({ early: 0, middle: 1, late: 2 }[from]);
}

/** The share of all starting hands that each seat raises when no player has entered, from the same chart. The BB is never first in. */
export function openShares(): [seat: string, share: number][] {
  const all = [...V].flatMap((a, i) => [...V].slice(0, i + 1).flatMap((b): [string, number][] => (a === b ? [[a + b, 6]] : [[`${a}${b}s`, 4], [`${a}${b}o`, 12]])));
  return ['UTG', 'HJ', 'CO', 'BTN', 'SB'].map((p) => [p, all.reduce((n, [h, ways]) => n + (raiseSeats(h).includes(p) ? ways : 0), 0) / 1326]);
}

/** An answer as the button says it: "Raise to 6", "Call 4", "Check". */
export function optionLabel(s: HandSpot, o: { do: string }): string {
  if (o.do === 'calls') return `Call ${tableOf(s).toCall}`;
  if (o.do === 'folds') return 'Fold';
  if (o.do === 'checks') return 'Check';
  return o.do.replace(/^is all-in/, 'All-in').replace(/^raises/, 'Raise').replace(/^bets/, 'Bet');
}

const join = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
/** One street in groups: neighbours with the same action act together. */
export function actGroups(acts: string[]): { who: string[]; verb: string }[] {
  const groups: { who: string[]; verb: string }[] = [];
  for (const a of acts) {
    const [who, verb] = split(a), last = groups[groups.length - 1];
    if (last && last.verb === verb && !/\d/.test(verb)) last.who.push(who); else groups.push({ who: [who], verb });
  }
  return groups;
}
/** One street, one line per step. Neighbouring players with the same action share one: "UTG and HJ fold." */
export function streetLines(s: Pick<HandSpot, 'pos'>, acts: string[]): string[] {
  const base = (v: string) => (v.startsWith('is ') ? `are ${v.slice(3)}` : v.replace(/^(\w+)s\b/, '$1'));
  return actGroups(acts).map(({ who, verb }) => {
    const names = who.map((w) => (w === s.pos ? 'You' : w)).sort((a, b) => Number(b === 'You') - Number(a === 'You'));
    return `${join(names)} ${names.length > 1 || names[0] === 'You' ? base(verb) : verb}.`;
  });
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
  for (const p of preOrder(s)) if (!acted.has(p)) streets[last].push(`${p} folds`);
  const n = 11;
  const crit = critiqueFor([...earlier(s), viewOf(s, n, streets, s.board ?? [])], 'You', { [n]: { cards: s.hole, lvl: null } }, { sb: SB, bb: BB }, { bounty: s.bounty ?? null });
  return crit.hands.find((h) => h.n === n)?.close?.[last]?.[line] ?? { text: '' };
}

/* ------------------------------- opening hands ------------------------------- */

/** The seats a hand opens from when nobody has entered the pot. Each group adds to the one before it. */
export type OpenFrom = 'early' | 'middle' | 'late' | 'button' | 'fold';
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
  return BTN_ONLY.includes(hand) ? 'button' : 'fold';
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
