import { describe, expect, it } from 'vitest';
import { critiqueOf, tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, equityOf, near, nextCards, score, winner } from './check';
import { LESSON, MORE } from './delayed';

describe('delayed', () => {
  checkLesson('delayed', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot];
    // the example: a pot of 13, a bet of 7, kings ahead of pairs of 7s and 5s
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 13, toCall: 0 });
    for (const worse of ['7c 6c', '5d 4d']) expect(winner('Kd Th', worse, 'Ks 7h 2d 5c')).toBe('a');
    // question 1: 7 is about half of 13, 30 is more than twice the pot, queens beat the lower pairs
    expect(tableOf(q1).pot).toBe(13);
    expect(30).toBeGreaterThan(2 * 13);
    for (const worse of ['7s 6s', '4s 3h']) expect(winner('Qd 9s', worse, 'Qc 6h 3s 2d')).toBe('a');
    // question 2: J-10 has no pair and loses to a lone 2; a J or a 10 gives a pair above the board
    expect(tableOf(q2.hand!).pot).toBe(13);
    expect(winner('Jd Tc', '9d 2d', '8s 5h 2c 4d')).toBe('b');
    expect(nextCards('Jd Tc 8s 5h 2c 4d', (c) => c[0] === 'J' || c[0] === 'T')).toHaveLength(6);
    // question 3: jack high, and behind an ace
    expect(tableOf(q3.hand!).pot).toBe(13);
    expect(score('Jh Th 7c 4d 2s Ah')).toBeLessThan(score('3c 2d 7c 4d 2s Ah'));
    expect(equityOf('Jh Th', ['A8', 'A9', 'AT'], '7c 4d 2s Ah')).toBeLessThan(0.1);
    // card 1: a bet of 7 into 13 needs 35 folds in 100
    near(7 / (13 + 7), 0.35);
    // card 2: a board with three suits and no two cards close enough for an open straight draw
    expect(new Set(MORE[1].board!.map((c) => c[1])).size).toBe(3);
  });
  it('the critique marks a flop check with a good pair as too passive (the lesson teaches that it is fine)', () => {
    const flop: HandSpot = { kind: 'hand', ask: '', pos: 'CO', hole: ['Kc', '9c'], board: ['Kh', '7s', '2d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [] };
    expect(critiqueOf(flop, 'checks').g).toBe('blue');
  });
});
