import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, winner } from './check';
import { LESSON, MORE } from './mixed';

/** A call on average: `q` of the time it wins the pot with their bet in it, else it loses the price. A fold is worth 0. */
const call = (pot: number, toCall: number, q: number) => q * pot - (1 - q) * toCall;

describe('mixed', () => {
  checkLesson('mixed', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the river of the example: 15 into 30
    const river = tableOf(LESSON.example!.hand!);
    expect(river).toMatchObject({ pot: 45, toCall: 15 });
    expect(call(45, 15, 1 / 4)).toBe(0);
    expect(45 - 3 * 15).toBe(0);
    // a bet of the full pot: 1 bluff in 3
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 50, toCall: 25 });
    expect(50 - 2 * 25).toBe(0);
    expect(call(50, 25, 1 / 3)).toBeCloseTo(0);
    for (const q of [q2, q3, q4]) expect(tableOf(q.hand!)).toMatchObject({ pot: 45, toCall: 15 });
    expect(MORE[0].pay).toEqual([45, 15]);
    // 1 in 10, 1 in 4 and 1 in 2
    expect(call(45, 15, 1 / 10)).toBeCloseTo(-9);
    expect(call(45, 15, 1 / 2)).toBe(15);
    // the cue: a red king calls, and the suit does not matter, because the flop and the turn are four suits
    expect(LESSON.example!.hole![0]).toBe('Kd');
    const b = LESSON.example!.board!;
    expect(new Set(b.slice(0, 4).map((c) => c[1])).size).toBe(4);
    // the hands named as value beat the pair, and the missed draws lose to it
    expect(winner('Kd Jc', 'Ah Ac', b.join(' '))).toBe('b');
    expect(winner('Kd Jc', 'Tc 9c', b.join(' '))).toBe('a');
    // question 2: two pair beats the queens
    expect(winner('Qh Jd', '8d 5d', q2.board!.join(' '))).toBe('b');
    // question 4: the hearts missed
    expect(q4.board!.filter((c) => c[1] === 'h')).toHaveLength(2);
  });
});
