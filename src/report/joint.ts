/* Joint report analysis: every hand replayed with every hole card the players entered (all players agreed, so
   nothing is locked). Built only for a joint report (buildModel option `joint`), so other reports stay the same.
   Terms (the tips in src/lib/help.ts say the same in plain words):
   - Known seat: the pair that counts for the player (an entry, else the cards shown at the table). A red entry,
     half a pair or no entry is unknown. A blue clash (two entries share a card) keeps its own view, but the truth
     treats both seats as unknown, because one card is wrong.
   - State: one point in a hand, the street plus the seats still in. A fold starts a new state.
   - True odds: a seat's share of the pot against every known hand still in; unknown seats are random cards.
   - Seen odds: a seat's share from its own cards and the board only, every opponent random: what it could know.
   - Ahead: the actor has the best true odds of the seats still in. Set only when every seat still in is known.
   - Call value: true odds x (pot + the call) - the call, for a call or fold facing a bet. Later bets do not count.
   Random runs are seeded from the hand and the cards, so the same report gives the same figures every time. */
import type { Card, Game, Hand, HandLog, ID, Settings, StreetName } from '../types';
import { STREETS, STREET_CARDS, blinds, bountyTotal, contributions, defaultAct, is27, replayStreet, rowOrder, vpip, type Cell } from '../lib/hand';
import { clashLevel, countedPairs, privateOf, shownPair } from '../lib/clash';
import { exactStacks } from '../lib/stacks';
import { gameRules } from '../lib/rules';
import { cardId, equity, hashText, seeded } from './luck';
import { lineText, positionMap, streetLines, type ActKind, type LogAct } from './logText';

/* ------------------------------- the actions of one street ------------------------------- */

/** Every recorded action of one street in time order, with the replay box behind it. Blind posts are left out.
    `implied`: an empty box that took its default. Shared by the action log (model.ts handView) and the joint view. */
export function streetActs(g: Game, L: HandLog, st: StreetName, stacks: Record<ID, number>, pos: Record<ID, string>, name: (id: ID) => string): { act: LogAct; cell: Cell; implied: boolean }[] {
  const s = L.streets[st];
  if (!s?.acts) return [];
  const rp = replayStreet(g, L, st, stacks);
  const out: { act: LogAct; cell: Cell; implied: boolean }[] = [];
  for (let r = 0; r < rp.cols; r++) {
    for (const p of rp.order) {
      const c = rp.cells[p]?.[r];
      if (!c || c.post || !c.needed) continue;
      const a = c.act ?? (c.implied ? (s.partial ? { k: 'call' as const } : defaultAct(c.toCall)) : null);
      if (!a) continue;
      const dark = !!(a as { dark?: boolean }).dark;
      const est = !!(a as { est?: boolean }).est;
      const who = { pid: p, pos: pos[p] ?? '', name: name(p), c: g.playerIds.indexOf(p) < 0 ? undefined : g.playerIds.indexOf(p) };
      let act: LogAct;
      if (a.k === 'fold') act = { ...who, k: 'fold', amount: 0 };
      else if (st === 'preflop' && rp.straddles.includes(p) && c.canStraddle && c.act) act = { ...who, k: 'straddle', amount: c.amount };
      else if (a.k === 'allin' && c.amount <= c.high && c.high > 0) act = { ...who, k: 'call', amount: c.amount, dark, allin: true, est };
      else if (a.k === 'allin') act = { ...who, k: 'allin', amount: c.amount, dark, est };
      else if (c.amount > c.high) act = { ...who, k: c.high > 0 ? 'raise' : 'bet', amount: c.amount, dark };
      else if (c.toCall > 0) act = { ...who, k: 'call', amount: c.amount, dark, allin: c.amount < c.high };
      else act = { ...who, k: 'check', amount: 0, dark };
      out.push({ act, cell: c, implied: !c.act });
    }
  }
  return out;
}

/* ------------------------------- data shape ------------------------------- */

