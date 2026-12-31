import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, equityOf, near, score, winner } from './check';
import { LESSON, MORE } from './secondbest';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('secondbest', () => {
  checkLesson('secondbest', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // 34 more from 40 chips and 194 more from 200, after a raise to 6
    expect([40 - 6, 200 - 6]).toEqual([34, 194]);
    expect(MORE[0].sum!.map((x) => x[1])).toEqual([34, 194]);
    // the example: a better side card beats A-6, and half of the 25 in the pot is about 12
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 25, toCall: 0 });
    expect(winner('Ad 6c', 'As Tc', 'Ah 9d 4s 2h Jc')).toBe('b');
    // question 1: all-in for the last 172, three times the pot of 57, 28 already in
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 229, toCall: 172 });
    expect(200 - 6 - 6 - 16).toBe(172);
    near(172 / 57, 3, 0.05);
    expect(winner('6s 5s', 'Qs 8s', 'Ks 9d 4s 2s Jd')).toBe('b');
    expect(equityOf('6s 5s', ['As Ts', 'As 8s', 'Qs Ts', 'Qs 8s', 'Ts 8s', '9h 9c'], 'Ks 9d 4s 2s Jd')).toBeLessThan(price(q1.hand!) - 0.15);
    // question 2: 34 is the rest of a 40 stack, and two pair is far ahead of the hands with a king and the big pairs
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 21, toCall: 8 });
    expect(40 - 6).toBe(34);
    expect(equityOf('5d 4d', ['AK', 'KQ', 'KJ', 'KT', 'QQ', 'AA'], 'Kh 5c 4s')).toBeGreaterThan(0.65);
    for (const p of ['6h 6c', 'Qh Qc']) expect(score('5d 4d Kh 5c 4s')).toBeGreaterThan(score(`${p} Kh 5c 4s`));
    // question 3: 194 to call for a pot of 489, the two higher straights, and 6 in so far
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 295, toCall: 194 });
    expect(tableOf(q3.hand!).live).toEqual(['BB', 'HJ', 'CO', 'BTN']);
    expect(295 + 194).toBe(489);
    for (const h of ['Jd Th', 'Td 6c']) expect(winner('6d 5h', h, '9h 8s 7c')).toBe('b');
    // a careful all-in: a higher straight or a set, and already a fold against this one player
    expect(equityOf('6d 5h', ['JT', 'T6s', '99', '88', '77'], '9h 8s 7c')).toBeLessThan(price(q3.hand!) - 0.07);
    // question 4: any higher flush beats a 6 high one, and nothing here beats the ace flush
    expect(winner('6h 3h', '8h 7h', 'Kh Jh 2h 9c 4d')).toBe('b');
    expect(winner('Ah 3h', 'Qh Th', 'Kh Jh 2h 9c 4d')).toBe('a');
    // card 2: the straight from 6 to 10, the two that beat it, and the worse hands that may raise
    const b = MORE[1].board!.join(' ');
    expect(tableOf(MORE[1].hand!)).toMatchObject({ pot: 91, toCall: 34 });
    for (const h of ['Js 7c', 'Qs Jc']) expect(winner('7h 6h', h, b)).toBe('b');
    for (const h of ['9s 9c', 'Ts 9c']) expect(winner('7h 6h', h, b)).toBe('a');
  });
});
