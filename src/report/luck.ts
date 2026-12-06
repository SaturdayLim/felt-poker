/* Luck rating: how far a player's cards ran above or below the odds, from the cards that were known.
   Method (the tips in src/lib/help.ts say the same in plain words):
   - A hand counts for a player when their cards are known and they reach a showdown (a called all-in always does).
   - At each new card (flop, turn, river) the player's share of the pot is worked out from every known hand still in,
     with the unknown cards random: the river is enumerated, earlier streets use a seeded Monte Carlo run.
   - Luck at that card = (share after the card - share before it) x the pot that player can win at that moment.
     Bets after the card are decisions, not luck, so they do not count. In an all-in the steps add up to
     (share won - share expected) x pot: the all-in adjusted luck.
   - The night total is luck in chips. The rating (0 to 100, 50 = average) places that total against the spread the
     odds alone give: rating = 100 x Phi(total / standard deviation).
   - Draws: a turn or river card that can give the player a straight or a flush (an out). Hits are counted against
     the odds of the outs, in every hand where the player's cards are known and the player sees the card.
   The random runs are seeded from the hand and the cards, so the same report gives the same figures every time. */
import type { Card, Game, Hand, HandLog, ID } from '../types';
import { STREETS, STREET_CARDS, contributions, finalists, inAtEnd, wentToShowdown } from '../lib/hand';

/** Fewer qualifying hands than this: the figures show NA. */
export const LUCK_MIN_HANDS = 5;

/* ------------------------------- cards as numbers ------------------------------- */

const RANK_CHARS = '23456789TJQKA';
const SUIT_CHARS = 'shdc';
/** A card as a number from 0 to 51: rank x 4 + suit (rank 0 = 2, 12 = ace). */
export const cardId = (c: Card): number => RANK_CHARS.indexOf(c[0]) * 4 + SUIT_CHARS.indexOf(c[1]);

const cnt = new Int8Array(13);
const sCnt = new Int8Array(4);
const sMask = new Int32Array(4);

/** The top rank of a straight in a 13-bit rank mask, or -1. The wheel (A-2-3-4-5) is a 5-high straight (3). */
function straightTop(m: number): number {
  for (let hi = 12; hi >= 4; hi--) { const w = 31 << (hi - 4); if ((m & w) === w) return hi; }
  const wheel = (1 << 12) | 15;
  return (m & wheel) === wheel ? 3 : -1;
}
/** The 5 highest ranks of a mask, packed 4 bits each. */
function top5(m: number): number {
  let out = 0, k = 0;
  for (let r = 12; r >= 0 && k < 5; r--) if (m & (1 << r)) { out = (out << 4) | r; k++; }
  return out << (4 * (5 - k));
}

/** Strength of the best 5-card hand in 5 to 7 cards (numbers from `cardId`). Higher is better; equal = a tie.
    The category (0 high card ... 8 straight flush) sits above bit 20, so `score >> 20` gives it. */
export function evalCards(cs: ArrayLike<number>, n = cs.length): number {
  cnt.fill(0); sCnt.fill(0); sMask.fill(0);
  let rm = 0;
  for (let i = 0; i < n; i++) { const r = cs[i] >> 2, s = cs[i] & 3; cnt[r]++; sCnt[s]++; sMask[s] |= 1 << r; rm |= 1 << r; }
  for (let s = 0; s < 4; s++) if (sCnt[s] >= 5) {
    const sf = straightTop(sMask[s]);
    return sf >= 0 ? (8 << 20) | sf : (5 << 20) | top5(sMask[s]);
  }
  let quad = -1, t1 = -1, t2 = -1, p1 = -1, p2 = -1, p3 = -1;
  for (let r = 12; r >= 0; r--) {
    const c = cnt[r];
    if (c === 4) quad = r;
    else if (c === 3) { if (t1 < 0) t1 = r; else if (t2 < 0) t2 = r; }
    else if (c === 2) { if (p1 < 0) p1 = r; else if (p2 < 0) p2 = r; else if (p3 < 0) p3 = r; }
  }
  const kick = (skip: number, k: number) => { // the k highest ranks not in `skip` (a bit mask)
    let out = 0, got = 0;
    for (let r = 12; r >= 0 && got < k; r--) if ((rm & (1 << r)) && !(skip & (1 << r))) { out = (out << 4) | r; got++; }
    return out << (4 * (k - got));
  };
  if (quad >= 0) return (7 << 20) | (quad << 4) | kick(1 << quad, 1);
  if (t1 >= 0 && (t2 >= 0 || p1 >= 0)) return (6 << 20) | (t1 << 4) | Math.max(t2, p1);
  const st = straightTop(rm);
  if (st >= 0) return (4 << 20) | st;
  if (t1 >= 0) return (3 << 20) | (t1 << 8) | kick(1 << t1, 2);
  if (p2 >= 0) return (2 << 20) | (p1 << 8) | (p2 << 4) | kick((1 << p1) | (1 << p2), 1);
  if (p1 >= 0) return (1 << 20) | (p1 << 12) | kick(1 << p1, 3);
  return top5(rm);
}