export type Grade = 'green' | 'blue' | 'red';
/** One seat of a joint hand. `cards` is absent when the seat is unknown; `why` says why. `clash`: a blue clash,
    so the truth counts the seat as unknown. */
export interface JointSeat { id: ID; name: string; pos: string; cards?: Card[]; why?: 'none' | 'half' | 'red'; clash?: boolean }
/** One point in the hand: a street and the seats still in. Odds are whole percents; null = not known or not in. */
export interface JointState { st: number; live: number[]; tru: (number | null)[]; seen: (number | null)[] }
/** One action. Seat numbers refer to JointHand.seats. `pot`: the pot the actor can win before the action. */
export interface JointAct {
  si: number; a: number; k: ActKind; amount: number; toCall: number; pot: number;
  /** The action text, in the action log's words ("BTN (Eve) raises to 6."). */
  t: string;
  /** Counts as a decision: not a default box, not dark, not a straddle, not a hand left out of stats. */
  dec: boolean;
  ahead?: boolean; ev?: number; g?: Grade;
}
export interface JointStreet { st: number; label: string; board: Card[]; acts: JointAct[] }
export interface JointHand {
  n: number; seats: JointSeat[]; cover: 'all' | 'part' | 'none';
  states: JointState[]; streets: JointStreet[];
  winners: number[]; pot: number; nets: number[]; result: string; count?: boolean;
}
export interface JointPlayer {
  calls: { right: number; n: number; gaveUp: number };
  bets: { ahead: number; behind: number; behindWon: number };
}
export interface Joint72Hand { n: number; p: ID; cards: Card[]; played: boolean; aggr: number; dec: number; result: number; chase: number; bounty: 'won' | 'missed' | 'folded' }
export interface Joint72 {
  rule: { win: 'shown' | 'won' | 'sole'; suited: boolean; amount: number };
  /** 7-2 hands the deal gives on average, over the known seats. */
  expected: number;
  hands: Joint72Hand[];
  players: Record<ID, { dealt: number; played: number; betRaise: number; won: number; chase: number; aggr72: [number, number]; aggrBase: [number, number] }>;
  table: { dealt: number; played: number; chase: number; aggr72: [number, number]; aggrBase: [number, number]; foldsTo72: [number, number] };
}
export interface JointModel {
  v: 1;
  seats: { known: number; dealt: number };
  /** [folds to a bet by the player ahead, folds to a bet with every seat still in known] */
  bestFolded: [number, number];
  /** [hands won after a bet or raise while behind, hands with a bet or raise while behind] */
  bluffsWon: [number, number];
  players: Record<ID, JointPlayer>;
  hands: JointHand[];
  b72?: Joint72;
}

const LABEL = ['Pre-flop', 'Flop', 'Turn', 'River'];
const AGGR = new Set<ActKind>(['bet', 'raise', 'allin']);
const pct = (x: number) => Math.round(x * 100);

/** The grade of a call or fold facing a bet: green = right, or gave up less than 1 BB; blue = gave up less than a
    quarter of the pot; red = more. */
export function gradeOf(gaveUp: number, pot: number, bb: number): Grade {
  if (gaveUp < bb) return 'green';
  return gaveUp < pot * 0.25 ? 'blue' : 'red';
}

/* ------------------------------- one hand ------------------------------- */

