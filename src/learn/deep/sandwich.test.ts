import { describe, expect, it } from 'vitest';
import { tableOf, type HandSpot } from '../spots';
import { checkLesson, choose, near, nextCards, nameOfHand, score } from './check';
import { LESSON, MORE } from './sandwich';

const price = (h: Pick<HandSpot, 'pos' | 'acts' | 'seats'>) => { const t = tableOf(h); return t.toCall / (t.pot + t.toCall); };
const handOf = (i: number) => { const s = LESSON.spots[i]; return s.kind === 'choice' ? s.hand! : (s as HandSpot); };

describe('sandwich', () => {
  checkLesson('sandwich', LESSON, MORE);
  it('the figures are right', () => {
    // the example: 28% with two players behind
    const ex = LESSON.example!.hand!;
    expect(tableOf(ex)).toMatchObject({ pot: 41, toCall: 16 });
    near(price(ex), 0.28);
    expect(nameOfHand('Th 9h Kd 9c 4s')).toMatch(/pair/i);
    // question 2: three 7s, two diamonds
    expect(nameOfHand('7s 7c Qd 7d 4s')).toMatch(/three/i);
    // question 3: 18% to call, a heart 19% of the time
    const q3 = handOf(2);
    expect(tableOf(q3)).toMatchObject({ pot: 73, toCall: 16 });
    near(price(q3), 0.18);
    near(nextCards('Ah 5h Kh 9h 3c', (c) => c[1] === 'h').length / 47, 0.19);
    // question 4: 22% to call, and the pair of 9s beats two high cards
    near(price(handOf(3)), 0.22);
    expect(score('9d 8d Qs 9c 4h')).toBeGreaterThan(score('Ac Kd Qs 9c 4h'));
    // part 1: the raise to 48
    expect(48 - 16).toBe(32);
    // part 2: at least one of 3 kings among the cards behind, from 47 unseen
    expect(nextCards('Th 9h Kd 9c 4s', (c) => c[0] === 'K')).toHaveLength(3);
    MORE[1].bars!.forEach((b, i) => near(1 - choose(44, 2 * (i + 1)) / choose(47, 2 * (i + 1)), b.v));
    near(MORE[1].bars![0].v, 1 / 8, 0.01);
    near(MORE[1].bars![2].v, 1 / 3, 0.01);
    // part 3: 28% on your own call, 18% with two more callers, a diamond 19%
    const h = MORE[2].hand!, t = tableOf(h);
    near(t.toCall / (t.pot + t.toCall), 0.28);
    near(t.toCall / (t.pot + 3 * t.toCall), 0.18);
    near(nextCards('Ad 4d Jd 7d 2s', (c) => c[1] === 'd').length / 47, 0.19);
  });
});
