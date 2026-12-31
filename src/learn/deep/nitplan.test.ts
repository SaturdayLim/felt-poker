import { describe, expect, it } from 'vitest';
import { critiqueOf, tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near, winner } from './check';
import { LESSON, MORE } from './nitplan';

describe('nitplan', () => {
  checkLesson('nitplan', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, HandSpot, ChoiceSpot, ChoiceSpot];
    // the example: 6 into 13, and two cards of different values miss about 2 flops in 3
    expect(tableOf(LESSON.example!.hand!).pot).toBe(13);
    near(choose(44, 3) / choose(50, 3), 2 / 3, 0.02);
    // question 1: a raise of 6 to win the 3 in the blinds needs 2 folds in 3
    expect(tableOf(q1.hand!).pot).toBe(3);
    near(6 / 9, 2 / 3);
    // question 2: the same seat
    expect(tableOf(q2).pot).toBe(3);
    // question 3: the pot is 25 on the turn, and 19 is about three quarters of it
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 25, toCall: 0 });
    near(19 / 25, 0.75, 0.02);
    near(19 / (25 + 19), 0.43);
    for (const h of ['7c 6c', '3s 3d']) expect(winner('Qc Jc', h, 'Kh 7d 2s 4h 9c'), h).toBe('b');
    expect(200 - 6 - 6).toBe(188);
    // question 4: 50 to call, and the hands that raise are far ahead
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 121, toCall: 50 });
    expect(equityOf('Ad Kc', ['88', '66', '44', 'K8s', 'K6s'], 'Ks 8d 4h 6c')).toBeLessThan(0.15);
    // first card: two blinds that fold 85 times in 100 each, against the 67 that the raise needs
    near(0.85 * 0.85, 0.72);
    expect(0.72 * 3 - 0.28 * 6).toBeGreaterThan(0);
    // second card: 6 into 13 needs 32 folds in 100, and 12 chips are in
    const h = MORE[1].hand!;
    expect(tableOf({ ...h, acts: [h.acts[0], ['BB checks']] }).pot).toBe(13);
    near(6 / 19, 0.32);
    expect(tableOf(h)).toMatchObject({ pot: 41, toCall: 16, put: 6 });
  });
  it('the critique grades the word questions as noted', () => {
    const [q1, , q3, q4] = LESSON.spots as [ChoiceSpot, HandSpot, ChoiceSpot, ChoiceSpot];
    const as = (s: ChoiceSpot) => ({ kind: 'hand', ask: s.ask, hole: s.hole!, board: s.board, ...s.hand!, read: { pos: 'BB', is: 'folder' }, options: [] }) as HandSpot;
    expect(critiqueOf(as(q1), 'raises to 6').g).toBe('red');
    expect(critiqueOf(as(q3), 'bets 19').g).toBe('green');
    expect(critiqueOf(as(q4), 'folds').g).toBe('blue');
  });
});