function seatsOf(g: Game, h: Hand, L: HandLog, name: (id: ID) => string, checkCards: boolean): JointSeat[] {
  const order = rowOrder(g, L);
  const pos = positionMap(order, L.button);
  const counted = countedPairs(h, checkCards), priv = privateOf(h);
  const seats: JointSeat[] = order.filter((p) => L.dealt.includes(p)).map((p) => {
    // shown cards beat a half pair or a red entry: only a full entry that counts stands in front of them
    const cards = counted[p] ?? shownPair(h, p);
    const seat: JointSeat = { id: p, name: name(p), pos: pos[p] ?? '' };
    if (cards?.length === 2) { seat.cards = cards; if (clashLevel(h, p) === 'blue' && !shownPair(h, p)) seat.clash = true; }
    else seat.why = !priv[p] ? 'none' : priv[p].length !== 2 ? 'half' : 'red';
    return seat;
  });
  // a card twice (an entry with the check off): both seats are unknown to the truth
  const seen = new Map<Card, number[]>();
  seats.forEach((s, i) => s.cards?.forEach((c) => seen.set(c, [...(seen.get(c) ?? []), i])));
  h.board.forEach((c) => seen.set(c, [...(seen.get(c) ?? []), -1]));
  for (const idx of seen.values()) if (idx.length > 1) idx.forEach((i) => { if (i >= 0) seats[i].clash = true; });
  return seats;
}

export function jointHand(g: Game, h: Hand, name: (id: ID) => string, checkCards: boolean): JointHand {
  const L = h.log as HandLog;
  const seats = seatsOf(g, h, L, name, checkCards);
  const idx = new Map(seats.map((s, i) => [s.id, i]));
  const pos = Object.fromEntries(seats.map((s) => [s.id, s.pos]));
  const known = seats.filter((s) => s.cards).length;
  const cover: JointHand['cover'] = known === seats.length ? 'all' : known ? 'part' : 'none';
  const put = contributions(g, L, L.button);
  const nets = seats.map((s) => Math.round((h.winners.find((w) => w.playerId === s.id)?.amount ?? 0) + (h.returned?.[s.id] ?? 0) - (put[s.id] ?? 0)));
  const winners = [...new Set(h.winners.filter((w) => w.amount > 0).map((w) => idx.get(w.playerId)).filter((i): i is number => i !== undefined))];
  const result = h.winners.length ? h.winners.map((w) => `${name(w.playerId)} wins ${w.amount}`).join(', ') : 'No winner recorded';
  const out: JointHand = { n: h.n, seats, cover, states: [], streets: [], winners, pot: h.pot, nets, result };
  if (L.mode !== 'bets') { out.count = true; return out; }

  const truth = (i: number) => !!seats[i].cards && !seats[i].clash;
  const ids = seats.map((s) => s.cards?.map(cardId) ?? []);
  const rng = seeded(hashText(`J${h.n}|${seats.map((s) => s.cards?.join('') ?? '-').join('|')}`));
  const seenCache = new Map<string, number>();
  const stacks = exactStacks(g, h.n);
  const named = new Set<string>();
  const live = new Set(seats.map((_, i) => i));
  let base: Record<ID, number> = {};

  const openState = (st: number, board: Card[]): number => {
    const lv = [...live];
    const tru: (number | null)[] = seats.map(() => null), seen: (number | null)[] = seats.map(() => null);
    const full = board.length === STREET_CARDS[STREETS[st]];
    if (full && lv.length >= 2) {
      const b = board.map(cardId);
      const kn = lv.filter(truth);
      const unknown = lv.length - kn.length;
      if (kn.length) {
        const dead = seats.map((_, i) => i).filter((i) => !live.has(i) && truth(i)).flatMap((i) => ids[i]);
        const e = equity(kn.map((i) => ids[i]), b, { unknown, dead, rng, samples: unknown ? 400 : 600 });
        kn.forEach((i, j) => { tru[i] = pct(e[j]); });
      }
      for (const i of lv) {
        if (!seats[i].cards) continue;
        const key = `${i}|${board.join('')}|${lv.length}`;
        let v = seenCache.get(key);
        if (v === undefined) { v = pct(equity([ids[i]], b, { unknown: lv.length - 1, rng, samples: 300 })[0]); seenCache.set(key, v); }
        seen[i] = v;
      }
    }
    out.states.push({ st, live: lv, tru, seen });
    return out.states.length - 1;
  };

  STREETS.forEach((st, sn) => {
    const s = L.streets[st];
    if (!s) return;
    const board = h.board.slice(0, STREET_CARDS[st]);
    const street: JointStreet = { st: sn, label: LABEL[sn], board, acts: [] };
    const w: Record<ID, number> = sn === 0 ? { ...blinds(g, L.dealt, L.button) } : {};
    let si = openState(sn, board);
    for (const { act, cell, implied } of streetActs(g, L, st, stacks, pos, name)) {
      const a = idx.get(act.pid);
      if (a === undefined) continue;
      const inNow = (base[act.pid] ?? 0) + (w[act.pid] ?? 0);
      const left = Math.max(0, (stacks[act.pid] ?? Infinity) - inNow);
      const toCall = Math.min(cell.toCall, left);
      const cap = inNow + toCall;
      const pot = seats.reduce((t, x) => t + Math.min((base[x.id] ?? 0) + (w[x.id] ?? 0), cap), 0);
      const state = out.states[si];
      const allKnown = state.live.every(truth);
      const ja: JointAct = {
        si, a, k: act.k, amount: act.amount, toCall, pot: Math.round(pot),
        t: lineText(streetLines([act], 2, named)[0] ?? []),
        dec: !implied && !act.dark && act.k !== 'straddle' && !h.excluded,
      };
      if (allKnown && state.tru[a] !== null) {
        const best = Math.max(...state.live.map((i) => state.tru[i] ?? 0));
        ja.ahead = (state.tru[a] ?? 0) >= best;
        if (toCall > 0 && (act.k === 'call' || act.k === 'fold')) {
          const ev = ((state.tru[a] ?? 0) / 100) * (pot + toCall) - toCall;
          ja.ev = Math.round(ev);
          const gaveUp = act.k === 'call' ? Math.max(0, -ev) : Math.max(0, ev);
          ja.g = gradeOf(gaveUp, pot + toCall, g.bb);
        }
      }
      street.acts.push(ja);
      if (act.k === 'fold') { live.delete(a); si = openState(sn, board); }
      else w[act.pid] = cell.amount;
    }
    out.streets.push(street);
    base = contributions(g, L, L.button, st);
  });
  return out;
}

