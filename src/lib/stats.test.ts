import { describe, expect, it } from 'vitest';
import type { Game, Hand } from '../types';
import { handsWonOf, playerSummary } from './stats';

const hand = (o: Partial<Hand>) => ({ winners: [], board: [], shown: [], tags: [], pot: 10, ...o }) as unknown as Hand;
const win = (playerId: string) => [{ playerId, amount: 10 }];
const game = (hands: Hand[]) => ({ type: 'cash', status: 'closed', playerIds: ['a', 'b', 'c'], unitValue: 1, buyIns: [], cashOuts: [], statusEvents: [], expenses: [], hands }) as unknown as Game;

describe('hands won', () => {
  const quick = hand({ winners: win('a'), pots: [{ amount: 10, eligible: ['a', 'b'], winners: win('a') }] });
  const old = hand({ winners: win('b') });

  it('counts a hand saved with no action log, for the players its pots were open to', () => {
    const g = game([quick, old]);
    expect(handsWonOf(g, 'a')).toEqual({ won: 1, of: 2 });
    expect(handsWonOf(g, 'b')).toEqual({ won: 1, of: 2 });
    expect(handsWonOf(g, 'c')).toEqual({ won: 0, of: 1 });
  });

  it('leaves out missed and excluded hands', () => {
    expect(handsWonOf(game([{ ...quick, missed: true }, { ...old, excluded: true }]), 'a')).toEqual({ won: 0, of: 0 });
  });

  it('is the same count as the Players list', () => {
    const g = game([quick, old, quick]);
    for (const p of g.playerIds) expect(playerSummary([g], p).handsWon).toBe(handsWonOf(g, p).won);
  });
});