/* ------------------------------- seeded random ------------------------------- */

/** A small seeded random generator (mulberry32): the same seed gives the same run. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const hashText = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };

/* ------------------------------- equity ------------------------------- */

const scratch = new Int32Array(7);

/** Each known hand's share of the pot (0 to 1; a tie splits) with `board` dealt so far, against the other known hands
    and `unknown` hands of random cards. `dead` = cards out of the deck that no live hand holds (folded hands shown).
    With no unknown hands and at most 2 board cards to come, every board is enumerated (exact). Otherwise `samples`
    random boards. `exact: false` forces random boards (used for the spread of the flop). */
export function equity(holes: number[][], board: number[], opts: { unknown?: number; dead?: number[]; rng: () => number; samples?: number; exact?: boolean }): number[] {
  const unknown = opts.unknown ?? 0;
  const used = new Set<number>([...holes.flat(), ...board, ...(opts.dead ?? [])]);
  const deck: number[] = [];
  for (let c = 0; c < 52; c++) if (!used.has(c)) deck.push(c);
  const need = 5 - board.length;
  const eq = new Array<number>(holes.length).fill(0);
  const nb = board.length;
  for (let i = 0; i < nb; i++) scratch[2 + i] = board[i];
  const scores = new Array<number>(holes.length + unknown).fill(0);
  let runs = 0;
  // scores every hand on one complete board (board in scratch[2..6]) and adds the shares
  const settle = (uk: number[]) => {
    let best = -1, ties = 0;
    for (let j = 0; j < holes.length + unknown; j++) {
      if (j < holes.length) { scratch[0] = holes[j][0]; scratch[1] = holes[j][1]; } else { scratch[0] = uk[(j - holes.length) * 2]; scratch[1] = uk[(j - holes.length) * 2 + 1]; }
      const s = evalCards(scratch, 7);
      scores[j] = s;
      if (s > best) { best = s; ties = 1; } else if (s === best) ties++;
    }
    for (let j = 0; j < holes.length; j++) if (scores[j] === best) eq[j] += 1 / ties;
    runs++;
  };
  if (unknown === 0 && need <= 2 && opts.exact !== false) {
    if (need === 0) settle([]);
    else if (need === 1) for (const a of deck) { scratch[2 + nb] = a; settle([]); }
    else for (let i = 0; i < deck.length; i++) { scratch[2 + nb] = deck[i]; for (let k = i + 1; k < deck.length; k++) { scratch[3 + nb] = deck[k]; settle([]); } }
  } else {
    const n = opts.samples ?? 2000, take = need + unknown * 2, d = deck.slice();
    const uk = new Array<number>(unknown * 2);
    for (let r = 0; r < n; r++) {
      for (let i = 0; i < take; i++) { const k = i + Math.floor(opts.rng() * (d.length - i)); const t = d[i]; d[i] = d[k]; d[k] = t; }
      for (let i = 0; i < need; i++) scratch[2 + nb + i] = d[i];
      for (let i = 0; i < unknown * 2; i++) uk[i] = d[need + i];
      settle(uk);
    }
  }
  return eq.map((x) => (runs ? x / runs : 0));
}

/* ------------------------------- one hand ------------------------------- */

/** One draw: the outs a player had for a straight or a flush, the unseen cards, and whether the next card hit. */
export interface Draw { outs: number; unseen: number; hit: boolean }
export interface SpotStep {
  /** The street that closes before the card: 0 pre-flop (the flop comes), 1 flop (the turn comes), 2 turn (the river comes). */
  street: 0 | 1 | 2;
  /** Players still in when the card comes. */
  field: ID[];
  /** The pot each player in the field can win at that moment. */
  pot: Record<ID, number>;
}
/** One hand, cut down to what the luck maths needs. */
export interface Spot {
  n: number;
  /** Known cards: shown at the table, plus the player's own entry on their own page. */
  known: Record<ID, Card[]>;
  /** One board per run, with its weight (1 run: the board, weight 1). The runs share the first `runFrom` cards. */
  boards: { cards: Card[]; w: number }[];
  steps: SpotStep[];
  /** Players whose luck counts in this hand: known cards and a showdown reached. Draws count for every known player. */
  qualify: ID[];
}
export interface SpotLuck { luck: number; vari: number; draws: Draw[] }

