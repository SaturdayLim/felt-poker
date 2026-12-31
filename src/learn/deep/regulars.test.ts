import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, nameOfHand, near, winner } from './check';
import { LESSON, MORE } from './regulars';

const board = (b?: string[]) => b!.join(' ');

describe('regulars', () => {
  checkLesson('regulars', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2] = LESSON.spots as ChoiceSpot[];
    // the example: 40 into 57, and a weaker king or a 9 is behind A-K
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 57, toCall: 0 });
    for (const worse of ['Kd Qd', 'Kh Th', 'Ac 9c']) expect(winner('Ah Kc', worse, board(LESSON.example!.board))).toBe('a');
    // question 1: no pair, a missed straight, 57 in the pot, 172 left, 5 of 6 calls
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 57, toCall: 0 });
    expect(nameOfHand(`Js Tc ${board(q1.board)}`)).toMatch(/high/i);
    expect(200 - 6 - 6 - 16).toBe(172);
    // the BB folded 1 time in 6, which is less than a bet of 40 or an all-in for 172 needs
    expect(1 / 6).toBeLessThan(40 / (57 + 40));
    expect(1 / 6).toBeLessThan(172 / (57 + 172));
    // question 2: the same board and pot, a pair of queens beats a weaker queen and a 9, and 172 is about three pots
    expect(tableOf(q2.hand!).pot).toBe(57);
    expect(q2.board).toEqual(q1.board);
    expect(nameOfHand(`Ad Qs ${board(q2.board)}`)).toMatch(/pair/i);
    for (const worse of ['Kd Qd', 'Qc Jc', 'Ac 9c']) expect(winner('Ad Qs', worse, board(q2.board))).toBe('a');
    near(172 / 57, 3, 0.05);
    // card 1: a bluff of 20 into 30
    near(20 / (30 + 20), 0.4);
    expect(6 * 30).toBe(180); expect(4 * 20).toBe(80); expect(180 - 80).toBe(100);
    expect(3 * 30).toBe(90); expect(7 * 20).toBe(140); expect(90 - 140).toBe(-50);
    // card 2: no pair after a missed straight
    expect(nameOfHand(`8c 7c ${board(MORE[1].board)}`)).toMatch(/high/i);
    expect(tableOf(MORE[1].hand!).pot).toBe(57);
    // card 3: 1 in 3 bluffs, two real hands in a row
    near((1 - 1 / 3) ** 2, 4 / 9);
  });
});
