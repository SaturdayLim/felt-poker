import { describe, expect, it } from 'vitest';
import { checkLesson, equityOf, near, nameOfHand, ways, winner } from './check';
import { tableOf, type HandSpot } from '../spots';
import { LESSON, MORE } from './limped';

const spot = (i: number) => LESSON.spots[i] as HandSpot;

describe('limped', () => {
  checkLesson('limped', LESSON, MORE);
  it('the figures are right', () => {
    // the example: two pair, 6 into a pot of 8
    expect(nameOfHand('9h 4d 9s 4c Kh')).toMatch(/two pair/i);
    expect(tableOf({ ...LESSON.example!.hand! }).pot).toBe(8);
    // question 1: two pair, a pot of 9, so a bet of 30 is more than three times the pot
    expect(tableOf(spot(0)).pot).toBe(9);
    expect(nameOfHand('8s 7s 8d 7c 2h')).toMatch(/two pair/i);
    expect(30 > 3 * 9).toBe(true);
    // question 2: 15 to call, and top pair is far behind the hands named
    const t = tableOf({ ...spot(0), ...(LESSON.spots[1] as unknown as { hand: HandSpot }).hand });
    expect(t.toCall).toBe(15);
    expect(equityOf('Ac Th', ['T7', 'T4', '74', '77', '44'], 'Td 7s 4h')).toBeLessThan(0.3);
    // question 3: 6 to win 14, the 6s are the lowest pair
    expect(tableOf(spot(2))).toMatchObject({ pot: 14, toCall: 6 });
    // question 4: top pair is ahead of draws
    expect(equityOf('Ac Th', ['Kh Qh', 'Ah 5h', '98'], 'Th 7h 4d')).toBeGreaterThan(0.5);
    // 27 ways to two pair and 9 ways to three of a kind
    const b = '9c 6d 3s';
    expect(ways('96', b) + ways('93', b) + ways('63', b)).toBe(27);
    expect(ways('99', b) + ways('66', b) + ways('33', b)).toBe(9);
    // the pot after bets that are called
    const pot = (...bets: number[]) => bets.reduce((p, x) => p + 2 * x, 8);
    expect([pot(6), pot(6, 15), pot(6, 15, 35), pot(6, 15)]).toEqual([20, 50, 120, 50]);
    // the low end of a straight
    expect(nameOfHand('5d 4c 6h 7s 8c')).toMatch(/straight/i);
    expect(winner('5d 4c', '9h 5h', '6h 7s 8c')).toBe('b');
    expect(winner('9h 5h', 'Th 9d', '6h 7s 8c')).toBe('b');
    near(tableOf(spot(2)).toCall / (tableOf(spot(2)).pot + 6), 0.3);
  });
});
