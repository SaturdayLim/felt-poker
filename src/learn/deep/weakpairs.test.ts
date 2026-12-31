import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, equityOf, near, nextCards, winner } from './check';
import { LESSON, MORE } from './weakpairs';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('weakpairs', () => {
  checkLesson('weakpairs', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, HandSpot, ChoiceSpot, ChoiceSpot];
    // a small pocket pair below the board: 2 cards of 47 improve it
    expect(nextCards('8s 8c Kh 6d 2c', (c) => c[0] === '8')).toHaveLength(2);
    near(2 / 47, 1 / 24, 0.002);
    // question 1: 40 is about three times the pot of 13
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 13, toCall: 0 });
    near(40 / 13, 3, 0.1);
    expect(winner('8s 8c', 'Ah Qd', 'Kh 6d 2c')).toBe('a');
    expect(winner('8s 8c', 'Kd 9s', 'Kh 6d 2c')).toBe('b');
    // question 2: 6 into 13, so 6 for a pot of 25; the 8s beat a missed hand and lose to a queen
    expect(tableOf(q2)).toMatchObject({ pot: 19, toCall: 6 });
    expect(19 + 6).toBe(25);
    expect(winner('9d 8d', 'Ac Kh', 'Qs 8h 3c')).toBe('a');
    expect(winner('9d 8d', 'Ac Qh', 'Qs 8h 3c')).toBe('b');
    // question 3: 18 into 25, and the 10s are far behind the hands that bet twice
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 43, toCall: 18 });
    near(price(q3.hand!), 0.3);
    expect(equityOf('Th 9h', ['AK', 'KQ', 'KJ', 'KT', '44', 'AA'], 'Kc Td 4h 2s')).toBeLessThan(0.2);
    // question 4: 12 into 25; against a player who bets with nothing the jacks are often ahead
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 37, toCall: 12 });
    expect(equityOf('Jc Tc', ['KQ', 'KT', 'Q9', '98', 'AK', 'AQ'], 'Ah Jd 6s 3c')).toBeGreaterThan(price(q4.hand!));
    // the example: one bet of 6 into 13
    expect(winner('Ts 9s', 'Qc Jc', 'Kd 9h 4s 2c 7d')).toBe('a');
    // card 1: the 7 beats Q-J and loses to a king
    expect(winner('Ah 7c', 'Qh Jd', 'Kc 7s 2d')).toBe('a');
    expect(winner('Ah 7c', 'Ks Td', 'Kc 7s 2d')).toBe('b');
    // card 2: the 7s beat a missed hand on the river
    expect(winner('7h 7d', 'Ac Qd', 'Kc 9s 4d 2h Jc')).toBe('a');
  });
});
