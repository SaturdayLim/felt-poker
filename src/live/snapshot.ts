/* What the host publishes for viewers. Only what is already public at the table:
   settings, closed hands with the cards shown, and the hand in progress (board, actions, pot, who acts next,
   approximate stacks). Private cards are never in here. */
import type { Card, Game, ID, Player, PlayerStatus, Settings, StreetName } from '../types';
import { playerStatus } from '../lib/calc';
import { againstPar, estimateStacks, exactStacks } from '../lib/stacks';
import { bestHand, boardLine } from '../lib/cards';
import { contributions, finalists, hasActs, NOT_SHOWN, potTotal, replayStreet, rowOrder, STREETS, wentToShowdown } from '../lib/hand';
import { units } from '../lib/format';
import { onBreak } from '../lib/night';
import { handView, rulesList, type HandView as LogView } from '../report/model';
import { positionMap } from '../report/logText';
import type { HandLog } from '../types';

export interface ViewShown { name: string; cards: Card[]; rank: string }
export interface ViewCell { t: string; kind: string; past?: boolean; dark?: boolean }
export interface ViewRow { name: string; pos: string; folded: boolean; cells: ViewCell[] }
export interface ViewStreet { key: string; label: string; old: Card[]; fresh: Card[]; lines: string[]; cols: number; rows: ViewRow[]; pot: number; shown?: ViewShown[]; mucked?: string[] }
export interface HandView { streets: ViewStreet[]; dealt: string[]; button: string | null;
  /** The board of each run, when the rest of the board ran more than once. `common` cards are the same on every run. */
  runs?: { common: Card[]; cards: Card[] }[] }
export interface Standing { id: ID; now: number; low: number; high: number }
export interface PubHand {
  n: number; pot: number;
  winners: { name: string; amount: number }[];
  board: Card[];
  shown: ViewShown[];
  /** At showdown with no cards shown, and no share of the pot. */
  mucked?: string[];
  dealt: string[];
  view: HandView;
  /** The action log in report form, sent only with live commentary on: the player's phone grades its own actions from it. */
  log?: LogView;
}
export interface StackLine { name: string; stack: number | null; spread: number }
export interface PubSnapshot {
  v: 1;
  /** `talk`: the host switched on live commentary for this game. */
  game: { name: string; type: string; sb: number; bb: number; status: string; startedAt: number; talk?: boolean;
    /** When the night ends, and when a break started (sent only during the break). */ endBy?: number; breakAt?: number };
  rules: { label: string; value: string; tip?: string }[];
  /** `status` is the host's status light: playing, away or out. Older snapshots lack it. */
  /** `hue` and `photo`: the look the player chose for the Table (Player.look). */
  players: { id: ID; name: string; seat: number; status?: PlayerStatus; hue?: number; photo?: string }[];
  standings: Standing[];
  button: string | null;
  hands: PubHand[];
  stacks: StackLine[];
  updatedAt: number;
}
export interface NowSnapshot {
  v: 1;
  n: number;
  stage: string;
  board: Card[];
  pot: number;
  toAct: string | null;
  view: HandView;
  ended: boolean;
  /** Someone checked, called, bet, raised or folded. Before that viewers do not see the hand: blinds and card entry alone do not count. */
  acted: boolean;
  stacks: StackLine[];
  updatedAt: number;
}

const stackLines = (g: Game, name: (id: ID) => string): StackLine[] => {
  const est = estimateStacks(g);
  return g.playerIds.map((p) => ({ name: name(p), stack: est.stack[p] ?? null, spread: est.spread[p] ?? 0 }));
};

/** Stacks at the start of the hand, less what each player has put in this hand. */
const behind = (lines: StackLine[], put: Record<ID, number>, g: Game, name: (id: ID) => string): StackLine[] =>
  lines.map((l) => {
    const id = g.playerIds.find((p) => name(p) === l.name);
    const v = id ? put[id] ?? 0 : 0;
    return l.stack === null || !v ? l : { ...l, stack: Math.max(0, l.stack - v) };
  });

