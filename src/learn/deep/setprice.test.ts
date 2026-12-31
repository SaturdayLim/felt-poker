import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near } from './check';
import { LESSON, MORE } from './setprice';

/** A third card of the pair's rank on the flop (or both): 48 of the 50 unseen cards are not one. */
const hit = 1 - choose(48, 3) / choose(50, 3);

describe('setprice', () => {
  checkLesson('setprice', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, , q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, HandSpot, ChoiceSpot];
    // 1 flop in 8.5, so 7.5 misses for each hit
    near(1 / hit, 8.5, 0.05);
    near((1 - hit) / hit, 7.5, 0.05);
    // the example: 6 paid, 194 behind, about 32 times; CO bets 9 into 15
    near(194 / 6, 32, 0.5);
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 24, toCall: 9 });
    // question 1: 6 to call, 194 behind; a bigger pair wins about 4 times in 5
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 9, toCall: 6 });
    near(1 - equityOf('4s 4d', ['AA', 'KK', 'QQ', 'JJ', 'TT', '99']), 0.8, 0.025);
    // question 2: 7.5 times the call behind covers the misses only when nearly all of it is won: half of it is too little
    expect(7.5 + 9 / 6).toBeGreaterThan((1 - hit) / hit);
    expect(7.5 / 2 + 9 / 6).toBeLessThan((1 - hit) / hit);
    // question 3: 18 to call, 96 behind, about 5 times; all of it every time is still under 7.5
    expect(tableOf(q3)).toMatchObject({ pot: 31, toCall: 18 });
    expect(q3.stacks!.BB - 24).toBe(96);
    near(96 / 18, 5, 0.5);
    expect((31 + 96) / 18).toBeLessThan((1 - hit) / hit);
    // question 4: 34 left, under 6 times, and too little even when all of it is won
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 9, toCall: 6 });
    expect(q4.hand!.stacks!.BTN - 6).toBe(34);
    expect(34 / 6).toBeLessThan(6);
    expect((9 + 34) / 6).toBeLessThan((1 - hit) / hit);
    // card 1: a call of 6 must win 45, the pot holds 9, 36 are still needed
    near((6 * (1 - hit)) / hit, 45, 0.1);
    expect(MORE[0].sum).toEqual([['Pot now', 9], ['Needed later', 45 - 9]]);
    // card 2: two unpaired cards find no pair on about 2 flops in 3 (the 5-5 is not counted as seen)
    near(choose(44, 3) / choose(50, 3), 2 / 3, 0.02);
    // card 3: 30 to win 33 already there
    expect(tableOf(MORE[2].hand!)).toMatchObject({ pot: MORE[2].pay![0], toCall: MORE[2].pay![1] });
  });
});
