/* The closing bomb pot: at the end of the night each player puts chips into one pot and the winner takes it. It is stored as
   chip moves of kind 'bomb' that share one `pot` id, so it changes stacks and results, and never the hand stats.
   Chips that the host already moved off the table (chip moves with no receiver) can become the pot: those moves then get
   the winner as receiver, and nobody pays twice. */
import type { ChipMove, Game, ID } from '../types';
import { cashOutUnits, hasCashedOut, playerStatus, positionSplit, rebuildTransfers, round2, totalBuyInUnits } from './calc';
import { estimateStacks } from './stacks';
import { uid } from './ids';

/** What each player puts in. `moveId`: these chips already left the table with that chip move. */
export interface PotEntry { from: ID; amount: number; moveId?: ID }

export const potSize = (entries: PotEntry[]) => round2(entries.reduce((a, e) => a + e.amount, 0));

/** Chip moves off the table that no pot has claimed. */
export const offTableMoves = (g: Game): ChipMove[] => (g.moves ?? []).filter((m) => !m.to);

/** The off-table moves that look like a bomb pot: logged after the last hand, by two or more players. Else none. */
export function likelyPot(g: Game): ChipMove[] {
  const last = Math.max(0, ...g.hands.map((h) => h.n));
  const late = offTableMoves(g).filter((m) => m.afterN >= last);
  return new Set(late.map((m) => m.from)).size > 1 ? late : [];
}

/** Who pays whom: a winner first keeps their own chips, then the others fill each winner's share in turn. */
function payouts(entries: PotEntry[], shares: Record<ID, number>): { e: PotEntry; to: ID; amount: number }[] {
  const due = { ...shares };
  const out: { e: PotEntry; to: ID; amount: number }[] = [];
  const left = entries.map((e) => ({ e, n: e.amount }));
  const pay = (x: { e: PotEntry; n: number }, to: ID) => {
    const amount = round2(Math.min(x.n, due[to] ?? 0));
    if (amount <= 0) return;
    out.push({ e: x.e, to, amount });
    x.n = round2(x.n - amount);
    due[to] = round2(due[to] - amount);
  };
  for (const x of left) if (x.e.from in due) pay(x, x.e.from);
  for (const x of left) for (const to of Object.keys(due)) pay(x, to);
  return out;
}

/** An open End game count writes cash-outs for players still at the table. Those are not clock-outs. */
const withoutCount = (g: Game): Game => (g.status === 'closed' ? g : { ...g, cashOuts: g.cashOuts.filter((c) => playerStatus(g, c.playerId) === 'out') });

/** Chips of each player: the cash-out of a player who is out, else the stack. `exact` is false while a stack is a range. */
export function chipsNow(game: Game): { chips: Record<ID, number>; exact: boolean } {
  const g = withoutCount(game), est = estimateStacks(g);
  const out = (p: ID) => g.status === 'closed' || playerStatus(g, p) === 'out';
  return {
    chips: Object.fromEntries(g.playerIds.map((p) => [p, out(p) ? cashOutUnits(g, p) : est.stack[p] ?? 0])),
    exact: g.playerIds.every((p) => out(p) || !(est.spread[p] > 0)),
  };
}

const addToCashOut = (g: Game, p: ID, n: number) => {
  const c = [...g.cashOuts].reverse().find((x) => x.playerId === p);
  if (c) c.amount = Math.max(0, round2(c.amount + n));
};

/** Writes the pot into the game (a copy the caller owns). */
export function applyBombPot(g: Game, entries: PotEntry[], winners: ID[], at = Date.now()): void {
  const put = entries.filter((e) => e.amount > 0);
  if (!put.length || !winners.length) return;
  const before = chipsNow(g).chips;
  const shares = positionSplit(g, potSize(put), winners);
  const pot = uid();
  const afterN = Math.max(0, ...g.hands.map((h) => h.n));
  const old = new Map((g.moves ?? []).map((m) => [m.id, m]));
  const used = new Set(put.map((e) => e.moveId));
  g.moves = [...(g.moves ?? []).filter((m) => !used.has(m.id)), ...payouts(put, shares).map(({ e, to, amount }): ChipMove => {
    const m = e.moveId ? old.get(e.moveId) : undefined;
    return { id: uid(), from: e.from, to, amount, kind: 'bomb', pot, note: m?.note, at: m?.at ?? at, afterN: m?.afterN ?? afterN };
  })];

  // Chips moved off the table before a count or a cash-out: that later figure stands, so the winner would get nothing.
  // The winner gets the rest only while the table is short by at least that much. Otherwise the count holds the chips already.
  const now = chipsNow(g);
  const moved = put.filter((e) => e.moveId).length === put.length;
  const miss = winners.map((w) => ({ w, n: round2(shares[w] - (now.chips[w] - before[w])) })).filter((x) => x.n > 0.004);
  const short = totalBuyInUnits(g) - g.playerIds.reduce((a, p) => a + now.chips[p], 0) - offTableMoves(g).reduce((a, m) => a + m.amount, 0);
  if (moved && now.exact && miss.length && short >= miss.reduce((a, x) => a + x.n, 0) - 0.005)
    for (const { w, n } of miss) {
      // a cash-out of its own, so that taking the pot out again takes exactly these chips back
      if (g.status === 'closed' || playerStatus(g, w) === 'out') g.cashOuts.push({ id: pot, playerId: w, amount: n, at: Math.max(0, ...g.cashOuts.filter((c) => c.playerId === w).map((c) => c.at)) || at });
      else (g.counts ??= []).push({ id: pot, playerId: w, chips: round2(now.chips[w] + n), at });
    }

  // an open End game count follows the pot
  if (g.status !== 'closed') {
    const after = chipsNow(g).chips;
    for (const p of g.playerIds) if (playerStatus(g, p) !== 'out' && hasCashedOut(g, p)) addToCashOut(g, p, after[p] - before[p]);
  } else g.transfers = rebuildTransfers(g);
}

/** Takes a pot out again: every player gets their chips back. */
export function removeBombPot(g: Game, pot: ID): void {
  g.moves = (g.moves ?? []).filter((m) => m.pot !== pot);
  g.counts = g.counts?.filter((c) => c.id !== pot);
  g.cashOuts = g.cashOuts.filter((c) => c.id !== pot);
}

export interface BombPot { pot: ID; total: number; at: number; afterN: number; in: { playerId: ID; amount: number }[]; won: { playerId: ID; amount: number }[] }

/** The bomb pots of a game, each put together from its moves. */
export function bombPots(g: Game): BombPot[] {
  const out = new Map<ID, BombPot>();
  const add = (list: { playerId: ID; amount: number }[], playerId: ID, amount: number) => {
    const x = list.find((y) => y.playerId === playerId);
    if (x) x.amount = round2(x.amount + amount); else list.push({ playerId, amount });
  };
  for (const m of g.moves ?? []) {
    if (m.kind !== 'bomb' || !m.pot || !m.to) continue;
    const b = out.get(m.pot) ?? { pot: m.pot, total: 0, at: m.at, afterN: m.afterN, in: [], won: [] };
    b.total = round2(b.total + m.amount);
    b.at = Math.max(b.at, m.at); b.afterN = Math.max(b.afterN, m.afterN);
    add(b.in, m.from, m.amount); add(b.won, m.to, m.amount);
    out.set(m.pot, b);
  }
  return [...out.values()];
}
