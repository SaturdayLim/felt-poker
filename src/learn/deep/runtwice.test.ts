import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, near, nextCards, winner } from './check';
import { LESSON, MORE } from './runtwice';

/** Two rivers with no card put back: the chance to win both, one and none with `n` outs among `left` cards. */
const two = (n: number, left: number) => ({ both: choose(n, 2) / choose(left, 2), one: (n * (left - n)) / choose(left, 2), none: choose(left - n, 2) / choose(left, 2) });
/** The river cards that win for `me`, and all the unseen ones. */
const outs = (me: string, them: string, board: string) => {
  const seen = `${me} ${them} ${board}`;
  return [nextCards(seen, (c) => winner(me, them, `${board} ${c}`) === 'a').length, nextCards(seen, () => true).length];
};

describe('runtwice', () => {
  checkLesson('runtwice', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: the pot is 200 after the call, each river for 100
    const t = tableOf(LESSON.example!.hand!);
    expect(t).toMatchObject({ pot: 131, toCall: 69 });
    expect(t.pot + t.toCall).toBe(200);
    expect(outs('Jh Th', 'As Kd', 'Kh 6h 2s 3c')).toEqual([9, 44]);
    expect(Math.round(200 * (35 / 44))).toBe(159);
    near(9 / 44, 0.2);
    const d = two(9, 44);
    near(d.none, 0.63); near(d.one, 0.33); near(d.both, 0.04);
    // the average is the same once and twice
    near(d.both + d.one / 2, 9 / 44, 1e-9);
    // card 2: a heart on the first river, none on the second
    expect(winner('As Kd', 'Jh Th', 'Kh 6h 2s 3c 9h')).toBe('b');
    expect(winner('As Kd', 'Jh Th', 'Kh 6h 2s 3c 7d')).toBe('a');
    expect(nextCards('As Kd Jh Th Kh 6h 2s 3c 9h', (c) => c[1] === 'h')).toHaveLength(8);
    expect(nextCards('As Kd Jh Th Kh 6h 2s 3c 9h', () => true)).toHaveLength(43);
    // question 1: a flush draw against an ace and a king
    expect(outs(q1.hole!.join(' '), 'As Kh', q1.board!.join(' '))).toEqual([9, 44]);
    // question 2: 9 spades, 4 in 100 to win both (20 once)
    expect(outs(q2.hole!.join(' '), 'Ah Kc', q2.board!.join(' '))).toEqual([9, 44]);
    near(two(9, 44).both, (9 / 44) * (8 / 43), 1e-9);
    // question 3: the flush beats three queens
    expect(winner(q3.hole!.join(' '), 'Ah Jh', q3.board!.join(' '))).toBe('b');
    // question 4: 2 jacks, 5 in 100 once, 9 in 100 to get something, 1 in 1000 to get all
    expect(outs(q4.hole!.join(' '), 'As Ah', q4.board!.join(' '))).toEqual([2, 44]);
    near(2 / 44, 0.05);
    const j = two(2, 44);
    near(1 - j.none, 0.09);
    near(j.both, 0.001, 0.0001);
  });
});
