import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, icm, near, ways } from './check';
import { LESSON, MORE } from './winheadsup';

const R = '23456789TJQKA';
const pairs = (from: string) => [...R.slice(R.indexOf(from))].map((x) => x + x);
const aces = [...R.slice(0, 12)].map((r) => `A${r}`), kings = [...R.slice(0, 11)].map((r) => `K${r}`);
/** A BTN who goes all-in with many hands, a BB who calls with about 1 hand in 3, and a BTN who waits for big hands. */
const WIDE = [...pairs('2'), ...aces, ...kings, 'QJ', 'QT', 'Q9', 'Q8', 'JT', 'J9', 'T9', 'Q7s', 'Q6s', 'Q5s', 'J8s', 'T8s', '98s', '87s'];
const CALLS = [...pairs('2'), ...aces, 'KQ', 'KJ', 'KT', 'K9', 'K8', 'K7', 'K6s', 'K5s', 'QJ', 'QT', 'Q9s', 'JTs'];
const ANY = [...R].flatMap((a, i) => [...R].slice(0, i + 1).map((b) => a + b));
const TIGHT = [...pairs('7'), 'AK', 'AQ', 'AJ', 'AT'];
/** Chips that an all-in for 16 wins over a fold, against a BB who calls with CALLS. */
const gain = (h: string, calls = CALLS) => {
  const q = calls.reduce((t, x) => t + ways(x, h), 0) / choose(50, 2);
  return (1 - q) * 3 + q * (equityOf(h, calls, '', 20000) * 32 - 15);
};

describe('winheadsup', () => {
  checkLesson('winheadsup', LESSON, MORE);
  it('the prize figures are right', () => {
    // two players, prizes 50 and 30: a quarter of the chips is 30 + a quarter of 20
    near(icm([16, 48], [50, 30])[0], 35);
    // an even all-in is worth the same: double to 40, or take second prize
    near((icm([32, 32], [50, 30])[0] + 30) / 2, 35);
    // question 4: three players, the same flip against the big stack loses money
    const now = icm([16, 16, 32], [50, 30, 20])[0], won = icm([32, 16, 16], [50, 30, 20])[0];
    near(now, 31, 0.5);
    near(won, 38, 0.5);
    expect((won + 20) / 2).toBeLessThan(now);
  });
  it('the chip figures are right', () => {
    const [, q2, q3] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot];
    expect(16 / 2).toBe(8);
    expect(tableOf(LESSON.example!.hand!).pot).toBe(3);
    for (const s of [q2, q3]) expect(tableOf(s.hand!)).toMatchObject({ pot: 18, toCall: 14 });
    near(14 / 32, 0.44);
    // card 2: the BB calls about 1 hand in 3, folds about 7 in 10, and Q-9 wins about 36 in 100 after a call
    const q = CALLS.reduce((t, x) => t + ways(x), 0) / choose(52, 2);
    near(q, 1 / 3, 0.03);
    near(1 - q, 0.69, 0.01);
    near(equityOf('Qd 9c', CALLS, '', 20000), 0.36, 0.01);
  });
  it('the hands named are right', () => {
    // going all-in beats folding: the weakest pair, ace, king and Q-9, then the example and question 1
    for (const h of ['2h 2d', 'Ah 2d', 'Kh 2d', 'Qh 9d', 'Kd 6c', 'Ad 4c']) expect(gain(h), h).toBeGreaterThan(0.5);
    // the calls against a wide BTN, and A-4 against any two cards
    for (const h of ['2h 2d', 'Ah 2d', 'Kh Td']) expect(equityOf(h, WIDE, '', 20000), h).toBeGreaterThan(14 / 32 + 0.025);
    expect(equityOf('Ad 4c', ANY, '', 20000)).toBeGreaterThan(0.53);
    // against big hands only: K-8, and the weaker hands of card 3, are far under the price
    near(equityOf('Ks 8h', TIGHT, '', 20000), 0.3, 0.02);
    for (const h of ['Ah 2d', 'Kh Td']) expect(equityOf(h, TIGHT), h).toBeLessThan(0.4);
    // a BB who calls a lot (WIDE): 7-3 now loses against a fold, while Q-9 and the weakest king still gain
    expect(gain('7d 3c', WIDE)).toBeLessThan(-0.3);
    for (const h of ['Qd 9c', 'Kd 2c']) expect(gain(h, WIDE), h).toBeGreaterThan(0.3);
  }, 120000);
});
