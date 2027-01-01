import { describe, expect, it } from 'vitest';
import type { ChipMove, Game } from '../types';
import { applyBombPot, bombPots, chipsNow, likelyPot, removeBombPot, type PotEntry } from './bombPot';
import { chipDiscrepancy, rebuildTransfers, settleGap } from './calc';
import { headToHead } from './headToHead';
import { addMoves, emptyFlow } from './style';

// made-up players; the 47-chip pot is the case the owner gave (the amounts per player are invented)
const ids = ['Ann', 'Bo', 'Cy', 'Dee'];
const game = (): Game => ({
  id: 'g', name: 'g', type: 'cash', status: 'live', createdAt: 0, startedAt: 0, currency: 'S$', unitValue: 0.1, sb: 1, bb: 2, defaultBuyIn: 200,
  playerIds: ids, seats: Object.fromEntries(ids.map((p, i) => [p, i + 1])),
  buyIns: ids.map((p, i) => ({ id: `b${i}`, playerId: p, amount: 200, at: 1 })), cashOuts: [],
  statusEvents: ids.map((p) => ({ playerId: p, status: 'playing' as const, at: 1 })), hands: [], expenses: [], transfers: [],
});
const put: PotEntry[] = [{ from: 'Ann', amount: 10 }, { from: 'Bo', amount: 12 }, { from: 'Cy', amount: 15 }, { from: 'Dee', amount: 10 }];
const offTable = (): ChipMove[] => put.map((e, i) => ({ id: `m${i}`, from: e.from, amount: e.amount, kind: 'side', at: 10 + i, afterN: 0 }));
const claim = (g: Game): PotEntry[] => likelyPot(g).map((m) => ({ from: m.from, amount: m.amount, moveId: m.id }));
const sum = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);
const close = (g: Game, chips: number[]) => {
  g.cashOuts = ids.map((p, i) => ({ id: `c${i}`, playerId: p, amount: chips[i], at: 50 }));
  g.statusEvents.push(...ids.map((p) => ({ playerId: p, status: 'out' as const, at: 60 })));
  g.status = 'closed'; g.endedAt = 60; g.transfers = rebuildTransfers(g);
};
const WON = { Ann: 190, Bo: 188, Cy: 232, Dee: 190 };

describe('closing bomb pot', () => {
  it('a new pot of 47 chips goes to the winner, who keeps their own chips', () => {
    const g = game();
    applyBombPot(g, put, ['Cy'], 20);
    expect(chipsNow(g).chips).toEqual(WON);
    expect(bombPots(g)).toMatchObject([{ total: 47, won: [{ playerId: 'Cy', amount: 47 }] }]);
    expect(headToHead([g], 'Cy').map((x) => x.net)).toEqual([12, 10, 10]);
    const f = emptyFlow(); addMoves(f, g, 'Cy');
    expect([f.winOther, f.lossOther]).toEqual([32, 0]);
    removeBombPot(g, bombPots(g)[0].pot);
    expect(sum(chipsNow(g).chips)).toBe(800);
  });

  it('chips already moved off the table go to the winner once, in a live game', () => {
    const g = game();
    g.moves = offTable();
    expect(sum(chipsNow(g).chips)).toBe(753);
    applyBombPot(g, claim(g), ['Cy'], 20);
    expect(chipsNow(g).chips).toEqual(WON);
    expect(g.counts).toBeUndefined();
    expect(likelyPot(g)).toEqual([]);
  });

  it('a count after the move (a reopened game) does not swallow the pot', () => {
    const g = game();
    g.moves = offTable();
    g.counts = ids.map((p, i) => ({ id: `k${i}`, playerId: p, chips: 200 - put[i].amount, at: 30 }));
    applyBombPot(g, claim(g), ['Cy'], 40);
    expect(chipsNow(g).chips).toEqual(WON);
    removeBombPot(g, bombPots(g)[0].pot);
    expect(chipsNow(g).chips.Cy).toBe(185);
  });

  it('a winner who clocked out gets the pot on top of the cash-out', () => {
    const g = game();
    g.moves = offTable();
    g.cashOuts = [{ id: 'c', playerId: 'Cy', amount: 185, at: 30 }];
    g.statusEvents.push({ playerId: 'Cy', status: 'out', at: 30 });
    applyBombPot(g, claim(g), ['Cy'], 40);
    expect(chipsNow(g).chips).toEqual(WON);
    removeBombPot(g, bombPots(g)[0].pot);
    expect(chipsNow(g).chips.Cy).toBe(185);
  });

  it('a closed game that is 47 chips short: the final count and the payments follow', () => {
    const g = game();
    g.moves = offTable();
    close(g, [190, 188, 185, 190]);
    expect(settleGap(g)).toBe(-4.7);
    applyBombPot(g, claim(g), ['Cy'], 70);
    expect(chipsNow(g).chips).toEqual(WON);
    expect(chipDiscrepancy(g)).toBe(0);
    expect(settleGap(g)).toBe(0);
    expect(g.transfers.filter((t) => t.to === 'Cy').reduce((a, t) => a + t.amount, 0)).toBeCloseTo(3.2);
  });

  it('a closed game whose final count already holds the pot keeps that count', () => {
    const g = game();
    g.moves = offTable();
    close(g, [190, 188, 232, 190]);
    applyBombPot(g, claim(g), ['Cy'], 70);
    expect(chipsNow(g).chips).toEqual(WON);
  });

  it('an open End game count follows the pot, new or already off the table', () => {
    for (const moved of [false, true]) {
      const g = game();
      if (moved) g.moves = offTable();
      g.cashOuts = Object.entries(chipsNow(g).chips).map(([p, n]) => ({ id: p, playerId: p, amount: n, at: 30 }));
      applyBombPot(g, moved ? claim(g) : put, ['Cy'], 40);
      expect(Object.fromEntries(g.cashOuts.map((c) => [c.playerId, c.amount]))).toEqual(WON);
    }
  });

  it('a split pot pays whole chips and nothing is lost', () => {
    const g = game();
    applyBombPot(g, put, ['Cy', 'Ann'], 20);
    expect(chipsNow(g).chips).toEqual({ Ann: 214, Bo: 188, Cy: 208, Dee: 190 });
    expect(headToHead([g], 'Ann').map((x) => x.playerId)).toEqual(['Bo', 'Dee']);
  });

  it('one tip off the table is not read as a pot', () => {
    const g = game();
    g.moves = offTable().slice(0, 1);
    expect(likelyPot(g)).toEqual([]);
  });
});
