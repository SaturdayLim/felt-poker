import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, nameOfHand, near, nextCards, winner } from './check';
import { LESSON, MORE } from './sets';

describe('sets', () => {
  checkLesson('sets', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // counting the bets: 13 in the pot, 194 behind, three pot bets
    expect(200 - 6).toBe(194);
    expect(tableOf(q2.hand!).pot).toBe(13);
    let pot = 13, put = 0;
    for (let i = 0; i < 3; i++) { put += pot; pot *= 3; }
    expect(put).toBe(169);
    // the example and the first card: 24, then 18 and 45 with one caller, then 131 into 150
    expect(tableOf(LESSON.example!.hand!).pot).toBe(24);
    near(18 / 24, 0.75);
    expect(24 + 2 * 18).toBe(60);
    near(45 / 60, 0.75);
    expect(60 + 2 * 45).toBe(150);
    expect(194 - 18 - 45).toBe(131);
    expect(MORE[0].sum!.reduce((a, [, v]) => a + v, 0)).toBe(194);
    expect(nameOfHand('7s 7d Qh 9h 7c')).toMatch(/three/i);
    // question 1
    expect(tableOf(q1).pot).toBe(24);
    expect(nameOfHand('4s 4c Td 8d 4h')).toMatch(/three/i);
    // question 2: one king is left, and 39 is three times the pot
    expect(nextCards('Ks Kd Kh 7c 2d', (c) => c[0] === 'K')).toHaveLength(1);
    expect(39).toBe(3 * 13);
    // question 3: 13 on the turn, 39 on the river
    expect(13 + 2 * 13).toBe(39);
    expect(13 + 39).toBe(52);
    expect(q3.sum!.reduce((a, [, v]) => a + v, 0)).toBe(52);
    // question 4: a pot bet, and one heart beats the set
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 62, toCall: 31 });
    expect(winner('Ts Td', '3h 3c', 'Tc 6h 2h Kh 4h')).toBe('b');
    // with 8-8 on the ace flop, three aces are left
    expect(nextCards('8s 8d Ah 8c 3d', (c) => c[0] === 'A')).toHaveLength(3);
    expect(nextCards('Ac Ad Ah 8c 3d', (c) => c[0] === 'A')).toHaveLength(1);
    // four hearts on the turn: 10 of 46 cards give a full house or four 9s
    const outs = nextCards('9s 9d 9h 6h 2h Kh', (c) => /full|four/i.test(nameOfHand(`9s 9d 9h 6h 2h Kh ${c}`)));
    expect(outs).toHaveLength(10);
    expect(52 - 6).toBe(46);
    near(10 / 46, 0.2, 0.02);
    expect(winner('9s 9d', 'Ah Qc', '9h 6h 2h Kh 3c')).toBe('b');
    // a third of the pot needs 20%, a pot bet 33%
    near((1 / 3) / (1 + 2 / 3), 0.2);
    near(1 / 3, 0.33);
  });
});
