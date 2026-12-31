import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, equityOf, nameOfHand, near, nextCards, score } from './check';
import { LESSON, MORE } from './probe';

describe('probe', () => {
  checkLesson('probe', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, , q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, HandSpot, HandSpot];
    // the idea: half the pot (7 into 13) needs a little more than 1 in 3
    near(7 / 20, 0.35);
    expect(7 / 20).toBeGreaterThan(1 / 3);
    // the example: the turn pairs the 10, the highest card, and it beats a pair of 8s with an ace
    expect(tableOf(LESSON.example!.hand!).pot).toBe(13);
    expect(score('Qd Td 8h 5c 2s Tc')).toBeGreaterThan(score('Ah 8d 8h 5c 2s Tc'));
    // question 1: 9 into 13, the pot after the bet is 22
    expect(q1.chips).toEqual({ pot: 13, bet: 9 });
    expect(13 + 9).toBe(22);
    near(9 / 22, 0.41);
    near(4 / 17, 0.24);
    near(9 / 13, 0.69);
    // question 2: after an 8, a jack or a 6 makes a straight
    const outs = nextCards('Th 9h Qs 7d 2c 8h', (c) => /straight/i.test(nameOfHand(`Th 9h Qs 7d 2c 8h ${c}`)));
    expect(new Set(outs.map((c) => c[0]))).toEqual(new Set(['J', '6']));
    expect(outs).toHaveLength(8);
    near(8 / 46, 0.17);
    // question 3: no pair and no straight or flush draw, with a pot of 13
    expect(tableOf(q3).pot).toBe(13);
    expect(nameOfHand('Jc Tc Kd 6h 2s 4h')).toMatch(/high/i);
    expect(nextCards('Jc Tc Kd 6h 2s 4h', (c) => /straight|flush/i.test(nameOfHand(`Jc Tc Kd 6h 2s 4h ${c}`)))).toEqual([]);
    // question 4: 17 to call, 28 in 100, and a single queen beats the 9s
    expect(tableOf(q4)).toMatchObject({ pot: 44, toCall: 17 });
    near(17 / 61, 0.28);
    expect(score('Qh 3c Qs 6d 2c 9h')).toBeGreaterThan(score('Jd 9d Qs 6d 2c 9h'));
    expect(equityOf('Jd 9d', ['AQ', 'KQ', '66', '22', 'Q9s'], 'Qs 6d 2c 9h')).toBeLessThan(0.28);
    // card 1: 7 and 4 into 13
    expect(MORE[0].pay).toEqual([13, 7, 'It']);
    near(4 / 17, 0.24);
    // card 2: the 7 gives a 10 or a 5, 8 of the 46 unseen cards
    expect(tableOf(MORE[1].hand!).pot).toBe(13);
    const made = nextCards('9d 8d Qc 6h 2s 7c', (c) => /straight/i.test(nameOfHand(`9d 8d Qc 6h 2s 7c ${c}`)));
    expect(new Set(made.map((c) => c[0]))).toEqual(new Set(['T', '5']));
    expect(made).toHaveLength(8);
    near(8 / 46, 0.17);
  });
});
