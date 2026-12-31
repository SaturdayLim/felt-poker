import { describe, expect, it } from 'vitest';
import type { Hand, HandLog } from '../types';
import { closeStreet, newBoxLog, potTotal, resolve, setAct } from '../lib/hand';
import { exactStacks } from '../lib/stacks';
import { fixture, settings } from './dataMd.fixture';
import { buildModel } from './model';

/* A call from a stack shorter than the bet is saved as a plain call, with no amount. The report reads the amount from the stack. */
describe('a short all-in call in the report', () => {
  it('says the chips the caller had, and the stacks add up', () => {
    const g = fixture();
    g.hands = [];
    g.moves = [];
    g.cashOuts = [];
    g.buyIns = g.buyIns.filter((b) => b.id !== 'b9').map((b) => (b.playerId === 'Cy' ? { ...b, amount: 30 } : b));
    const st = exactStacks(g, 1);
    let l: HandLog = newBoxLog(g, g.playerIds, 'Ann', st);
    l = setAct(g, l, 'preflop', 'Ann', 0, { k: 'bet', to: 40 }, st);
    l = setAct(g, l, 'preflop', 'Bo', 1, { k: 'fold' }, st);
    l = setAct(g, l, 'preflop', 'Cy', 1, { k: 'call' }, st);
    l = closeStreet(g, l, 'preflop', g.startedAt + 150000, st);
    const r = resolve(g, l, [], 'Ann', { 0: ['Ann'] });
    g.hands = [{ id: 'x', n: 1, at: g.startedAt + 120000, endedAt: g.startedAt + 180000, dealerId: 'Ann', pot: potTotal(g, l, 'Ann'), winners: r.winners, pots: r.pots, returned: r.returned, log: l, board: [], boardNA: true, shown: [], allIn: false, straddle: false, tags: [] } as unknown as Hand];
    const m = buildModel({ players: g.playerIds.map((id) => ({ id, name: id, createdAt: 0 })), games: [g], settings } as unknown as Parameters<typeof buildModel>[0], 0, { gameLog: true });
    const lines = m.log![0].streets.flatMap((s) => s.lines);
    expect(lines).toContain('BB (Cy) calls all-in for 30.');
    // Ann wins 30 from Cy and the SB, and gets the 10 nobody matched back
    expect(exactStacks(g, 2)).toEqual({ Ann: 131, Bo: 99, Cy: 0 });
  });
});
