import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, near, nextCards } from './check';
import { LESSON, MORE } from './equity';

describe('equity', () => {
  checkLesson('equity', LESSON, MORE);
  it('the figures are right', () => {
    const q4 = LESSON.spots[3] as ChoiceSpot;
    // point 2: 40 in 100 of a pot of 100
    expect(100 * 0.4).toBe(40);
    // the example: the big draw against a pair of 10s, about 2 in 3
    near(equityOf('Qh Jh', ['AT', 'KT'], 'Th 9s 3h'), 2 / 3, 0.02);
    // question 1: 35 in 100 of 80 chips
    near(80 * 0.35, 28);
    // question 3: the BTN closes the turn, and the check is free
    const q3 = LESSON.spots[2] as ChoiceSpot;
    expect(tableOf(q3.hand!).toCall).toBe(0);
    // question 4: 40 to call into 53, and 6-6 against A-K
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 53, toCall: 40 });
    near(40 / (53 + 40), 0.43);
    near(equityOf('6h 6d', ['Ac Kd'], 'Qs 8c 3h'), 0.73, 0.02);
    near(equityOf('Ac Kd', ['6h 6d'], 'Qs 8c 3h'), 0.27, 0.02);
    // an ace or king on the last two cards: 6 of the 45 unseen
    near(1 - choose(39, 2) / choose(45, 2), 0.25);
    // card 1: a flush draw on the flop by the river, then 35 of a pot of 100
    near(1 - choose(47 - nextCards('Ah 2h Kc 8h 3h', (c) => c[1] === 'h').length, 2) / choose(47, 2), 0.35);
    expect(MORE[0].sum!.reduce((a, x) => a + x[1], 0)).toBe(100);
    // card 2: 5-5 is ahead of some hands that bet, such as J-10
    expect(equityOf('5s 5d', ['JT'], 'Qc 8h 3s 2d')).toBeGreaterThan(0.5);
    expect(tableOf(MORE[1].hand!)).toMatchObject({ pot: 43, toCall: 18 });
  });
});