/** Luck in chips, its variance (chips squared) and the draws, for each known player of one hand. */
export function spotLuck(s: Spot): Record<ID, SpotLuck> {
  const out: Record<ID, SpotLuck> = {};
  const ids = Object.keys(s.known);
  // a card twice (a bad entry with the check off) makes every figure wrong: skip the hand
  const all = [...Object.values(s.known).flat(), ...s.boards[0]?.cards ?? []];
  if (new Set(all).size !== all.length || ids.some((p) => s.known[p].length !== 2)) return out;
  for (const p of ids) out[p] = { luck: 0, vari: 0, draws: [] };
  const rng = seeded(hashText(`${s.n}|${ids.sort().map((p) => s.known[p].join('')).join('|')}`));
  const done = new Set<string>();
  for (const st of s.steps) {
    const from = STREET_CARDS[STREETS[st.street]], to = STREET_CARDS[STREETS[st.street + 1]];
    // the runs that differ at this card each count at their weight; runs that share it count once
    const groups = new Map<string, { before: Card[]; after: Card[]; w: number }>();
    for (const b of s.boards) {
      if (b.cards.length < to) continue;
      const before = b.cards.slice(0, from), after = b.cards.slice(0, to), key = `${st.street}|${after.join('')}`;
      const g = groups.get(key);
      if (g) g.w += b.w; else groups.set(key, { before, after, w: b.w });
    }
    for (const [key, g] of groups) {
      if (done.has(key)) continue;
      done.add(key);
      const live = st.field.filter((p) => s.known[p]);
      const dead = ids.filter((p) => !st.field.includes(p)).flatMap((p) => s.known[p].map(cardId));
      const unknown = st.field.length - live.length;
      if (st.field.length < 2 || !live.length) continue;
      const holes = live.map((p) => s.known[p].map(cardId));
      const before = g.before.map(cardId), after = g.after.map(cardId);
      // draws: a turn or river card that can give a straight or a flush
      if (to - from === 1) live.forEach((p, j) => {
        const d = drawOf(holes[j], before, [...dead, ...holes.filter((_, k) => k !== j).flat()], after[after.length - 1]);
        if (d) out[p].draws.push(d);
      });
      if (!live.some((p) => s.qualify.includes(p))) continue;
      const step = stepEquity(holes, before, after, unknown, dead, rng);
      live.forEach((p, j) => {
        if (!s.qualify.includes(p)) return;
        const pot = st.pot[p] ?? 0;
        out[p].luck += (step.after[j] - step.before[j]) * pot * g.w;
        out[p].vari += step.vari[j] * pot * pot * g.w * g.w;
      });
    }
  }
  return out;
}

/** Share before and after the new card(s), and the variance of the share after over every card that could come. */
export function stepEquity(holes: number[][], before: number[], after: number[], unknown: number, dead: number[], rng: () => number) {
  const k = after.length - before.length;
  const used = new Set<number>([...holes.flat(), ...before, ...dead]);
  const deck: number[] = [];
  for (let c = 0; c < 52; c++) if (!used.has(c)) deck.push(c);
  const mean = new Array<number>(holes.length).fill(0), sq = new Array<number>(holes.length).fill(0);
  if (k === 1) {
    // turn or river: every card that can come, each weighted the same
    let actual: number[] = [];
    for (const c of deck) {
      const e = equity(holes, [...before, c], { unknown, dead, rng, samples: 100 });
      e.forEach((x, j) => { mean[j] += x; sq[j] += x * x; });
      if (c === after[after.length - 1]) actual = e;
    }
    const n = deck.length;
    return { before: mean.map((x) => x / n), after: actual, vari: mean.map((x, j) => Math.max(0, sq[j] / n - (x / n) ** 2)) };
  }
  // the flop: random flops for the spread (a full count is 17,000 flops)
  const b = equity(holes, before, { unknown, dead, rng, samples: 2000 });
  const a = equity(holes, after, { unknown, dead, rng, samples: 1000 });
  const M = 32, d = deck.slice();
  for (let r = 0; r < M; r++) {
    for (let i = 0; i < k; i++) { const x = i + Math.floor(rng() * (d.length - i)); const t = d[i]; d[i] = d[x]; d[x] = t; }
    const e = equity(holes, [...before, ...d.slice(0, k)], { unknown, dead, rng, samples: 100, exact: false });
    e.forEach((x, j) => { mean[j] += x; sq[j] += x * x; });
  }
  return { before: b, after: a, vari: mean.map((x, j) => Math.max(0, sq[j] / M - (x / M) ** 2)) };
}

