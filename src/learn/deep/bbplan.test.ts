import { describe, expect, it } from 'vitest';
import { tableOf, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, nameOfHand, near, winner } from './check';
import { LESSON, MORE } from './bbplan';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('bbplan', () => {
  checkLesson('bbplan', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, HandSpot, HandSpot, HandSpot];
    // the example: 4 to call into 13 plus the bet, with the top pair and an ace
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 17, toCall: 4 });
    expect(nameOfHand('Ac 9c 9d 6h 2s')).toMatch(/pair/i);
    expect(winner('Ac 9c', 'Ah Kd', '9d 6h 2s 3c 4d')).toBe('a');
    // question 1: pay 4 for a pot of 21, about a third of the pot
    expect(tableOf(q1)).toMatchObject({ pot: 17, toCall: 4 });
    expect(tableOf(q1).pot + tableOf(q1).toCall).toBe(21);
    near(price(q1), 0.19);
    near(4 / 13, 1 / 3, 0.03);
    expect(equityOf('Jd 9d', ['AQ', 'AJ', 'QJ', 'AT'], 'Ks 9s 4c')).toBeGreaterThan(0.6);
    // question 2: a bet of the whole pot, and a pair of 8s is behind a queen or better
    expect(tableOf(q2)).toMatchObject({ pot: 26, toCall: 13 });
    expect(equityOf('Ts 8s', ['AQ', 'KQ', 'QJ', 'AA', 'KK'], 'Qd 8c 3h')).toBeLessThan(0.3);
    // question 3: only a set or a bigger two pair beats 9-7
    expect(tableOf(q3)).toMatchObject({ pot: 19, toCall: 6 });
    expect(nameOfHand('9c 7c 9h 7d 2s')).toMatch(/two pair/i);
    expect(equityOf('9c 7c', ['A9', 'K9', 'AA'], '9h 7d 2s')).toBeGreaterThan(0.7);
    // question 4: 7 is about half of 13, 30 is far more than the pot
    expect(tableOf(q4)).toMatchObject({ pot: 13, toCall: 0 });
    near(7 / 13, 0.5, 0.05);
    for (const other of ['Ah 6h', '9h 9s', 'Ad Kd']) expect(winner('Jh Tc', other, 'Jd 6s 2c 4h 8c'), other).toBe('a');
    // the pot-sized bet: a flush draw comes 9 times in 47, so it has to win about 29 more chips later, out of 181
    near(9 / 47, 0.19);
    near((13 * 38) / 9 - 26, 28.9, 0.05);
    expect(200 - 6 - 13).toBe(181);
    // card 1: two cards of different ranks miss the flop (6 of the 50 unseen cards pair them)
    near(choose(44, 3) / choose(50, 3), 2 / 3, 0.02);
    // card 2: the two prices
    near(4 / (13 + 4 + 4), 0.19);
    near(13 / (13 + 13 + 13), 0.33);
    expect([13 + 4 + 4, 13 + 13 + 13]).toEqual([21, 39]);
    // card 3: 7 into 13 with a pair of 10s
    expect(tableOf(MORE[2].hand!).pot).toBe(13);
    expect(nameOfHand('Qs Tc Ts 7d 3h 2c')).toMatch(/pair/i);
  });
});