/* ------------------------------- the game ------------------------------- */

export function buildJoint(g: Game, hands: Hand[], name: (id: ID) => string, checkCards: boolean, settings?: Settings): JointModel {
  const jh = hands.map((h) => jointHand(g, h, name, checkCards));
  const players: Record<ID, JointPlayer> = Object.fromEntries(g.playerIds.map((p) => [p, { calls: { right: 0, n: 0, gaveUp: 0 }, bets: { ahead: 0, behind: 0, behindWon: 0 } }]));
  const m: JointModel = { v: 1, seats: { known: 0, dealt: 0 }, bestFolded: [0, 0], bluffsWon: [0, 0], players, hands: jh };
  jh.forEach((x, hi) => {
    if (hands[hi].excluded) return;
    m.seats.dealt += x.seats.length;
    m.seats.known += x.seats.filter((s) => s.cards).length;
    const behindIn = new Set<number>();
    for (const st of x.streets) for (const a of st.acts) {
      if (!a.dec) continue;
      const pl = players[x.seats[a.a].id];
      if (a.toCall > 0 && a.k === 'fold' && a.ahead !== undefined) { m.bestFolded[1]++; if (a.ahead) m.bestFolded[0]++; }
      if (a.ev !== undefined && pl) {
        pl.calls.n++;
        const right = a.k === 'call' ? a.ev >= 0 : a.ev < 0;
        if (right) pl.calls.right++;
        pl.calls.gaveUp += a.k === 'call' ? Math.max(0, -a.ev) : Math.max(0, a.ev);
      }
      if (AGGR.has(a.k) && a.ahead !== undefined && pl) {
        if (a.ahead) pl.bets.ahead++; else { pl.bets.behind++; behindIn.add(a.a); }
      }
    }
    for (const i of behindIn) {
      m.bluffsWon[1]++;
      if (x.winners.includes(i)) { m.bluffsWon[0]++; const pl = players[x.seats[i].id]; if (pl) pl.bets.behindWon++; }
    }
  });
  for (const p of Object.values(players)) p.calls.gaveUp = Math.round(p.calls.gaveUp);
  const rule = settings || g.rules ? gameRules(g, settings as Settings).bounty27 : undefined;
  if (rule?.on) m.b72 = bounty72(g, hands, jh, rule);
  return m;
}

