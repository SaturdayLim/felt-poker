/* Chips that went from one player to another: who wins from whom. The same hands as "Chips won and lost" (addFlow in
   style.ts), so the rows of a player add up to that figure, apart from tips and other chip moves. */
import type { Game, Hand, ID } from '../types';
import { round2 } from './calc';
import { bountyPay, contributions } from './hand';
import { bombPots } from './bombPot';

/** Net chips of each player in one pot. What the losers lost goes to the winners, each by the size of their win. */
type Pay = (from: ID, to: ID, chips: number) => void;
function share(net: Record<ID, number>, pay: Pay) {
  const up = Object.entries(net).filter(([, v]) => v > 0), won = up.reduce((a, [, v]) => a + v, 0);
  if (!won) return;
  for (const [from, v] of Object.entries(net)) if (v < 0) for (const [to, w] of up) pay(from, to, (-v * w) / won);
}

/** One hand, pot by pot: a short all-in wins only from the players who matched it, and a side pot is between the rest. */
function payHand(g: Game, h: Hand, pay: Pay) {
  if (h.bounty) for (const p of h.bounty.payers) pay(p, h.bounty.playerId, bountyPay(h.bounty, p));
  const L = h.log;
  if (!L || h.missed || h.excluded || h.partial || L.mode !== 'bets') return;
  // chips that stayed in: an uncalled bet went back to its player
  const put = Object.fromEntries(Object.entries(contributions(g, L, L.button)).map(([p, v]) => [p, round2(v - (h.returned?.[p] ?? 0))]));
  const pots = h.pots ?? [];
  const nets: Record<ID, number>[] = [];
  let prev = 0, whole = pots.length > 0;
  pots.forEach((pot, i) => {
    // a pot goes up to what its shortest player put in; the last one takes the rest
    const top = i === pots.length - 1 ? Infinity : Math.min(...pot.eligible.map((p) => put[p] ?? 0));
    const net: Record<ID, number> = {};
    let sum = 0;
    for (const [p, v] of Object.entries(put)) { const in_ = Math.max(0, Math.min(v, top) - prev); sum += in_; net[p] = -in_; }
    for (const w of pot.winners) net[w.playerId] = (net[w.playerId] ?? 0) + w.amount;
    if (Math.abs(sum - pot.amount) > 0.05) whole = false;
    nets.push(net);
    prev = top;
  });
  if (whole) { nets.forEach((n) => share(n, pay)); return; }
  // the saved pots do not fit the wagers (an older hand): the result of the whole hand, shared the same way
  const net = Object.fromEntries(Object.entries(put).map(([p, v]) => [p, -v]));
  for (const w of h.winners) net[w.playerId] = (net[w.playerId] ?? 0) + w.amount;
  share(net, pay);
}

export interface Versus { playerId: ID; /** Chips won from this player less chips lost to them. */ net: number }

/** Every player that `pid` won chips from or lost chips to, the biggest figure first: pots, 7-2 bounties, side games and bomb pots.
    Tips and other chip moves are not won at the table. */
export function headToHead(games: Game[], pid: ID): Versus[] {
  const net: Record<ID, number> = {};
  const pay: Pay = (from, to, chips) => {
    if (from === to) return;
    if (to === pid) net[from] = (net[from] ?? 0) + chips;
    else if (from === pid) net[to] = (net[to] ?? 0) - chips;
  };
  for (const g of games) {
    if (!g.playerIds.includes(pid)) continue;
    for (const h of g.hands) payHand(g, h, pay);
    for (const m of g.moves ?? []) if (m.kind === 'side' && m.to) pay(m.from, m.to, m.amount);
    for (const b of bombPots(g)) {
      const at: Record<ID, number> = {};
      for (const x of b.in) at[x.playerId] = -x.amount;
      for (const x of b.won) at[x.playerId] = (at[x.playerId] ?? 0) + x.amount;
      share(at, pay);
    }
  }
  return Object.entries(net).map(([playerId, v]) => ({ playerId, net: Math.round(v) })).filter((x) => x.net !== 0).sort((a, b) => Math.abs(b.net) - Math.abs(a.net));
}