/** The slow part: settings, players, closed hands and approximate stacks. Sent when a hand closes or a setting changes. */
export function buildPub(g: Game, players: Player[], settings?: Settings, at = Date.now()): PubSnapshot {
  const name = (id: ID) => players.find((p) => p.id === id)?.name ?? '?';
  return {
    v: 1,
    game: { name: g.name, type: g.type, sb: g.sb, bb: g.bb, status: g.status, startedAt: g.startedAt, ...(g.liveTalk ? { talk: true } : {}), ...(g.endBy !== undefined ? { endBy: g.endBy } : {}), ...(onBreak(g).length ? { breakAt: g.breakAt } : {}) },
    rules: rulesList(g, settings),
    players: g.playerIds.map((id) => { const look = players.find((p) => p.id === id)?.look; return { id, name: name(id), seat: g.seats[id] ?? 99, status: playerStatus(g, id), ...(look?.hue !== undefined ? { hue: look.hue } : {}), ...(look?.photo ? { photo: look.photo } : {}) }; }),
    standings: standings(g),
    button: (() => { const last = [...g.hands].reverse().find((h) => h.log?.button)?.log?.button; return last ? name(last) : null; })(),
    hands: g.hands.filter((h) => !h.missed && h.log).map((h) => {
      const winners = h.winners.map((w) => ({ name: name(w.playerId), amount: w.amount }));
      // with more than one run a hand has no single rank
      const shown = h.shown.map((s) => ({ name: name(s.playerId), cards: s.cards, rank: h.board.length === 5 && (h.log!.runs ?? 1) <= 1 ? bestHand([...s.cards, ...h.board])?.name ?? '' : '' }));
      const fin = finalists(h.log!);
      const mucked = wentToShowdown(h.log!) ? fin.filter((p) => !h.shown.some((s) => s.playerId === p) && !h.winners.some((w) => w.playerId === p)).map(name) : [];
      return {
        n: h.n, pot: h.pot, winners, board: h.board, shown, mucked,
        dealt: (h.log?.dealt ?? []).map(name),
        view: buildView(g, h.log!, h.board, name, { winners, shown, mucked }, undefined, h.n),
        ...(g.liveTalk ? { log: handView(g, h, name) } : {}),
      };
    }),
    stacks: stackLines(g, name),
    updatedAt: at,
  };
}

const STAGE: Record<string, string> = { setup: 'Setup', preflop: 'Pre-flop', flop: 'Flop', turn: 'Turn', river: 'River', showdown: 'Showdown' };

/** Position names by table size (one rule for the whole app, see `positionMap`): rows run from the small blind to the button. */
const positions = positionMap;

const cellKind = (a: { k: string } | null, post: boolean) => (post ? 'post' : a?.k ?? 'off');

/** One hand as viewers read it: lines for the action log, boxes for the play-by-play view. Public facts only. */
export function buildView(g: Game, log: HandLog, board: Card[], name: (id: ID) => string, end?: { winners: { name: string; amount: number }[]; shown: ViewShown[]; mucked?: string[] }, shownNow?: ViewShown[], n?: number): HandView {
  const order = rowOrder(g, log), pos = positions(order, log.button);
  // the same stacks the host records with: an all-in key has no amount of its own
  const stacks = n === undefined ? undefined : exactStacks(g, n);
  const multi = (log.runs ?? 1) > 1 && log.runFrom !== undefined;
  const common = multi ? board.slice(0, log.runFrom) : board;
  const who = (p: ID) => pos[p] ? `${pos[p]} (${name(p)}` : `(${name(p)}`;
  const streets: ViewStreet[] = [];
  const CUT: Record<string, [number, number]> = { preflop: [0, 0], flop: [0, 3], turn: [3, 4], river: [4, 5] };
  for (const street of STREETS as StreetName[]) {
    const [from, to] = CUT[street];
    const fresh = common.slice(from, to), had = log.streets[street]?.acts;
    if (!had && !fresh.length) continue;
    const lines: string[] = [];
    let cols = 0;
    const rows: ViewRow[] = [];
    if (had) {
      const rp = replayStreet(g, log, street, stacks);
      cols = rp.cols;
      const put: Record<ID, number> = {};
      for (let r = 0; r < rp.cols; r++) {
        for (const p of rp.order) {
          const c = rp.cells[p]?.[r];
          if (!c) continue;
          const before = put[p] ?? 0;
          const a = c.act ?? (c.implied ? { k: c.toCall ? 'fold' : 'call' } as const : null);
          if (c.post && !c.act) { lines.push(`${who(p)}, ${units(before)}) posts ${units(c.amount)}`); put[p] = c.amount; continue; }
          if (!a) continue;
          // a dark action carries the shut-eye mark on the host; viewers read it in words
          const dark = (a as { dark?: boolean }).dark ? ' in the dark' : '';
          const text = a.k === 'fold' ? 'folds'
            : a.k === 'call' ? (c.toCall > 0 ? `calls to ${units(c.amount)}` : 'checks')
            : street === 'preflop' && rp.straddles.includes(p) && c.act ? `straddles to ${units(c.amount)}`
            : a.k === 'allin' ? `all-in to ${(a as { est?: boolean }).est ? 'about ' : ''}${units(c.amount)}${dark}`
            : c.high > 0 ? `raises to ${units(c.amount)}${dark}` : `bets ${units(c.amount)}${dark}`;
          lines.push(`${who(p)}, ${units(before)}) ${text}`);
          put[p] = c.amount;
        }
      }
      for (const p of order) {
        const cells = rp.cells[p] ?? [];
        rows.push({
          name: name(p), pos: pos[p] ?? '', folded: !rp.order.includes(p) || (rp.street.folded ?? []).includes(p),
          cells: Array.from({ length: rp.cols }, (_, r) => {
            const c = rp.order.includes(p) ? cells[r] : undefined;
            if (!c || (!c.post && !c.needed)) return { t: '', kind: 'off' };
            const a = c.act ?? (c.implied ? { k: c.toCall ? 'fold' : 'call', d: true } as const : null);
            const t = c.post ? units(c.amount) : !a ? '' : a.k === 'fold' ? 'F' : a.k === 'call' ? 'C' : units(c.amount);
            return { t, kind: cellKind(a, c.post), past: c.past, dark: c.post || !!(a as { dark?: boolean } | null)?.dark };
          }),
        });
      }
    }
    streets.push({ key: street, label: STAGE[street], old: common.slice(0, from), fresh, lines, cols, rows, pot: potTotal(g, log, log.button, street) });
  }
  const shown = end?.shown ?? shownNow ?? [];
  if (end || shown.length) {
    const lines = (end?.winners ?? []).map((w) => `${w.name} wins ${units(w.amount)}`);
    // a takedown (everyone else folded or Not shown) is not a showdown: viewers and Copy hand read "Result"
    streets.push({ key: 'showdown', label: wentToShowdown(log) ? STAGE.showdown : 'Result', old: [], fresh: [], lines, cols: 0, rows: [], pot: 0, shown, mucked: end?.mucked });
  }
  // every run once one has a card, so the Table can show the boards as they fill
  const runs = multi && (log.runCards ?? []).some((r) => r?.length) ? Array.from({ length: log.runs! }, (_, r) => ({ common, cards: log.runCards?.[r] ?? [] })) : [];
  return { streets, dealt: log.dealt.map(name), button: log.button ? name(log.button) : null, runs: runs.length ? runs : undefined };
}

