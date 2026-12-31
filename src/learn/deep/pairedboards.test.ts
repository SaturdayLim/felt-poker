import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, nameOfHand, near, nextCards, winner } from './check';
import { LESSON, MORE } from './pairedboards';

/** The chance that two random cards from `n` unseen cards hold at least one of `k` cards. */
const hit = (n: number, k: number) => 1 - choose(n - k, 2) / choose(n, 2);
const matches = (seen: string, board: string) => nextCards(seen, (c) => board.split(' ').some((b) => b[0] === c[0])).length;

describe('pairedboards', () => {
  checkLesson('pairedboards', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: 4 into 13, and two random cards with no king and no 7
    expect(tableOf(LESSON.example!.hand!).pot).toBe(13);
    near(4 / (13 + 4), 0.24);
    expect(matches('Ah Qd Ks 7d 7c', 'Ks 7d 7c')).toBe(5);
    near(1 - hit(47, 5), 0.8);
    // only two 7s are left
    expect(nextCards('Ks 7d 7c', (c) => c[0] === '7')).toHaveLength(2);
    // the first card: nine cards match K-8-7 and five match K-7-7
    expect(matches('Ks 8d 7c', 'Ks 8d 7c')).toBe(9);
    expect(matches('Ks 7d 7c', 'Ks 7d 7c')).toBe(5);
    near(hit(49, 9), MORE[0].bars![0].v);
    near(hit(49, 5), MORE[0].bars![1].v);
    // the second card: 10-10 goes from behind to ahead
    expect(winner('9h 8h', 'Th Ts', '9c 8d 3s')).toBe('a');
    expect(winner('9h 8h', 'Th Ts', '9c 8d 3s 3h')).toBe('b');
    expect(nameOfHand('9h 8h 9c 8d 3s 3h')).toBe('Two Pair');
    expect(winner('9h 8h', 'Ad 3c', '9c 8d 3s 3h')).toBe('b');
    // the third card: 16 is 12 more into 33, and 8-8 is far behind the 9s, 5s and big pairs that raise
    expect(tableOf(MORE[2].hand!)).toMatchObject({ pot: 33, toCall: 12 });
    for (const h of ['Ah 9d', 'Th 9s', 'Ah 5h']) expect(winner('8s 8c', h, '5s 5d 9h')).toBe('b');
    expect(equityOf('8s 8c', ['A9', 'K9', 'Q9', 'T9', 'A5', '65', 'TT', 'JJ'], '5s 5d 9h')).toBeLessThan(0.15);
    // question 1: only the 3-3 goes from behind the flush to ahead of it
    const flush = q1.hole!.join(' '), end = q1.board!.join(' '), turn = q1.board!.slice(0, 4).join(' ');
    expect(nameOfHand(`${flush} ${turn}`)).toBe('Flush');
    expect(winner(flush, '3s 3d', turn)).toBe('a');
    expect(winner(flush, '3s 3d', end)).toBe('b');
    expect(nameOfHand(`3s 3d ${end}`)).toBe('Full House');
    expect(winner(flush, '8s 7c', end)).toBe('a');
    expect(winner(flush, 'Ks Qd', end)).toBe('a');
    // question 2: 12 to call, two cards save the 10s, and the hands that raise are far ahead
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 33, toCall: 12 });
    expect(nextCards('Th Tc Ks 7d 7c', (c) => c[0] === 'T')).toHaveLength(2);
    expect(winner('Th Tc', 'As 7h', 'Ks 7d 7c')).toBe('b');
    expect(winner('Th Tc', 'Kh Qd', 'Ks 7d 7c')).toBe('b');
    expect(equityOf('Th Tc', ['A7', '87', '76', 'K7', 'KQ', 'KJ'], 'Ks 7d 7c')).toBeLessThan(0.15);
    // question 3: against a player who raises with many weak hands the jacks are well ahead
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 33, toCall: 12 });
    expect(equityOf('Jh Jd', ['A6', '76', 'A9', 'T9', 'T8', '87', 'KQ', 'AK', 'A4'], '9s 6c 6h')).toBeGreaterThan(0.6);
  });
});
