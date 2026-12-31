import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways } from './check';
import { LESSON, MORE } from './callshove';

const R = '23456789TJQKA';
const pairs = (from: string) => [...R.slice(R.indexOf(from))].map((x) => x + x);
const kick = (hi: string, from: string, s = '') => [...R.slice(R.indexOf(from), R.indexOf(hi))].map((x) => hi + x + s);
/** All-in hands for 30 chips (15 BB) from UTG, the CO and the BTN. */
const UTG30 = [...pairs('7'), 'AK', 'AQ', 'AJs', 'KQs'];
const CO30 = [...pairs('4'), ...kick('A', 'T'), ...kick('A', '8', 's'), 'KQ', 'KJs', 'QJs'];
const BTN30 = [...pairs('2'), ...kick('A', '7'), ...kick('A', '2', 's'), 'KQ', 'KJ', 'KT', 'QJ', 'QT', 'JT', 'K9s', 'Q9s', 'J9s', 'T9s'];
/** A wide set for the BTN with 10 chips, and every hand. */
const BTN10 = [...pairs('2'), ...kick('A', '2'), ...kick('K', '2'), ...kick('Q', '8'), ...kick('Q', '5', 's'), 'J9', 'JT', 'J7s', 'J8s', 'T9', 'T8s', '98s', '87s'];
const ALL = [...R].flatMap((a, i) => [...R].slice(0, i + 1).map((b) => a + b));
/** A blind that calls 30 chips with about 1 hand in 12. */
const CALLS = [...pairs('6'), 'AK', 'AQ', 'AJ', 'ATs', 'KQs'];
const need = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
const eq = (me: string, range: string[]) => equityOf(me, range, '', 12000);

describe('callshove', () => {
  checkLesson('callshove', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: 8 to call, 38 in 100, K-7 wins more than that against a BTN with 5 BB
    const ex = LESSON.example!.hand!;
    expect(tableOf(ex)).toMatchObject({ pot: 13, toCall: 8 });
    near(need(ex), 0.38);
    expect(eq('Kc 7d', BTN10) - need(ex)).toBeGreaterThan(0.03);
    // card 1: 14 to call into 19, a pot of 33, 42 in 100
    const c1 = tableOf({ pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN is all-in for 16', 'SB folds']] });
    expect(MORE[0].pay).toEqual([c1.pot, c1.toCall]);
    expect(c1).toMatchObject({ pot: 19, toCall: 14 });
    near(14 / 33, 0.42);
    // card 2: the price is 46 in 100, and A-10 is over it against the BTN and under it against UTG
    near(28 / 61, 0.46);
    near(eq('Ah Td', BTN30), MORE[1].bars![0].v, 0.015);
    near(eq('Ah Td', UTG30), MORE[1].bars![1].v, 0.015);
    expect(MORE[1].bars![0].v - 28 / 61).toBeGreaterThan(0.03);
    // card 3: A-8 earns chips as the first all-in against two blinds, and is well short of the price against the CO
    const c3 = MORE[2].hand!;
    expect(tableOf(c3)).toMatchObject({ pot: 33, toCall: 30 });
    const q = CALLS.reduce((n, h) => n + ways(h, 'Ah 8c'), 0) / choose(50, 2), f = (1 - q) ** 2;
    near(q, 1 / 12, 0.015);
    expect(f * 3 - (1 - f) * (30 - eq('Ah 8c', CALLS) * 61)).toBeGreaterThan(0.5);
    expect(eq('Ah 8c', CO30)).toBeLessThan(need(c3) - 0.05);
    // question 1: 22 to call into 27
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 27, toCall: 22 });
    near(need(q1.hand!), 0.45);
    near(22 / 27, 0.8, 0.02);
    // question 2: 28 to call, and A-Q is over the price against the BTN
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 33, toCall: 28 });
    expect(eq('Ac Qd', BTN30) - need(q2.hand!)).toBeGreaterThan(0.08);
    // question 3 has no table
    expect(q3.options).toHaveLength(3);
    // question 4: 4 to call for a pot of 13, 31 in 100, and J-7 does better against any two cards and against a wide set
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 9, toCall: 4 });
    near(need(q4.hand!), 0.31);
    for (const r of [ALL, BTN10]) expect(eq('Jd 7c', r)).toBeGreaterThan(need(q4.hand!));
  }, 120000);
});
