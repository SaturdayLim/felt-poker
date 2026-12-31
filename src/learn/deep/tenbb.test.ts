import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways } from './check';
import { LESSON, MORE } from './tenbb';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
const pairs = (from: string) => { const r = '23456789TJQKA'; return [...r.slice(r.indexOf(from))].map((x) => x + x); };
/** The hands that the lesson gives UTG, and a wide set for the BTN. */
const UTG = [...pairs('5'), 'AK', 'AQ', 'AJ', 'AT', 'KQs'];
const BTN = [...pairs('2'), ...'KQJT98765432'.split('').map((r) => `A${r}`), 'KQ', 'KJ', 'KT', 'QJ', 'QT', 'JT', 'K9s', 'K8s', 'K7s', 'K6s', 'K5s', 'Q9s', 'J9s', 'T9s', '98s', '87s', '76s'];
/** A blind that calls with about 1 hand in 9. */
const CALLS = [...pairs('5'), 'AK', 'AQ', 'AJ', 'AT', 'A9s', 'A8s', 'A7s', 'KQs', 'KJs'];

describe('tenbb', () => {
  checkLesson('tenbb', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // 20 chips are 10 BB, a raise to 6 is almost a third, and the blinds are 3 chips
    expect(20 / 2).toBe(10);
    near(6 / 20, 0.3);
    expect(tableOf(LESSON.example!.hand!).pot).toBe(3);
    expect(tableOf(q1)).toMatchObject({ pot: 3 });
    // question 2: five players act after UTG
    expect(tableOf(q2.hand!).live).toHaveLength(6);
    // question 3: 18 to call, 44 in 100, and A-9 wins about half against a wide BTN
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 23, toCall: 18 });
    near(price(q3.hand!), 0.44);
    near(equityOf('Ad 9c', BTN), 0.5, 0.03);
    // question 4: 20 to call, 47 in 100, and A-10 wins less than 40 against UTG
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 23, toCall: 20 });
    near(price(q4.hand!), 0.47);
    expect(equityOf('Ad Tc', UTG)).toBeLessThan(0.4);
    // the calls that the fourth point names are good enough
    for (const h of ['8h 8d', 'Ac Qd']) expect(equityOf(h, UTG, '', 20000)).toBeGreaterThan(0.465);
    for (const h of ['5h 5d', 'As 8d', 'Kc Qd']) expect(equityOf(h, BTN)).toBeGreaterThan(0.45);
    // card 1: raise to 6, the BTN all-in: 14 to win 29, which is 1 time in 3
    const after = tableOf({ pos: 'UTG', acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN is all-in for 20', 'SB folds', 'BB folds']] });
    expect(after).toMatchObject({ pot: 29, toCall: 14 });
    near(14 / 43, 0.33);
    // card 2: 1 hand in 9, both fold 4 times in 5, and K-9 wins 36 in 100 of a pot of 41
    const n = CALLS.reduce((t, h) => t + ways(h), 0), p = n / choose(52, 2);
    near(p, 1 / 9);
    near((1 - p) ** 2, 0.79);
    const e = equityOf('Ks 9s', CALLS, '', 20000);
    near(e, 0.36, 0.01);
    const lost = 20 - e * 41;
    near(lost, 5, 0.6);
    expect((1 - p) ** 2 * 3).toBeGreaterThan((1 - (1 - p) ** 2) * lost);
    // the hands that the points name earn chips when they go all-in first against those callers, and 2-2 and Q-J (question 2) from UTG do not
    const gain = (h: string, behind: number) => {
      const q = CALLS.reduce((t, c) => t + ways(c, h), 0) / choose(50, 2), f = (1 - q) ** behind;
      return f * 3 - (1 - f) * (20 - equityOf(h, CALLS, '', 30000) * 41);
    };
    for (const h of ['5h 5d', 'Ah Td', 'Kh Qh']) expect(gain(h, 5), `${h} from UTG`).toBeGreaterThan(0);
    for (const h of ['Qh Jc', '2h 2d']) expect(gain(h, 5), `${h} from UTG`).toBeLessThan(0);
    for (const h of ['2h 2d', 'Ah 8d', 'Kh Qd', 'Ah 2h', 'Kh Jh', 'Qh Jh', 'Jh Th']) expect(gain(h, 3), `${h} from the CO`).toBeGreaterThan(0);
    for (const h of ['Ah 2d', 'Jh Td', 'Kh 5h', '8h 7h']) expect(gain(h, 2), `${h} from the BTN`).toBeGreaterThan(0);
    // the SB: hands from the middle of all hands earn chips against a BB who calls with about 28 hands in 100 (a fold is worth 0, a call costs 19 more)
    const BB = [...pairs('2'), ...'KQJT98765432'.split('').map((r) => `A${r}`), 'KQ', 'KJ', 'KT', 'K9', 'K8s', 'K7s', 'QJ', 'QTs', 'JTs'];
    for (const h of ['Qh 6d', 'Jh 8d', 'Th 7d']) {
      const q = BB.reduce((t, c) => t + ways(c, h), 0) / choose(50, 2);
      near(q, 0.28, 0.02);
      expect((1 - q) * 3 + q * (equityOf(h, BB, '', 12000) * 40 - 19), `${h} from the SB`).toBeGreaterThan(0);
    }
    // question 1: the all-in with A-7 also earns against those callers
    expect((1 - p) ** 2 * 3).toBeGreaterThan((1 - (1 - p) ** 2) * (20 - equityOf('Ad 7c', CALLS) * 41));
  }, 120000);
});