/** The 7-2 Bounty review: 7-2 hands among the known seats, the chase result against a fold at the first chance, and
    aggression with 7-2 against each player's other known hands. */
export function bounty72(g: Game, hands: Hand[], jh: JointHand[], rule: { win: 'shown' | 'won' | 'sole'; suited: boolean; amount: number }): Joint72 {
  const players: Joint72['players'] = {};
  const P = (p: ID) => (players[p] ??= { dealt: 0, played: 0, betRaise: 0, won: 0, chase: 0, aggr72: [0, 0], aggrBase: [0, 0] });
  const table: Joint72['table'] = { dealt: 0, played: 0, chase: 0, aggr72: [0, 0], aggrBase: [0, 0], foldsTo72: [0, 0] };
  const out: Joint72 = { rule: { win: rule.win, suited: rule.suited, amount: rule.amount }, expected: 0, hands: [], players, table };
  let knownSeats = 0;
  jh.forEach((x, hi) => {
    const h = hands[hi], L = h.log as HandLog;
    if (h.excluded) return;
    const is72 = x.seats.map((s) => is27(s.cards, rule.suited));
    knownSeats += x.seats.filter((s) => s.cards).length;
    // aggression: each seat's decisions, split by 7-2 hands and other known hands
    const aggr = x.seats.map(() => 0), dec = x.seats.map(() => 0);
    for (const st of x.streets) {
      let last = -1;
      for (const a of st.acts) {
        if (a.dec) { dec[a.a]++; if (AGGR.has(a.k)) aggr[a.a]++; }
        // an answer to a bet or raise from a 7-2: [folds, answers]
        if (a.dec && a.toCall > 0 && last >= 0 && is72[last] && last !== a.a) { table.foldsTo72[1]++; if (a.k === 'fold') table.foldsTo72[0]++; }
        if (AGGR.has(a.k)) last = a.a;
      }
    }
    x.seats.forEach((s, i) => {
      if (!s.cards) return;
      const row = P(s.id);
      if (!is72[i]) { row.aggrBase[0] += aggr[i]; row.aggrBase[1] += dec[i]; table.aggrBase[0] += aggr[i]; table.aggrBase[1] += dec[i]; return; }
      const played = vpip(g, L, s.id, L.button);
      const won = h.bounty?.playerId === s.id;
      const result = x.nets[i] + (won ? bountyTotal(h.bounty!) : 0);
      // a hand with no choice (a walk) has no chase: the 7-2 never had to decide
      const chase = dec[i] ? result + (blinds(g, L.dealt, L.button)[s.id] ?? 0) : 0;
      const folded = STREETS.some((st) => L.streets[st]?.folded.includes(s.id));
      out.hands.push({ n: x.n, p: s.id, cards: s.cards, played, aggr: aggr[i], dec: dec[i], result, chase, bounty: won ? 'won' : folded ? 'folded' : 'missed' });
      row.dealt++; table.dealt++;
      if (played) { row.played++; table.played++; }
      if (aggr[i]) row.betRaise++;
      if (won) row.won++;
      row.chase += chase; table.chase += chase;
      row.aggr72[0] += aggr[i]; row.aggr72[1] += dec[i]; table.aggr72[0] += aggr[i]; table.aggr72[1] += dec[i];
    });
  });
  out.expected = Math.round(knownSeats * ((rule.suited ? 16 : 12) / 1326) * 10) / 10;
  // only players with a 7-2 hand keep a row
  for (const p of Object.keys(players)) if (!players[p].dealt) delete players[p];
  return out;
}
