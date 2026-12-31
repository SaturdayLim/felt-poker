import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, nameOfHand, near, nextCards, winner } from './check';
import { LESSON, MORE } from './secondbet';

describe('secondbet', () => {
  checkLesson('secondbet', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // every turn decision is made with 29 in the pot and nothing to call
    for (const h of [LESSON.example!.hand!, q1, q2.hand!, q3.hand!, q4.hand!, MORE[1].hand!]) expect(tableOf(h)).toMatchObject({ pot: 29, toCall: 0, live: ['BB', 'CO'] });
    // the example: four diamonds, and each diamond on the river makes a flush
    expect([...LESSON.example!.hole!, ...LESSON.example!.board!].filter((c) => c[1] === 'd')).toHaveLength(4);
    const diamonds = nextCards('Qd Jd 9d 6s 2c Ad', (c) => c[1] === 'd');
    expect(diamonds).toHaveLength(9);
    for (const c of diamonds) expect(nameOfHand(`Qd Jd 9d 6s 2c Ad ${c}`).toLowerCase()).toContain('flush');
    // question 1: 15 is about half of the pot, 60 about twice, and the kings beat the hands named
    near(15 / 29, 0.5, 0.03); near(60 / 29, 2, 0.1);
    for (const o of ['Qs Js', '7s 8s', 'Jh Js']) expect(winner('Kc Ks', o, 'Qh 7d 3c 2s 4d')).toBe('a');
    // question 2: twice the pot, the stack that is left, and the flush and straight that are now possible
    expect(29 * 2).toBe(58);
    expect(200 - 6 - 8).toBe(186);
    expect(nameOfHand('Kh 2h 9h 8h 3c 7h').toLowerCase()).toContain('flush');
    expect(nameOfHand('Js Td 9h 8h 3c 7h').toLowerCase()).toContain('straight');
    for (const o of ['Kh 2h', 'Js Td']) expect(winner('Ac Ad', o, '9h 8h 3c 7h 2s')).toBe('b');
    // question 3: a 9 has three of a kind, a king is ahead too, and 7-6 has no card that makes a straight or a flush
    expect(nameOfHand('As 9h Ks 9d 4h 9c').toLowerCase()).toContain('three');
    expect(nextCards('7c 6c Ks 9d 4h 9c', (c) => /straight|flush/i.test(nameOfHand(`7c 6c Ks 9d 4h 9c ${c}`)))).toEqual([]);
    // question 4: no pair, and no card that makes a straight or a flush
    expect(nameOfHand('6h 5h Ts 8c 2d Ac').toLowerCase()).toContain('high');
    expect(nextCards('6h 5h Ts 8c 2d Ac', (c) => /straight|flush/i.test(nameOfHand(`6h 5h Ts 8c 2d Ac ${c}`)))).toEqual([]);
    // card 1: the king is above the jack, and a second 7 gives a 7 three of a kind
    expect(winner('Ks Qd', 'Js Ts', 'Jh 7c 2d Kc 4s')).toBe('a');
    expect(nameOfHand('8s 7h Jh 7c 2d 7s').toLowerCase()).toContain('three');
    // card 2: the jacks with an ace beat the hands that can call
    for (const o of ['Js Ts', '7s 8s', '9s 9h']) expect(winner('Ac Jc', o, 'Jh 7c 2d 3s 4h')).toBe('a');
  });
});