/** A draw to a straight or a flush with one card to come: the outs (cards that give the player a straight or better
    that the board alone does not give), the unseen cards, and whether `next` is one of them. Null without a draw. */
export function drawOf(hole: number[], board: number[], dead: number[], next: number): Draw | null {
  if (board.length < 3) return null;
  const now = evalCards([...hole, ...board]) >> 20;
  if (now >= 4) return null;
  const used = new Set<number>([...hole, ...board, ...dead]);
  let outs = 0, hit = false, unseen = 0;
  for (let c = 0; c < 52; c++) {
    if (used.has(c)) continue;
    unseen++;
    const cat = evalCards([...hole, ...board, c]) >> 20;
    if (cat < 4 || cat === 6 || cat === 7) continue; // a full house or quads is not a straight or flush draw
    const own = board.length + 1 >= 5 ? evalCards([...board, c]) >> 20 : -1;
    if (cat <= own) continue;
    outs++;
    if (c === next) hit = true;
  }
  return outs ? { outs, unseen, hit } : null;
}

/** A hand from the game, cut down to a Spot. `known`: the cards to use (shown at the table, plus an entry when the
    page is that player's own). */
export function handSpot(g: Game, h: Hand, known: Record<ID, Card[]>): Spot {
  const L = h.log as HandLog;
  const runs = Math.max(1, L.runs ?? 1);
  const common = h.board.slice(0, L.runFrom ?? h.board.length);
  const boards = runs > 1 && L.runCards?.length
    ? Array.from({ length: runs }, (_, r) => ({ cards: [...common, ...(L.runCards[r] ?? [])], w: 1 / runs }))
    : [{ cards: h.board, w: 1 }];
  const steps: SpotStep[] = [];
  for (let i = 0; i < 3; i++) {
    const st = STREETS[i];
    const field = inAtEnd(L, st);
    const c = contributions(g, L, L.button, st);
    // the pot a player can win: each player's chips in, up to that player's own
    const pot = Object.fromEntries(field.map((p) => [p, Object.values(c).reduce((a, v) => a + Math.min(v, c[p] ?? 0), 0)]));
    steps.push({ street: i as 0 | 1 | 2, field, pot });
  }
  const sd = wentToShowdown(L) ? finalists(L) : [];
  return { n: h.n, known, boards, steps, qualify: Object.keys(known).filter((p) => sd.includes(p)) };
}

/* ------------------------------- the night ------------------------------- */

export interface Luck {
  /** Hands that count (cards known, showdown reached). */
  hands: number;
  /** Luck in chips over the night: chips won above (or below) the odds. */
  chips: number;
  /** 0 to 100, 50 = average. Null with fewer than LUCK_MIN_HANDS hands. */
  rating: number | null;
  /** Draws: how many, how many hit, and the hits the odds give. */
  draws: { n: number; hit: number; expected: number };
  /** The hand with the most luck and the hand with the least, in chips. */
  best?: { n: number; chips: number };
  worst?: { n: number; chips: number };
}

/** Standard normal cumulative distribution (Abramowitz and Stegun 7.1.26, error under 1.5e-7). */
export function phi(z: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}

/** Adds up one player's hands into the night's figures. */
export function nightLuck(rows: { n: number; r: SpotLuck; counts: boolean }[]): Luck {
  let chips = 0, vari = 0, hands = 0;
  const draws = { n: 0, hit: 0, expected: 0 };
  let best: Luck['best'], worst: Luck['worst'];
  for (const { n, r, counts } of rows) {
    for (const d of r.draws) { draws.n++; if (d.hit) draws.hit++; draws.expected += d.outs / d.unseen; }
    if (!counts) continue;
    hands++; chips += r.luck; vari += r.vari;
    const c = Math.round(r.luck);
    if (!best || c > best.chips) best = { n, chips: c };
    if (!worst || c < worst.chips) worst = { n, chips: c };
  }
  const rating = hands < LUCK_MIN_HANDS ? null : vari > 0 ? Math.round(100 * phi(chips / Math.sqrt(vari))) : 50;
  draws.expected = Math.round(draws.expected * 10) / 10;
  return { hands, chips: Math.round(chips), rating, draws, best, worst };
}
