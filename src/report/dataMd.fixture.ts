import type { Game, Hand, HandLog } from '../types';
import { closeStreet, newBoxLog, openStreetBoxes, potTotal, resolve, setAct } from '../lib/hand';
import { exactStacks } from '../lib/stacks';

export const NAMES: Record<string, string> = { Ann: 'Ann', Bo: 'Bo', Cy: 'Cy' };
export const name = (id: string) => NAMES[id] ?? id;
export const settings = { minRaise: 'last' as const, bounty27: { on: true, win: 'shown' as const, suited: false, amount: 5 } };
const T0 = new Date(2026, 10, 1, 20, 0, 0).getTime();
const min = (n: number) => T0 + n * 60000;

/** A small game: 3 players, 100 chips each. Hand 1 ends on the flop (a takedown). Hand 2 goes to a showdown with a 7-2
    bounty and private hole cards that must never appear. Hand 3 was missed. */
export function fixture() {
  const ids = ['Ann', 'Bo', 'Cy'];
  const g = {
    id: 'g1', name: 'Potato Day', type: 'cash', status: 'closed', createdAt: T0, startedAt: T0, endedAt: min(80), currency: 'S$', unitValue: 0.1,
    sb: 1, bb: 2, defaultBuyIn: 100, playerIds: ids, seats: { Ann: 1, Bo: 2, Cy: 3 },
    buyIns: ids.map((p, i) => ({ id: `b${i}`, playerId: p, amount: 100, at: min(1) })).concat([{ id: 'b9', playerId: 'Cy', amount: 50, at: min(60) }]),
    cashOuts: [], statusEvents: [], hands: [] as Hand[], expenses: [], transfers: [],
    moves: [{ id: 'm1', from: 'Bo', to: 'Cy', amount: 3, kind: 'tip', at: min(50), afterN: 2 }],
    counts: [], rules: { minRaise: 'last', bounty27: { on: true, win: 'shown', suited: false, amount: 5 } },
  } as unknown as Game;
  const stacks = (n: number) => exactStacks(g, n);

  // hand 1: Ann (button) raises to 6, Bo folds, Cy calls; flop: Cy checks, Ann bets 8, Cy folds
  let l1: HandLog = newBoxLog(g, ids, 'Ann', stacks(1));
  l1 = setAct(g, l1, 'preflop', 'Ann', 0, { k: 'bet', to: 6 }, stacks(1));
  l1 = setAct(g, l1, 'preflop', 'Bo', 1, { k: 'fold' }, stacks(1));
  l1 = setAct(g, l1, 'preflop', 'Cy', 1, { k: 'call' }, stacks(1));
  l1 = closeStreet(g, l1, 'preflop', min(5), stacks(1));
  l1 = openStreetBoxes(g, l1, 'flop', stacks(1));
  l1 = setAct(g, l1, 'flop', 'Cy', 0, { k: 'call' }, stacks(1));
  l1 = setAct(g, l1, 'flop', 'Ann', 0, { k: 'bet', to: 8 }, stacks(1));
  l1 = setAct(g, l1, 'flop', 'Cy', 1, { k: 'fold' }, stacks(1));
  l1 = closeStreet(g, l1, 'flop', min(8), stacks(1));
  const r1 = resolve(g, l1, ['2h', '7d', 'Th'], 'Ann', {});
  const h1: Hand = {
    id: 'h1', n: 1, at: min(2), endedAt: min(9), dealerId: 'Ann', pot: potTotal(g, l1, 'Ann'), winners: r1.winners, pots: r1.pots.map((p) => ({ amount: p.amount, eligible: p.eligible, winners: p.winners })),
    returned: r1.returned, log: l1, board: ['2h', '7d', 'Th'], boardNA: false, shown: [], allIn: false, straddle: false, tags: [],
  };

  // hand 2: everyone calls, flop checked round, showdown. Bo shows Ks Kd and has private cards Qc Jc.
  let l2: HandLog = newBoxLog(g, ids, 'Bo', stacks(2));
  for (const [p, r] of [['Cy', 0], ['Ann', 0], ['Bo', 0], ['Bo', 1], ['Cy', 1]] as [string, number][]) l2 = setAct(g, l2, 'preflop', p, r, { k: 'call' }, stacks(2));
  l2 = closeStreet(g, l2, 'preflop', min(12), stacks(2));
  l2 = openStreetBoxes(g, l2, 'flop', stacks(2));
  l2 = closeStreet(g, l2, 'flop', min(15), stacks(2));
  l2 = { ...l2, shown: { Bo: ['Ks', 'Kd'] }, mucked: ['Ann'] };
  const board2 = ['2h', '7d', 'Th', '4s', 'Ac'];
  const r2 = resolve(g, l2, board2, 'Bo', { 0: ['Bo'] });
  const h2: Hand = {
    id: 'h2', n: 2, at: min(10), endedAt: min(18), dealerId: 'Bo', pot: potTotal(g, l2, 'Bo'), winners: r2.winners, pots: r2.pots.map((p) => ({ amount: p.amount, eligible: p.eligible, winners: p.winners })),
    log: l2, board: board2, boardNA: false, shown: [{ playerId: 'Bo', cards: ['Ks', 'Kd'] }], allIn: false, straddle: false, tags: ['big pot'],
    bounty: { playerId: 'Bo', amount: 5, payers: ['Ann', 'Cy'] },
    private: { Bo: ['Qc', 'Jc'], Ann: ['9s', '9c'] },
    mine: { playerId: 'Cy', cards: ['8s', '8c'] },
  };
  const h3: Hand = { id: 'h3', n: 3, at: min(30), endedAt: min(34), pot: 0, winners: [], board: [], boardNA: true, shown: [], allIn: false, straddle: false, tags: [], missed: true };
  g.hands = [h1, h2, h3];
  g.cashOuts = ids.map((p, i) => ({ id: `c${i}`, playerId: p, amount: [90, 110, 150][i], at: min(70) }));
  return g;
}
