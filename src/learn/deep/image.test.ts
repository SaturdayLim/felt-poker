import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, near, nameOfHand, winner } from './check';
import { LESSON, MORE } from './image';

const holds = (s: ChoiceSpot) => `${s.hole!.join(' ')} ${s.board!.join(' ')}`;

describe('image', () => {
  checkLesson('image', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: 25 in the pot on the river, and the kings beat a pair of 8s
    const ex = LESSON.example!;
    expect(tableOf(ex.hand!)).toMatchObject({ pot: 25, toCall: 0 });
    expect(winner('Kh Jd', '9c 8c', ex.board!.join(' '))).toBe('a');
    // every question: 29 in the pot on the river, one other player
    for (const q of [q1, q2, q3, q4]) {
      expect(tableOf(q.hand!)).toMatchObject({ pot: 29, toCall: 0 });
      expect(tableOf(q.hand!).live).toEqual(['BB', 'CO']);
    }
    // question 1: jack high loses to a pair of 9s
    expect(nameOfHand(holds(q1))).toMatch(/high/i);
    expect(winner('Jh Th', '9c 8c', q1.board!.join(' '))).toBe('b');
    near(20 / (29 + 20), 0.41);
    // question 2: the spade draw missed, and a small pair wins
    expect(nameOfHand(holds(q2))).toMatch(/high/i);
    expect(q2.board!.filter((c) => c[1] === 's')).toHaveLength(2);
    expect(winner('Qs Js', '4c 4h', q2.board!.join(' '))).toBe('b');
    // question 3: three jacks beat a king and a pair of 8s, and 22 is about three quarters of 29
    expect(nameOfHand(holds(q3))).toMatch(/three/i);
    for (const h of ['Ks Qc', '9c 8c']) expect(winner('Jc Jh', h, q3.board!.join(' '))).toBe('a');
    near(22 / 29, 0.75, 0.01);
    // question 4: the diamond draw missed, and no pair loses to any pair
    expect(nameOfHand(holds(q4))).toMatch(/high/i);
    expect(winner('7d 6d', '4c 2h', q4.board!.join(' '))).toBe('b');
    // card 1: 12 to win 24 has to work 1 time in 3
    expect(MORE[0].pay).toEqual([24, 12, 'It']);
    near(12 / (24 + 12), 1 / 3);
    // card 2: a bet of 6, and the 7-6 has missed the flop
    expect(tableOf(MORE[1].hand!)).toMatchObject({ pot: 13, toCall: 0 });
    near(6 / 13, 0.5, 0.05);
    expect(nameOfHand('7h 6h Kc 9s 4d')).toMatch(/high/i);
  });
});
