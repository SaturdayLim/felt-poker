import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, equityOf, nameOfHand, winner } from './check';
import { LESSON, MORE } from './lead';

describe('lead', () => {
  checkLesson('lead', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, HandSpot, ChoiceSpot, ChoiceSpot];
    // the example: three 5s, 16 into 25, three players behind
    expect(nameOfHand('5h 5d 8c 5s 4s')).toMatch(/three/i);
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 25 });
    expect(tableOf(LESSON.example!.hand!).live).toHaveLength(4);
    // question 1: 13 in the pot
    expect(tableOf(q1.hand!).pot).toBe(13);
    // question 2: two pair, four players in, 25 in the pot
    expect(nameOfHand('9c 7c 9h 7d 6h')).toMatch(/two pair/i);
    expect(tableOf(q2)).toMatchObject({ pot: 25, toCall: 0 });
    expect(tableOf(q2).live).toHaveLength(4);
    // question 3: the turn makes a straight, 25 in the pot, 188 behind
    expect(nameOfHand('Tc 9c Qd 8s 7c 6h')).toMatch(/straight/i);
    expect(tableOf(q3.hand!).pot).toBe(25);
    expect(200 - 6 - 6).toBe(188);
    // question 4: 4 into 13, 194 behind, jacks beat the leading hands named
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 17, toCall: 4 });
    expect(200 - 6).toBe(194);
    for (const h of ['Ah 9h', 'Ah 6h', '5h 5d', '8h 7h']) expect(winner('Jc Jd', h, '9s 6d 2c'), h).toBe('a');
    // a raise to 16 costs the BB 12 more, and the jacks stay well ahead of the hands that can pay it
    expect(16 - 4).toBe(12);
    expect(equityOf('Jc Jd', ['A9', 'K9s', 'A6s', '88', '87s'], '9s 6d 2c')).toBeGreaterThan(0.7);
    // card 1: a pair of 9s is ahead of Q-J and behind 10-10
    expect(tableOf(MORE[0].hand!).pot).toBe(13);
    expect(winner('Th 9h', 'Qc Jc', '9d 5c 2s')).toBe('a');
    expect(winner('Th 9h', 'Tc Td', '9d 5c 2s')).toBe('b');
    // card 3: the two hands named are one pair each
    for (const h of ['Kd 5d', 'Ts 9s']) expect(nameOfHand(`${h} Kc 9d 4h`), h).toMatch(/pair/i);
  });
});
