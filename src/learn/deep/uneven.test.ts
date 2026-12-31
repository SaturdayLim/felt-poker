import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, equityOf, near, score, winner } from './check';
import { LESSON, MORE } from './uneven';

describe('uneven', () => {
  checkLesson('uneven', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: three players for 20 each and the SB chip, so the side pot is empty; the missed draw loses to a mere ace
    expect(tableOf(LESSON.example!.hand!).pot).toBe(3 * 20 + 1);
    expect(score('8h 7h Kh 9h 3c 2s Qd')).toBeLessThan(score('Ac 4d Kh 9h 3c 2s Qd'));
    // question 1: 200 and 120, a 50 all-in, so 70 more against the BB and 80 that nobody can call
    expect(tableOf(q1.hand!)).toMatchObject({ toCall: 49 });
    expect([...tableOf(q1.hand!).live].sort()).toEqual(['BB', 'HJ', 'SB']);
    expect([Math.min(200, Math.max(50, 120)), 120 - 50, 200 - 120]).toEqual([120, 70, 80]);
    // question 2: an empty side pot, and the missed draw
    expect(tableOf(q2.hand!).pot).toBe(3 * 40 + 1);
    expect(winner('Jc Tc', '8s 8d', 'Ac 7c 3d 9s 2h')).toBe('b');
    // question 3: main pot 31, side pot 60
    expect(tableOf(q3.hand!).pot).toBe(31 + 60);
    expect([3 * 10 + 1, 2 * (40 - 10)]).toEqual([31, 60]);
    // question 4: three 9s, 180 behind into a pot of 61
    expect(tableOf(q4.hand!).pot).toBe(61);
    expect(200 - 20).toBe(180);
    expect(winner('9c 9h', 'Kc Qh', 'Kd 9d 4s')).toBe('a');
    // card 1: two pots from 30 all-in and 80 each
    expect([3 * 30, 2 * (80 - 30)]).toEqual([90, 100]);
    expect(MORE[0].sum!.map((x) => x[1])).toEqual([90, 100]);
    // card 2: the missed draw
    expect(winner('6s 5s', '7h 8d', 'As Ts 4d Jc 2h')).toBe('b');
    // card 3: K-Q against 8-8 on this flop wins about 1 time in 4
    near(equityOf('Kc Qd', ['8h 8c'], '7d 4s 2c'), 0.25, 0.025);
  });
});
