import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, near, nextCards, score } from './check';
import { LESSON, MORE } from './onesuit';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
/** The chance that at least one of `k` players with random cards holds two of the 10 cards left in the suit. */
const anyFlush = (k: number) => {
  let p = 0, all = 1, both = 1;
  for (let i = 1; i <= k; i++) {
    all *= choose(47 - 2 * (i - 1), 2); both *= choose(10 - 2 * (i - 1), 2);
    p += (i % 2 ? 1 : -1) * choose(k, i) * (both / all);
  }
  return p;
};

describe('onesuit', () => {
  checkLesson('onesuit', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: 4 into 13 is about a third, ace high only, and no other hand can make the ace flush
    expect(tableOf(LESSON.example!.hand!).pot).toBe(13);
    near(4 / 13, 1 / 3, 0.04);
    expect(score('As Qd Js 7s 3s 2s')).toBeGreaterThan(score('Ks Ts Js 7s 3s 2s'));
    // question 1: 6 into 19, 194 behind, and a fourth club by the river
    expect(tableOf(q1.hand!).pot).toBe(19);
    near(6 / 19, 1 / 3, 0.04);
    expect(200 - 6).toBe(194);
    expect(nextCards('6c 5c Kc 9c 3c', (c) => c[1] === 'c')).toHaveLength(8);
    near(1 - choose(39, 2) / choose(47, 2), 0.3, 0.02);
    expect(score('7c 2d Kc 9c 3c 4c')).toBeGreaterThan(score('6c 5c Kc 9c 3c 4c'));
    // question 2: a bet of the whole pot, and the higher diamonds beat 7-6
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 50, toCall: 25 });
    expect(nextCards('7d 6d Qd 9d 2d Kd', (c) => c[1] === 'd' && 'AJT8'.includes(c[0]))).toHaveLength(4);
    for (const d of ['Ad', 'Jd', 'Td', '8d']) expect(score(`${d} 2c Qd 9d 2d Kd`)).toBeGreaterThan(score('7d 6d Qd 9d 2d Kd'));
    // question 3: 26 to call, 10 put in so far, and top pair is far behind a flush
    expect(tableOf(q3.hand!)).toMatchObject({ toCall: 26, put: 4 });
    expect(6 + tableOf(q3.hand!).put).toBe(10);
    expect(equityOf('Kd Qc', ['As Js', 'Qs Js', 'Js Ts', '7s 6s'], 'Ks 8s 4s')).toBeLessThan(0.05);
    expect(equityOf('Kd Qc', ['88', '44'], 'Ks 8s 4s')).toBeLessThan(0.1);
    expect(200 - 10).toBe(190);
    // question 4: 4 for a pot of 21, 9 hearts in 47 cards, and 60 to win 17
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 17, toCall: 4 });
    near(price(q4.hand!), 0.19);
    near(nextCards('Ah Tc Qh 7h 2h', (c) => c[1] === 'h').length / 47, 0.19);
    // a flush already there, with no card of the suit in your hand
    near(anyFlush(1), 0.04); near(anyFlush(3), 0.12); near(anyFlush(5), 0.2);
    // the ace of clubs: 9 clubs left, two cards to come
    expect(nextCards('Ac Jd Tc 6c 2c', (c) => c[1] === 'c')).toHaveLength(9);
    near(1 - choose(38, 2) / choose(47, 2), 0.35);
    // the king flush loses only to the ace flush
    expect(score('Kc 3d Tc 6c 2c 4c')).toBeGreaterThan(score('Qc Jc Tc 6c 2c 4d'));
    expect(score('Ac 3d Tc 6c 2c 4c')).toBeGreaterThan(score('Kc 3d Tc 6c 2c 4c'));
    // 5-4 of spades: a higher spade wins when a fourth one comes
    expect(score('6s 2d Js 9s 2s 8s')).toBeGreaterThan(score('5s 4s Js 9s 2s 8s'));
  });
});
