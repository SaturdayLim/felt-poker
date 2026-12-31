import { describe, expect, it } from 'vitest';
import { checkLesson, choose, near, ways } from './check';
import { critiqueOf, openFrom, seatsOf, tableOf, type HandSpot } from '../spots';
import { LESSON, MORE } from './shorthanded';

describe('shorthanded', () => {
  checkLesson('shorthanded', LESSON, MORE);
  it('has the players behind that the text says', () => {
    const behind = (seats: number, pos: string) => { const q = seatsOf({ seats }), pre = [...q.slice(2), 'SB', 'BB']; return pre.length - 1 - pre.indexOf(pos); };
    expect([behind(6, 'HJ'), behind(5, 'UTG')]).toEqual([4, 4]);
    expect([behind(6, 'CO'), behind(4, 'UTG')]).toEqual([3, 3]);
    expect(behind(3, 'BTN')).toBe(2);
    expect(behind(6, 'UTG')).toBe(5);
  });
  it('counts the blinds', () => {
    // one blind of each size in a round, and a round is one hand for each player
    const cost = (hands: number, players: number) => (hands / players) * 3;
    expect(MORE[0].sum!.map((x) => x[1])).toEqual([6, 5, 4, 3].map((n) => cost(60, n)));
    expect(cost(60, 3)).toBe(2 * cost(60, 6));
    expect([cost(12, 3), cost(12, 6), 12 / 3]).toEqual([12, 6, 4]);
    const q = LESSON.spots[2];
    expect(q.kind === 'choice' && q.options.find((o) => o.right)!.label).toBe('12 chips');
  });
  it('counts how often a player behind has an ace too', () => {
    // you hold one ace: 3 aces among the 50 unseen cards, 2 cards for each player behind
    const has = (players: number) => 1 - choose(47, 2 * players) / choose(50, 2 * players);
    expect(MORE[1].bars!.map((b) => b.v)).toEqual([5, 4, 3, 2].map((n) => Math.round(has(n) * 100) / 100));
    near(has(5), 0.5);
    // the first question: the chance that one of 4 players has an ace with a 7 or better beside A-6
    const better = ways('A7', 'As 6c') + ways('A8', 'As 6c') + ways('A9', 'As 6c') + ways('AT', 'As 6c') + ways('AJ', 'As 6c') + ways('AQ', 'As 6c') + ways('AK', 'As 6c');
    near((better / choose(50, 2)) * 4, 0.25, 0.03);
    expect(has(2)).toBeLessThan(0.25);
  });
  it('lists hands that fit the starting chart', () => {
    for (const h of ['22', 'ATo', 'KJo', 'KTs', 'A2s', '65s']) expect(['early', 'middle'], h).toContain(openFrom(h));
    expect(openFrom('A6o')).toBe('late');
    for (const h of ['KTo', 'QJo', 'JTo']) expect(openFrom(h), h).toBe('middle');
    for (const h of ['A8o', 'K9s', 'Q9s', 'A2o', 'J9s', 'J9o']) expect(openFrom(h), h).toBe('late');
  });
  it('has the blinds in the pot on the BTN', () => {
    expect(tableOf({ pos: 'BTN', seats: 3, acts: [[]] }).pot).toBe(3);
  });
  it('plays the example and the hands of the explanation as the critique does', () => {
    const at = (s: Pick<HandSpot, 'pos' | 'seats' | 'acts' | 'hole'>, did: string) => critiqueOf({ kind: 'hand', ask: '', options: [], ...s }, did).g;
    expect(at({ ...LESSON.example!.hand!, hole: ['Ah', '8d'] }, 'raises to 6')).toBe('green');
    // the same A-8 is a fold with a fifth player, which is 5 players behind at a table of 6
    expect(at({ pos: 'UTG', seats: 6, acts: [[]], hole: ['Ah', '8d'] }, 'folds')).toBe('green');
    // K-10, Q-J and J-10 of two suits: the chart raises them one seat earlier than the list
    for (const hole of [['Kc', 'Td'], ['Qc', 'Jd'], ['Jc', 'Td']] as HandSpot['hole'][]) expect(at({ pos: 'UTG', seats: 5, acts: [[]], hole }, 'raises to 6')).toBe('green');
  });
});
