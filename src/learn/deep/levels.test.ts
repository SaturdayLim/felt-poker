import { describe, expect, it } from 'vitest';
import { critiqueOf, openFrom, tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways } from './check';
import { LESSON, MORE } from './levels';

const R = '23456789TJQKA';
const pairs = (from: string) => [...R.slice(R.indexOf(from))].map((x) => x + x);
const ALL = [...R].flatMap((a, i) => [...R].slice(0, i + 1).flatMap((b) => (a === b ? [a + b] : [`${a}${b}s`, `${a}${b}o`])));
/** The hands that the chart raises from the CO, and from UTG. */
const CO = ALL.filter((h) => ['early', 'middle', 'late'].includes(openFrom(h)));
const UTG = ALL.filter((h) => openFrom(h) === 'early');
/** The hands that call an all-in of 20 BB after raising, and a tight all-in over a raise. */
const CALLS = [...pairs('7'), 'AK', 'AQ', 'AJ', 'ATs', 'KQs'];
const JAM = [...pairs('7'), 'AK', 'AQ', 'AJ', 'KQs'];

/** Chips won on average by an all-in of 40 over a raise to 6, against a fold (0). The blinds are taken to fold. */
const allIn = (hole: string, raises: string[]) => {
  const n = (l: string[]) => l.reduce((t, h) => t + ways(h, hole), 0);
  const calls = CALLS.filter((h) => raises.includes(h) || raises.includes(`${h}s`) || raises.includes(`${h}o`));
  const q = n(calls) / n(raises);
  return (1 - q) * 9 + q * (equityOf(hole, calls, '', 20000) * 83 - 40);
};

/** The same, when each of the two blinds also calls with a tight list (the raiser is then taken to fold). */
const withBlinds = (hole: string, raises: string[]) => {
  const r = JAM.reduce((t, h) => t + ways(h, hole), 0) / choose(50, 2), none = (1 - r) ** 2;
  return none * allIn(hole, raises) + (1 - none) * (equityOf(hole, JAM, '', 20000) * 88 - 40);
};

describe('levels', () => {
  checkLesson('levels', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, HandSpot, HandSpot, ChoiceSpot];
    // the same 2000 chips at four blind sizes, and 3000 chips at 100 and 200
    expect([20, 50, 100, 200].map((bb) => 2000 / bb)).toEqual([100, 40, 20, 10]);
    expect([3000 / 200, 3000 / 100, 3000 / 300]).toEqual([15, 30, 10]);
    expect(q1.options.find((o) => o.right)!.label).toBe('15 BB');
    // a round of blinds is 3 chips here: a small share at 100 BB, a large one at 10 BB
    near(3 / 200, 0.015);
    near(3 / 20, 0.15);
    // 10 BB: a normal raise to 6 is almost a third
    near(6 / 20, 0.3);
    // the example: 9 in the pot, and A-Q earns chips with the all-in
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 9, toCall: 6 });
    expect(allIn('As Qd', CO)).toBeGreaterThan(0);
    // many of the CO's raising hands fold to it
    const count = (l: string[]) => l.reduce((t, h) => t + ways(h, 'As Qd'), 0);
    expect(count(CALLS) / count(CO)).toBeLessThan(0.5);
    for (const h of ['As Qd', '9s 9d']) expect(withBlinds(h, CO), h).toBeGreaterThan(0);
    // card 3: the all-in with A-10 loses chips over an early raise and wins them over a CO raise
    expect(allIn('Ac Ts', UTG)).toBeLessThan(0);
    expect(allIn('Ac Ts', CO)).toBeGreaterThan(0);
    // 40 BB: after a call of 6 from 80 chips, about 12 times the price is left, so a small pair calls less, not never
    near((80 - 6) / 6, 12.3, 0.1);
    // card 2: 34 to call for a pot of 81, and K-J of one suit wins less than that share
    const after = tableOf(MORE[1].hand!);
    expect(after).toMatchObject({ toCall: 34 });
    expect(after.pot + after.toCall).toBe(81);
    expect(equityOf('Kc Jc', JAM, '', 20000)).toBeLessThan(34 / 81);
    // question 2: 2 flops in 3 pair neither card, and the all-in loses against an early raise
    near(choose(44, 3) / choose(50, 3), 0.67, 0.02);
    expect(q2.stacks!.BTN / 2).toBe(20);
    expect(allIn('7h 6h', UTG)).toBeLessThan(0);
    expect(equityOf('7h 6h', CALLS)).toBeLessThan(0.34);
    // question 3: 40 BB, 3 chips to win, and three players behind
    expect(q3.stacks!.CO / 2).toBe(40);
    expect(tableOf(q3).pot).toBe(3);
    expect(equityOf('Ah Jc', CALLS)).toBeLessThan(0.45);
    // question 4: the all-in with 9-9 earns chips, and it is ahead of the CO's raising hands
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 9, toCall: 6 });
    expect(allIn('9s 9d', CO)).toBeGreaterThan(0);
    expect(equityOf('9s 9d', CO)).toBeGreaterThan(0.5);
    // with 200 chips a call with 9-9 is good
    expect(critiqueOf({ kind: 'hand', ask: '', options: [], hole: q4.hole!, ...q4.hand!, stacks: { CO: 200, BTN: 200 } }, 'calls').g).toBe('green');
    // most flops bring a card above a 9
    expect(1 - choose(28, 3) / choose(50, 3)).toBeGreaterThan(0.5);
    // a third 9 on the flop, about 1 time in 8.5
    near(1 - choose(48, 3) / choose(50, 3), 1 / 8.5, 0.002);
  }, 120000);
});
