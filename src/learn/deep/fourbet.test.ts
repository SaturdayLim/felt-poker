import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways } from './check';
import { LESSON, MORE } from './fourbet';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
/* What a player can be all-in with: examples, not measured. */
const TOP = ['AA', 'KK'], CAREFUL = ['AA', 'KK', 'QQ', 'AK'], LOOSE = ['AA', 'KK', 'QQ', 'JJ', 'TT', 'AK', 'AQ'];
const N = 40000, about = (a: number, b: number) => near(a, b, 0.0091);

describe('fourbet', () => {
  checkLesson('fourbet', LESSON, MORE);
  it('the pots and prices are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // question 1: 194 more into a pot of 27
    expect(tableOf(q1)).toMatchObject({ pot: 27, toCall: 12, put: 6 });
    expect(200 - 6).toBe(194);
    // question 2: 24 to call, 18 already in, 182 behind
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 63, toCall: 24, put: 18 });
    // questions 3 and 4: 158 to win 245, a pot of 403
    for (const q of [q3, q4]) expect(tableOf(q.hand!)).toMatchObject({ pot: 245, toCall: 158, put: 42 });
    near(price(q3.hand!), 0.39);
    expect(245 + 158).toBe(403);
    // the third card: 100 chips each
    expect(3 + 42 + 100).toBe(145);
    expect(100 - 42).toBe(58);
    near(58 / (145 + 58), 0.29);
    expect(MORE[2].pay).toEqual([245, 158]);
    // aces: once in 221 hands
    expect(choose(52, 2) / choose(4, 2)).toBe(221);
  });
  it('the ways to hold a big pair are right', () => {
    for (const h of ['AA', 'KK']) { expect(ways(h)).toBe(6); expect(ways(h, 'As Kd')).toBe(3); }
  });
  it('the chances are right', () => {
    // A-K against the three examples
    about(equityOf('As Kd', TOP, '', N), 0.19);
    about(equityOf('As Kd', CAREFUL, '', N), 0.39);
    about(equityOf('As Kd', LOOSE, '', N), 0.49);
    // Q-Q: about the price against a careful player, well above it against a loose one, far below against the two top pairs
    about(equityOf('Qs Qh', CAREFUL, '', N), 0.395);
    about(equityOf('Qs Qh', LOOSE, '', N), 0.55);
    about(equityOf('Qs Qh', TOP, '', N), 0.18);
    // question 2: A-Q is behind each of the four hands, and behind the price of 24 to win 63
    for (const h of CAREFUL) expect(equityOf('Ad Qc', [h]), h).toBeLessThan(0.5);
    expect(equityOf('Ad Qc', CAREFUL, '', N)).toBeLessThan(24 / 87);
    // the example and question 1: nothing is ahead of A-A, and only A-A is ahead of K-K
    for (const h of ['KK', 'QQ', 'AK']) expect(equityOf('Ah Ad', [h]), h).toBeGreaterThan(0.5);
    expect(equityOf('Ks Kh', ['AA'])).toBeLessThan(0.25);
    for (const h of ['QQ', 'JJ', 'AK', 'AQ']) expect(equityOf('Ks Kh', [h]), h).toBeGreaterThan(0.5);
    // question 4: A-K is far ahead of A-Q
    expect(equityOf('As Kd', ['AQ'])).toBeGreaterThan(0.7);
  }, 120000);
});
