import { describe, expect, it, vi } from 'vitest';
vi.mock('idb-keyval', () => ({ get: async () => undefined, set: async () => undefined, del: async () => undefined }));
import { groupSettlement } from '../screens/Group';
import { rebuildTransfers } from './calc';
import { leaderboard } from './stats';
import type { Game } from '../types';

const game = (id: string, currency: string, unitValue: number, outs: [number, number], pay?: { from: string; to: string; amount: number }) => ({
  id, name: id, type: 'cash', status: 'closed', startedAt: 1, endedAt: 2, currency, unitValue, sb: 1, bb: 2, defaultBuyIn: 100,
  playerIds: ['a', 'b'], seats: {}, hands: [], statusEvents: [], expenses: [],
  buyIns: [{ id: '1', playerId: 'a', amount: 100, at: 1 }, { id: '2', playerId: 'b', amount: 100, at: 1 }],
  cashOuts: [{ id: '3', playerId: 'a', amount: outs[0], at: 2 }, { id: '4', playerId: 'b', amount: outs[1], at: 2 }],
  transfers: pay ? [{ id: `t${id}`, resolved: false, ...pay }] : [],
}) as unknown as Game;

describe('group payments', () => {
  it('nets the games of one currency', () => {
    const s = groupSettlement([game('x', 'S$', 1, [150, 50], { from: 'b', to: 'a', amount: 50 }), game('y', 'S$', 1, [80, 120], { from: 'a', to: 'b', amount: 20 })]);
    expect(s.transfers).toEqual([expect.objectContaining({ from: 'b', to: 'a', amount: 30, currency: 'S$' })]);
    expect(s.payments).toBe(2);
  });
  it('never cancels a debt in one currency with a debt in another', () => {
    const s = groupSettlement([game('x', 'S$', 1, [150, 50], { from: 'b', to: 'a', amount: 50 }), game('y', 'US$', 1, [50, 150], { from: 'a', to: 'b', amount: 50 })]);
    expect(s.transfers.map((t) => [t.from, t.to, t.amount, t.currency])).toEqual([['b', 'a', 50, 'S$'], ['a', 'b', 50, 'US$']]);
  });
});

describe('leaderboard order', () => {
  // a: +50 chips at 0.1, then -10 chips at 1. b: the reverse. Chips put a first, money puts b first
  const games = [game('x', 'S$', 0.1, [150, 50]), game('y', 'S$', 1, [90, 110])];
  it('follows the figure on screen', () => {
    expect(leaderboard(games, ['a', 'b']).map((s) => s.playerId)).toEqual(['a', 'b']);
    expect(leaderboard(games, ['a', 'b'], true).map((s) => s.playerId)).toEqual(['b', 'a']);
  });
});

describe('payments after a change', () => {
  const paidUp = () => {
    const g = game('x', 'S$', 1, [150, 50]);
    g.transfers = rebuildTransfers(g);
    g.transfers[0].resolved = true;
    return g;
  };
  const list = (g: Game) => rebuildTransfers(g).map((t) => [t.from, t.to, t.amount, t.resolved]);
  it('keeps a paid payment and asks only for the rest when an expense comes later', () => {
    const g = paidUp();
    g.expenses = [{ id: 'e', label: 'Pizza', amount: 20, paidBy: 'a', splitAmong: ['a', 'b'] }];
    expect(list(g)).toEqual([['b', 'a', 50, true], ['b', 'a', 10, false]]);
  });
  it('gives back what was paid too much', () => {
    const g = paidUp();
    g.cashOuts = [{ id: '3', playerId: 'a', amount: 130, at: 2 }, { id: '4', playerId: 'b', amount: 70, at: 2 }];
    expect(list(g)).toEqual([['b', 'a', 50, true], ['a', 'b', 20, false]]);
  });
  it('changes nothing when nothing changed', () => {
    const g = paidUp();
    expect(rebuildTransfers(g)).toEqual(g.transfers);
  });
});
