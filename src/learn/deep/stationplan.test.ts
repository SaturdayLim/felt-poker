import { describe, expect, it } from 'vitest';
import { tableOf, type HandSpot } from '../spots';
import { checkLesson, equityOf, nameOfHand, near, nextCards, score, winner } from './check';
import { LESSON, MORE } from './stationplan';

describe('stationplan', () => {
  checkLesson('stationplan', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, HandSpot, HandSpot, HandSpot];
    // the example: 16 into 23 is about two thirds, and the hands named are behind
    expect(tableOf(LESSON.example!.hand!).pot).toBe(23);
    near(16 / 23, 2 / 3, 0.04);
    for (const h of ['Qs Tc', '7s 8s', 'Kh 2h']) expect(winner('Ac Qd', h, 'Qh 7h 3s'), h).toBe('a');
    expect(equityOf('Ac Qd', ['Kh 2h'], 'Qh 7h 3s')).toBeGreaterThan(0.5);
    // question 1: they called 2, and A-J of one suit is ahead of a wide range
    expect(tableOf(q1)).toMatchObject({ pot: 5, toCall: 2 });
    expect(equityOf('Ah Jh', ['A9', 'A5', 'KJ', 'JT', 'QT', '98', '76', 'K5', '55'])).toBeGreaterThan(0.6);
    // question 2: 32 into 49 is about two thirds, 100 about twice the pot
    expect(tableOf(q2).pot).toBe(49);
    near(32 / 49, 2 / 3, 0.02);
    near(100 / 49, 2, 0.05);
    for (const h of ['Ks Ts', 'Ah 8h']) expect(winner('Kh Jc', h, 'Kd 8s 4c 2h 9d'), h).toBe('a');
    // question 3: no pair, and nothing one card short
    expect(tableOf(q3).pot).toBe(21);
    expect(nameOfHand('Jc Tc Kh 7d 2s')).toBe(nameOfHand('Ac Kd Qh 9s 7d'));
    expect(nextCards('Jc Tc Kh 7d 2s', (c) => score(`Jc Tc Kh 7d 2s ${c}`) >= score('3c 4d 5h 6s 7d 9c'))).toEqual([]);
    // question 4: 30 more into 53, and A-J is far behind the hands that do this
    expect(tableOf(q4)).toMatchObject({ pot: 53, toCall: 30 });
    near(30 / (53 + 30), 0.36);
    expect(equityOf('As Jd', ['AA', 'KK', 'QQ', 'JJ', 'AK'])).toBeLessThan(0.3);
    // card 1: a bet of 10 into 20 needs 1 fold in 3, and ten tries at 1 fold in 10 lose 70
    near(10 / (20 + 10), MORE[0].bars![0].v);
    expect(1 * 20 - 9 * 10).toBe(-70);
    // card 2: 135 in the pot, after bets of 16 and 40
    expect(tableOf(MORE[1].hand!).pot).toBe(135);
    near(90 / 135, 2 / 3);
    expect(200 - 10 - 16 - 40).toBe(134);
    expect(23 + 16 * 2 + 40 * 2).toBe(135);
    for (const h of ['Ks Qs', 'Ah 9h']) expect(winner('Ad Kc', h, 'Kh 9s 4c 6h 2d'), h).toBe('a');
  });
});
