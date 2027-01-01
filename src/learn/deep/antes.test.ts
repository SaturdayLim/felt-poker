import { describe, expect, it } from 'vitest';
import { openFrom, tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways } from './check';
import { LESSON, MORE } from './antes';

const ANTE = 2;
/** The pot with the ante, which the table picture cannot draw, and the price of a call. */
const spot = (acts: string[], pos: string) => { const t = tableOf({ pos, acts: [acts] }); return { pot: t.pot + ANTE, toCall: t.toCall }; };
const R = 'AKQJT98765432';
const ALL = [...R].flatMap((a, i) => [...R].slice(i).flatMap((b) => (a === b ? [a + b] : [`${a}${b}s`, `${a}${b}o`])));
/** The hands that the starting chart raises on the BTN. */
const BTN = ALL.filter((h) => openFrom(h) !== 'fold');
const folds = ['UTG folds', 'HJ folds', 'CO folds'];

describe('antes', () => {
  checkLesson('antes', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as ChoiceSpot[];
    // the pot: 3 without an ante, 5 with it
    expect(tableOf({ pos: 'BTN', acts: [folds] }).pot).toBe(3);
    expect(spot(folds, 'BTN').pot).toBe(5);
    expect(q1.sum!.reduce((n, x) => n + x[1], 0)).toBe(5);
    // the example: A-7 is a BTN raise already, and 6 plays to win 5 instead of 3
    expect(openFrom('A7o')).not.toBe('fold');
    // card 1: raise to 6 needs 2 in 3 without the ante and 55 in 100 with it
    near(6 / (6 + 3), 2 / 3);
    near(6 / (6 + 5), 0.55);
    expect(MORE[0].pay!.slice(0, 2)).toEqual([spot(folds, 'BTN').pot, 6]);
    // card 2: 11 in the middle, 4 to pay, 27 in 100 against 31
    const bb = spot([...folds, 'BTN raises to 6', 'SB folds'], 'BB');
    expect([bb.pot, bb.toCall]).toEqual(MORE[1].pay);
    near(4 / 15, 0.27);
    near(4 / 13, 0.31);
    // question 1: 5 to win 5 is half, and 5 in 8 without the ante
    near(5 / (5 + 5), 0.5);
    near(5 / (5 + 3), 0.625);
    // question 2: both blinds fold 64 times in 100, which pays with the ante and loses without it, even with no win after a call
    near(0.8 ** 2, 0.64);
    expect(0.64 * 5 - 0.36 * 6).toBeGreaterThan(0);
    expect(0.64 * 3 - 0.36 * 6).toBeLessThan(0);
    near(6 / 11, 0.55, 0.006);
    expect(openFrom('95o')).toBe('fold');
    expect(q2.options[0].right).toBe(true);
    // card 2: 8-7 of one suit is above the price against the BTN
    expect(equityOf('8h 7h', BTN)).toBeGreaterThan(0.33);
    // question 3: 3 to call into 10, and 10-9 of one suit is well above 23 in 100 against the BTN
    const t9 = spot([...folds, 'BTN raises to 5', 'SB folds'], 'BB');
    expect([t9.pot, t9.toCall]).toEqual([10, 3]);
    expect(q3.sum!.reduce((n, x) => n + x[1], 0)).toBe(10);
    near(3 / 13, 0.23);
    expect(equityOf('Th 9h', BTN)).toBeGreaterThan(0.38);
    // question 4: the BB calls with any hand, and 6-2 loses chips even when the SB always folds and it sees all five cards
    const anyTwo = equityOf('6d 2c', ALL, '', 30000);
    expect(ALL.reduce((n, h) => n + ways(h), 0)).toBe(choose(52, 2));
    expect(anyTwo * (6 + 6 + 1 + ANTE)).toBeLessThan(6);
    expect(q4.options[1].right).toBe(true);
  }, 120000);
});
