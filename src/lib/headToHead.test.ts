import { describe, expect, it } from 'vitest';
import type { Game, Hand, HandLog } from '../types';
import { fixture } from '../report/dataMd.fixture';
import { headToHead } from './headToHead';
import { playerSummary } from './stats';

const of = (g: Game, p: string) => Object.fromEntries(headToHead([g], p).map((v) => [v.playerId, v.net]));

/** One hand with every wager on the first street. */
const hand = (bets: Record<string, number>, folded: string[], pots: Hand['pots'], extra: Partial<Hand> = {}): Game => {
  const ids = Object.keys(bets);
  const log = { v: 1, mode: 'bets', dealt: ids, button: ids[0], runs: 1, runCards: [], shown: {}, mucked: [], startedAt: 0, streets: { preflop: { bets, prev: {}, typed: {}, folded, raisers: [] } } } as HandLog;
  const winners = Object.entries((pots ?? []).flatMap((p) => p.winners).reduce<Record<string, number>>((a, w) => ({ ...a, [w.playerId]: (a[w.playerId] ?? 0) + w.amount }), {})).map(([playerId, amount]) => ({ playerId, amount }));
  const h = { id: 'h', n: 1, at: 0, pot: 0, winners, pots, board: [], boardNA: true, shown: [], allIn: true, straddle: false, tags: [], log, ...extra } as Hand;
  return { id: 'g', type: 'cash', status: 'closed', sb: 1, bb: 2, unitValue: 1, playerIds: ids, seats: {}, hands: [h], buyIns: [], cashOuts: [], statusEvents: [], expenses: [], moves: [] } as unknown as Game;
};

describe('head to head', () => {
  it('is the same amount seen from both sides, and adds up to the chips won and lost', () => {
    const g = fixture();
    for (const a of g.playerIds) for (const b of g.playerIds) expect((of(g, a)[b] ?? 0) + (of(g, b)[a] ?? 0)).toBe(0);
    for (const p of g.playerIds) {
      const f = playerSummary([{ ...g, moves: [] }], p).flow;
      const net = f.winFold + f.winShowdown + f.winOther - f.lossFold - f.lossShowdown - f.lossOther;
      expect(Object.values(of(g, p)).reduce((x, y) => x + y, 0)).toBeCloseTo(net, 5);
    }
  });

  it('a short all-in wins only what the others matched, and the side pot is between the rest', () => {
    // A is all-in for 20 and has the best hand. B beats C in the side pot of 160. D folded 10.
    const g = hand({ A: 20, B: 100, C: 100, D: 10 }, ['D'], [
      { amount: 70, eligible: ['A', 'B', 'C'], winners: [{ playerId: 'A', amount: 70 }] },
      { amount: 160, eligible: ['B', 'C'], winners: [{ playerId: 'B', amount: 160 }] },
    ]);
    expect(of(g, 'A')).toEqual({ B: 20, C: 20, D: 10 });
    expect(of(g, 'B')).toEqual({ A: -20, C: 80 });
    expect(of(g, 'C')).toEqual({ A: -20, B: -80 });
  });

  it('an uncalled bet is nobody\'s loss, and a split pot moves only the chips of the loser', () => {
    expect(of(hand({ A: 50, B: 20 }, ['B'], [{ amount: 40, eligible: ['A'], winners: [{ playerId: 'A', amount: 40 }] }], { returned: { A: 30 } }), 'A')).toEqual({ B: 20 });
    const split = hand({ A: 30, B: 30, C: 30 }, [], [{ amount: 90, eligible: ['A', 'B', 'C'], winners: [{ playerId: 'A', amount: 45 }, { playerId: 'B', amount: 45 }] }]);
    expect(of(split, 'C')).toEqual({ A: -15, B: -15 });
    expect(of(split, 'A')).toEqual({ C: 15 });
  });

  it('counts a side game, and not a tip or a partly recorded hand', () => {
    const g = hand({ A: 10, B: 10 }, [], [{ amount: 20, eligible: ['A', 'B'], winners: [{ playerId: 'A', amount: 20 }] }], { partial: true });
    g.moves = [{ id: '1', from: 'B', to: 'A', amount: 7, kind: 'side', at: 0, afterN: 1 }, { id: '2', from: 'B', to: 'A', amount: 4, kind: 'tip', at: 0, afterN: 1 }, { id: '3', from: 'B', amount: 2, kind: 'side', at: 0, afterN: 1 }];
    expect(of(g, 'A')).toEqual({ B: 7 });
  });
});
