import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, equityOf, near, nextCards, score, winner } from './check';
import { LESSON, MORE } from './maniacplan';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('maniacplan', () => {
  checkLesson('maniacplan', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: the last call of 60 makes 100 chips put in with one pair
    const h = LESSON.example!.hand!;
    expect(tableOf(h)).toMatchObject({ pot: 143, toCall: 60 });
    expect(6 + 10 + 24 + 60).toBe(100);
    expect(price(h)).toBeLessThan(0.3);
    // question 1: 10 into 15, a middle pair is ahead of nothing and behind a king
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 25, toCall: 10 });
    near(price(q1.hand!), 0.29);
    expect(winner('Ad 8d', 'Qh Jh', 'Kc 8s 3h')).toBe('a');
    expect(winner('Ad 8d', 'Kh 5s', 'Kc 8s 3h')).toBe('b');
    expect(equityOf('Ad 8d', ['QJ', 'JT', 'T9', '65', '54', 'Q9', 'K5', 'KT'], 'Kc 8s 3h')).toBeGreaterThan(0.5);
    // question 2: three 7s
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 27, toCall: 12 });
    expect(score('7h 7s Kd 7c 2h')).toBeGreaterThan(score('Ac Ks Kd 7c 2h'));
    expect(equityOf('7h 7s', ['AK', 'KQ', 'QJ', 'AQ', 'JT', '65'], 'Kd 7c 2h')).toBeGreaterThan(0.85);
    // question 3: risk 35 to win 25
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 25, toCall: 10 });
    near(35 / (35 + 25), 0.58);
    expect(nextCards('6h 5h Qs 9d 2c', (c) => score(`6h 5h Qs 9d 2c ${c}`) >= score('3c 4d 5h 6s 7d 9c'))).toEqual([]);
    // question 4: the quiet raise, and A-10 is behind two pair and better
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 80, toCall: 45 });
    expect(tableOf(q4.hand!).live).toContain('HJ');
    expect(equityOf('Ac Tc', ['T8', '88', '44', 'TT'], 'Th 8s 4d')).toBeLessThan(0.2);
    // card 1: 10 into 15, a pot of 35 after the call
    expect(15 + 10 + 10).toBe(35);
    near(10 / 35, 0.29);
    // card 2: top pair against weak cards
    expect(tableOf(MORE[1].hand!)).toMatchObject({ pot: 49, toCall: 20 });
    expect(winner('Ad Ts', 'Kh Jh', 'Ah 9c 4d 2s')).toBe('a');
  });
});
