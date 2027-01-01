import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways } from './check';
import { LESSON, MORE } from './shovechart';

const R = '23456789TJQKA';
/** "66+ A9s+ ATo+ KQs": pairs from a rank up, and a first card with each second card from a rank up. */
const hands = (text: string) => text.split(' ').flatMap((t) => {
  const [a, b, s = ''] = t.replace('+', '');
  if (a === b) return t.endsWith('+') ? [...R.slice(R.indexOf(a))].map((x) => x + x) : [a + b];
  return (t.endsWith('+') ? [...R.slice(R.indexOf(b), R.indexOf(a))] : [b]).map((x) => a + x + s);
});
/** The hands that call an all-in: a player calls when the hand wins often enough for the price, against the hands that go
    all-in from that seat. They get wider as the all-in gets smaller and as the seat gets later. */
const CALLS = {
  utg30: '88+ AJs+ AQo+', btn30: '33+ A7s+ A8o+ KTs+ KQo',
  utg20: '55+ A9s+ ATo+ KQs', btn20: '22+ A2s+ A7o+ K9s+ KTo+ QJs',
  utg10: '22+ A2s+ A2o+ K5s+ KTo+ QTs+ QTo JTs JTo T8s+ 98s 97s 87s 76s', btn10: '22+ A2s+ A2o+ K2s+ K3o+ Q7s+ Q9o+ J7s+ JTo T6s+ T9o 98s 97s 87s 76s 65s',
};
const BEHIND = { utg: 5, btn: 2 };
/** Chips won on average by an all-in first in, against callers as above (at most one calls). A fold is worth 0. */
const gain = (h: string, seat: 'utg' | 'btn', stack: 10 | 20 | 30) => {
  const list = hands(CALLS[`${seat}${stack}`]), q = list.reduce((t, c) => t + ways(c, h), 0) / choose(50, 2), f = (1 - q) ** BEHIND[seat];
  return f * 3 - (1 - f) * (stack - equityOf(h, list, '', 8000) * (2 * stack + 1));
};
// A hand within a tenth of a chip of zero counts as break-even: the simulation cannot tell those apart.
const pays = (list: string[], seat: 'utg' | 'btn', stack: 10 | 20 | 30) => { for (const h of list) expect(gain(h, seat, stack), `${h} from ${seat} with ${stack}`).toBeGreaterThan(-0.1); };
const loses = (list: string[], seat: 'utg' | 'btn', stack: 10 | 20 | 30) => { for (const h of list) expect(gain(h, seat, stack), `${h} from ${seat} with ${stack}`).toBeLessThan(0); };

describe('shovechart', () => {
  checkLesson('shovechart', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3] = LESSON.spots as ChoiceSpot[];
    // the stacks in BB, and the 3 chips of the blinds as a share of each stack
    expect([30 / 2, 20 / 2, 10 / 2]).toEqual([15, 10, 5]);
    MORE[0].bars!.forEach((b, i) => near(b.v, 3 / [30, 20, 10][i]));
    expect(tableOf(LESSON.example!.hand!).pot).toBe(3);
    near(3 / 10, 0.33, 0.04);
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 3 });
    near(2 / 10, 0.2);
    expect(tableOf(q2.hand!).live).toHaveLength(6);
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 3 });
  }, 60000);
  it('the hands that go all-in win chips', () => {
    // point 1: 15 BB from UTG
    pays(['8h 8d', 'Ah Qd'], 'utg', 30);
    // point 2 and card 2: 15 BB from the BTN, and question 3 (4-4)
    pays(['3h 3d', 'Ah 8d', 'Ah 2h', 'Kh Qd', '4c 4d'], 'btn', 30);
    // card 2: both blinds are without a calling hand about 3 times in 4
    const call = hands(CALLS.btn30), q = call.reduce((t, c) => t + ways(c, 'Ac 8d'), 0) / choose(50, 2);
    near((1 - q) ** 2, 0.75, 0.03);
    // point 3 and question 1: 5 BB from UTG
    pays(['3h 3d', 'Ah 2h', 'Ah 7c', 'Kh Qd', 'As 9d'], 'utg', 10);
    // point 4, the example and card 3: 5 BB from the BTN
    pays(['2h 2d', 'Ah 2d', 'Kh 2h', 'Kd 9c', 'Qh Td', 'Jh Th'], 'btn', 10);
    // card 1: the lists with 20 chips, which agree with the lesson on that stack
    pays(['5h 5d', 'Ah Qd', 'Kh Qh'], 'utg', 20);
    pays(['2h 2d', 'Ah 2d', 'Jh Th'], 'btn', 20);
  }, 120000);
  it('the folds lose chips, and high cards gain more than neighbours when short', () => {
    loses(['Ac 8d', 'As 9d'], 'utg', 30);
    loses(['Kd 9c'], 'btn', 30);
    // card 3: 8-7 of one suit is about break-even and gains much less than K-9
    near(gain('8c 7c', 'btn', 10), 0, 0.25);
    expect(gain('Ks 9h', 'btn', 10)).toBeGreaterThan(gain('8c 7c', 'btn', 10) + 0.5);
  }, 120000);
  it('the lists grow with a shorter stack and a later seat', () => {
    for (const h of ['Ah 7c', 'Ac 8d']) {
      expect(gain(h, 'utg', 10), h).toBeGreaterThan(gain(h, 'utg', 30));
      expect(gain(h, 'btn', 30), h).toBeGreaterThan(gain(h, 'utg', 30));
    }
    // question 4: more players behind make it less likely that all of them fold
    expect(0.9 ** 8).toBeLessThan(0.9 ** 5);
  }, 120000);
});