/** A hand as plain text: earliest action first, cards as "As" and "Td". */
export function viewText(n: number, sb: number, bb: number, v: HandView): string {
  // plain lines only: no dashes or bullets, which notes and chat apps turn into lists. A blank line between streets.
  const blocks: string[][] = [[`Hand ${n}, blinds ${sb}/${bb}`]];
  for (const s of v.streets) {
    const out: string[] = [];
    if (s.key === 'showdown') {
      out.push(s.label);
      for (const x of s.shown ?? []) out.push(`${x.name} shows ${x.cards.join(' ')}`);
      for (const m of s.mucked ?? []) out.push(`${m}: ${NOT_SHOWN}`);
      (v.runs ?? []).forEach((r, i) => r.cards.length && out.push(`Run ${i + 1}: ${boardLine([...r.common, ...r.cards])}`));
    } else out.push(s.fresh.length ? `${s.label}: ${s.fresh.join(' ')}` : s.label);
    out.push(...s.lines);
    blocks.push(out);
  }
  return blocks.map((b) => b.join('\n')).join('\n\n');
}

/** Each player's result so far (stack minus chips bought) and the lowest and highest it has reached. */
export function standings(g: Game): Standing[] {
  const hands = g.hands.filter((h) => !h.missed && h.log);
  const noOut = { ...g, cashOuts: [] };
  const runs: Record<ID, number[]> = Object.fromEntries(g.playerIds.map((p) => [p, [0]]));
  for (const h of hands) {
    const est = estimateStacks(noOut, h.n + 1);
    for (const p of g.playerIds) runs[p].push(againstPar(est, p));
  }
  return g.playerIds.map((id) => ({ id, now: runs[id][runs[id].length - 1], low: Math.min(...runs[id]), high: Math.max(...runs[id]) }));
}

/** The hand in progress: small, sent after each action. */
export function buildNow(g: Game, players: Player[], hand: { n: number; tab: string; log: HandLog; board: (Card | null)[]; ended: boolean; shown?: Record<ID, (Card | null)[]>; runSlots?: (Card | null)[][] }, at = Date.now()): NowSnapshot {
  const name = (id: ID) => players.find((p) => p.id === id)?.name ?? '?';
  const stacks = exactStacks(g, hand.n);
  let toAct: string | null = null;
  for (const street of STREETS as StreetName[]) {
    if (!hand.log.streets[street]?.acts) continue;
    const rp = replayStreet(g, hand.log, street, stacks);
    if (hand.tab === street && rp.next) toAct = name(rp.next.p);
  }
  const board = hand.board.filter(Boolean) as Card[];
  const shown = Object.entries(hand.shown ?? {}).map(([p, c]) => ({ name: name(p), cards: c.filter(Boolean) as Card[], rank: '' })).filter((x) => x.cards.length === 2);
  return {
    v: 1, n: hand.n, stage: STAGE[hand.tab] ?? hand.tab, board,
    pot: potTotal(g, hand.log, hand.log.button),
    toAct: hand.ended ? null : toAct,
    view: buildView(g, (hand.log.runs ?? 1) > 1 ? { ...hand.log, runCards: (hand.runSlots ?? []).map((r) => r.filter(Boolean) as Card[]) } : hand.log, board, name, undefined, shown, hand.n),
    // the chips in front of a player are not in the stack: the host shows the stack behind them, so viewers do too
    ended: hand.ended, acted: hasActs(hand.log), stacks: behind(stackLines(g, name), contributions(g, hand.log, hand.log.button), g, name), updatedAt: at,
  };
}
