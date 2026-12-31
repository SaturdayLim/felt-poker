import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, nameOfHand, near, nextCards, winner } from './check';
import { LESSON, MORE } from './raiserlast';

describe('raiserlast', () => {
  checkLesson('raiserlast', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot, HandSpot];
    // the example: 4 into 13 on the flop, then 14 into 21 on the river with a flush
    const ex = LESSON.example!;
    expect(tableOf(ex.hand!).pot).toBe(21);
    expect(tableOf({ ...ex.hand!, acts: [ex.hand!.acts[0], ['BB checks']] }).pot).toBe(13);
    expect(nextCards('8h 7h Kh 9h 2c', (c) => c[1] === 'h')).toContain('4h');
    expect(nameOfHand('8h 7h Kh 9h 2c 3s')).not.toMatch(/pair|flush|straight/i);
    expect(nameOfHand('8h 7h Kh 9h 2c 3s 4h')).toMatch(/flush/i);
    expect(winner('8h 7h', 'Kc Qd', 'Kh 9h 2c 3s 4h')).toBe('a');
    // question 1: three 10s, a pot of 13, 9 is about two thirds; spades, 7s and 8s can pass the set
    expect(tableOf(q1).pot).toBe(13);
    near(9 / 13, 2 / 3, 0.03);
    expect(winner('Th Tc', 'As 2s', 'Ts 9s 6d 3s 4h')).toBe('b');
    expect(winner('Th Tc', '8h 7h', 'Ts 9s 6d 2c 3h')).toBe('b');
    expect(winner('Th Tc', 'Jh 8h', 'Ts 9s 6d 7c 3h')).toBe('b');
    // question 2: 13 in the pot; 4 needs folds 4 in 17, 13 needs half
    expect(tableOf(q2.hand!).pot).toBe(13);
    near(4 / 17, 0.25, 0.02);
    expect(13 / 26).toBe(0.5);
    expect(nameOfHand('Jd Ts Qh Qc 4s')).toMatch(/pair/i);
    // two queens are left in 47 cards, so a random hand holds one less than 1 time in 10
    expect(1 - choose(45, 2) / choose(47, 2)).toBeLessThan(0.1);
    // question 3: 21 in the pot, 190 behind, and a diamond on the river about 1 time in 5
    expect(tableOf(q3.hand!).pot).toBe(21);
    expect(200 - 6 - 4).toBe(190);
    near(nextCards('Ad 7d Kd 9d 4s 2c', (c) => c[1] === 'd').length / 46, 0.2, 0.01);
    expect(equityOf('Ad 7d', ['KK', '99', '44', 'K9', 'AK'], 'Kd 9d 4s 2c')).toBeLessThan(0.5);
    // question 4: 21 in the pot; a king or a jack wins, a 4, a 2 and a miss lose
    expect(tableOf(q4).pot).toBe(21);
    for (const h of ['Kc Ts', 'Jc Ts']) expect(winner('9c 8c', h, 'Kd 8h 4s 2c Jd')).toBe('b');
    for (const h of ['Ac 4c', 'Ac 2d', 'Qd Td']) expect(winner('9c 8c', h, 'Kd 8h 4s 2c Jd')).toBe('a');
    // card 1: the pot after three called bets, and after one small one
    expect(MORE[0].sum!.reduce((a, [, v]) => a + v, 0)).toBe(149);
    expect(13 + 2 * 8 + 2 * 20 + 2 * 40).toBe(149);
    expect(13 + 2 * 4).toBe(21);
    // card 2: second pair under a queen
    expect(tableOf(MORE[1].hand!).pot).toBe(21);
    expect(winner('As 8s', 'Qc Js', 'Qd 8c 3h 2s 5d')).toBe('b');
  });
});
