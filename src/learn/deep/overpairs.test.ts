import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near, nextCards, ways } from './check';
import { LESSON, MORE } from './overpairs';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('overpairs', () => {
  checkLesson('overpairs', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, HandSpot, ChoiceSpot];
    // the example: 7 into 13 is about half
    expect(tableOf(LESSON.example!.hand!).pot).toBe(13);
    near(7 / 13, 0.5, 0.05);
    // question 1: a pot of 18, a bet of 14 is over two thirds, 194 chips behind
    expect(tableOf(q1.hand!).pot).toBe(18);
    expect(14 / 18).toBeGreaterThan(2 / 3);
    expect(200 - 6).toBe(194);
    // question 2: 24 put in, 176 left, 112 to call
    expect(tableOf(q2.hand!)).toMatchObject({ put: 18, toCall: 112 });
    expect(6 + tableOf(q2.hand!).put).toBe(24);
    expect(200 - 24).toBe(176);
    expect(tableOf(q2.hand!).live).toContain('CO');
    // two raises on this board: sets, two pair, straights and big draws (a worse pair seldom raises a raise)
    expect(equityOf('As Ac', ['99', '88', '66', '98s', 'T7s', '75s', 'Ah Kh', 'Qh Jh', 'Jh Th'], '9h 8h 6c')).toBeLessThan(price(q2.hand!));
    // question 3: a small bet of 5 into 15
    expect(tableOf(q3)).toMatchObject({ pot: 20, toCall: 5 });
    expect(equityOf('Qd Qc', ['KQ', 'KJ', 'KTs', 'A8s', '98s', '99', 'TT', 'AJ'], 'Ks 8c 3d')).toBeGreaterThan(price(q3) + 0.15);
    // question 4: 26 to win a pot of 81
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 55, toCall: 26 });
    expect(55 + 26).toBe(81);
    expect(equityOf('Kh Ks', ['AQ', 'KQ', 'QJ', 'QTs', '77', '22', 'Q7s', 'AA'], 'Qs 7d 2c')).toBeGreaterThan(price(q4.hand!) + 0.2);
    expect(equityOf('Kh Ks', ['AQ', 'KQ', 'QJ', 'QTs'], 'Qs 7d 2c')).toBeGreaterThan(0.8);
    // a higher card on the flop: 50 unseen cards, 4 higher for each rank above the pair
    [4, 8, 12, 16].forEach((higher, i) => near(1 - choose(50 - higher, 3) / choose(50, 3), MORE[0].bars![i].v));
    // the raise with K-K: 18 ways beat it, 18 ways of lower pairs
    const seen = 'Kd Kc 9h 8h 4c';
    expect(['99', '88', '44', '98'].reduce((n, h) => n + ways(h, seen), 0)).toBe(18);
    expect(['TT', 'JJ', 'QQ'].reduce((n, h) => n + ways(h, seen), 0)).toBe(18);
    // J-J under a king: two jacks in 47 cards
    near(nextCards('Js Jd Kc 7h 2s', (c) => c[0] === 'J').length / 47, 0.04);
  });
});
