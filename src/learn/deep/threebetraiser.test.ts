import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near } from './check';
import { LESSON, MORE } from './threebetraiser';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('threebetraiser', () => {
  checkLesson('threebetraiser', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the pot after the 3-bet: 39 from the BTN, 38 from the SB, 37 from the BB, and 182 behind
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 39, live: ['CO', 'BTN'] });
    expect([18 + 18 + 1 + 2, 18 + 18 + 2, 18 + 18 + 1]).toEqual([39, 38, 37]);
    expect(200 - 18).toBe(182);
    for (const pot of [37, 39]) near(182 / pot, 5, 0.4);
    // A-K with no ace or king on the flop: about 2 in 3
    near(choose(44, 3) / choose(50, 3), 2 / 3, 0.02);
    // the example and card 2: 13 is a third of 39, then 65 and 169, then 155 and 124
    near(13 / 39, 1 / 3);
    expect([39 + 13 + 13, 182 - 13, 65 + 45 + 45, 169 - 45]).toEqual([65, 169, 155, 124]);
    expect(13 < 39 && 45 < 65 && 124 < 155).toBe(true);
    // card 2: aces are far ahead of the pairs that call, while the text needs a hand worth all 182
    expect(equityOf('As Ac', ['99', 'TT', 'JJ', 'QQ', '88', '77', 'A8s'], '8h 4d 2c')).toBeGreaterThan(0.75);
    // card 1: a bluff of 13 into 39 needs folds 1 time in 4
    expect(MORE[0].pay).toEqual([39, 13, 'It']);
    near(13 / (39 + 13), 0.25);
    // question 1
    expect(tableOf(q1).pot).toBe(39);
    // question 2: a pot bet needs folds half of the time, and is three times 13
    expect(tableOf(q2.hand!).pot).toBe(39);
    near(39 / (39 + 39), 0.5);
    expect(13 * 3).toBe(39);
    // question 3: the pot is 65 and 169 is left
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 65, toCall: 0 });
    // question 4: 76 already in, 124 to call, 31% needed
    expect(18 + 13 + 45).toBe(76);
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 279, toCall: 124 });
    near(price(q4.hand!), 0.31);
    expect(equityOf('Jh Jd', ['99', '66', '22', '44', 'QQ', 'KK', 'AA'], '9c 6s 2d 4h')).toBeLessThan(0.15);
    // question 4, the other kind of player: any pair or draw, and the call is fine
    expect(equityOf('Jh Jd', ['A9', 'K9', 'T9', 'TT', '88', '77', '87s', '99', '66'], '9c 6s 2d 4h')).toBeGreaterThan(0.4);
  });
});
