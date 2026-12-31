import { describe, expect, it } from 'vitest';
import { checkLesson, choose, equityOf, near, nextCards, winner } from './check';
import { LESSON, MORE } from './headsup';
import { preOrder, postOrder, tableOf, type ChoiceSpot } from '../spots';

const R = 'AKQJT98765432'.split('');
const ANY = R.flatMap((a, i) => R.slice(i).flatMap((b) => (a === b ? [a + b] : [`${a}${b}s`, `${a}${b}o`])));
// the BTN's raising hands, roughly: the best 3 in 4, by high card, then low card, with a bonus for a pair or one suit
const rank = (h: string) => 2 * (14 - R.indexOf(h[0])) + (14 - R.indexOf(h[1])) + (h[0] === h[1] ? 20 : h[2] === 's' ? 4 : 0);
const RAISES = [...ANY].sort((a, b) => rank(b) - rank(a)).slice(0, 118);
const spot = (i: number) => LESSON.spots[i] as ChoiceSpot;
const at = (i: number) => tableOf(spot(i).hand!);

describe('headsup', () => {
  checkLesson('headsup', LESSON, MORE);
  it('the figures are right', () => {
    // the BTN acts first before the flop and last after it
    expect(preOrder({ seats: 2 })).toEqual(['BTN', 'BB']);
    expect(postOrder({ seats: 2 })).toEqual(['BB', 'BTN']);
    // a raise to 6: 5 more to win 3, call 4 into a pot of 12
    expect(at(0)).toMatchObject({ pot: 3, toCall: 1 });
    near(5 / (5 + 3), 5 / 8);
    expect(at(1)).toMatchObject({ pot: 8, toCall: 4 });
    expect(at(1).pot + at(1).toCall).toBe(12);
    near(4 / 12, 1 / 3);
    // two unpaired cards pair neither on about 2 flops in 3
    near(choose(44, 3) / choose(50, 3), 2 / 3, 0.015);
    // example: pot 12, top pair is ahead of a 9, a 4 and a worse king
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 12, toCall: 0 });
    for (const worse of ['Th 9c', '5h 4c', 'Kh 6c']) expect(winner('Kd 7c', worse, 'Ks 9d 4h')).toBe('a');
    // Q-6 of one suit beats most hands, K-9 does better than 1 time in 3
    expect(equityOf('Qd 6d', ANY)).toBeGreaterThan(0.5);
    expect(equityOf('Kc 9h', RAISES)).toBeGreaterThan(0.48);
    // J-6: very likely ahead, the named hands are worse, 10-9 needs an 8
    expect(at(2)).toMatchObject({ pot: 12, toCall: 0 });
    for (const worse of ['Ah 7c', 'Ah 2d', 'Th 9s']) expect(winner('Js 6c', worse, 'Jh 7d 2c')).toBe('a');
    expect(winner('Js 6c', 'Th 9s', 'Jh 7d 2c 8s 3h')).toBe('b');
    expect(equityOf('Js 6c', ANY, 'Jh 7d 2c')).toBeGreaterThan(0.75);
    expect(200 - 6).toBe(194);
    // K-9 against a raise from UTG at a table of six: nearly the same price, much stronger hands
    expect(at(3)).toMatchObject({ toCall: 4, pot: 9 });
    near(4 / 13, 0.31);
    const UTG = ['AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', 'AK', 'AQ', 'AJ', 'ATs', 'KQ', 'KJs', 'KTs', 'QJs', 'JTs'];
    expect(equityOf('Kh 9s', UTG)).toBeLessThan(0.35);
    expect(equityOf('Kh 9s', RAISES) - equityOf('Kh 9s', UTG)).toBeGreaterThan(0.12);
    // the small pair: bet 6, ahead of the hands that missed, 2 fives and 3 aces help
    expect(tableOf(MORE[2].hand!)).toMatchObject({ pot: 18, toCall: 6 });
    expect(equityOf('As 5d', ANY, '9h 5c 2s')).toBeGreaterThan(0.6);
    expect(nextCards('As 5d 9h 5c 2s', (c) => c[0] === '5' || c[0] === 'A')).toHaveLength(5);
  });
});
