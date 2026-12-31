import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near, nextCards, winner } from './check';
import { LESSON, MORE } from './flushdraws';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
const heart = (c: string) => c[1] === 'h';

describe('flushdraws', () => {
  checkLesson('flushdraws', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, HandSpot, ChoiceSpot, ChoiceSpot];
    // the example: 9 into 13, and the ace of spades makes the best flush
    expect(tableOf(LESSON.example!.hand!).pot).toBe(13);
    expect(winner('As 6s', 'Ks Js', 'Qs 9s 4d 2s 7h')).toBe('a');
    // the king is the top card of a flush when the ace is on the board
    expect(winner('Kh 3h', 'Qh Jh', 'Ah 8h 4c 2h 9d')).toBe('a');
    // question 1: 5 to call, 22 in 100, 9 diamonds are 19 in 100, 3 other aces
    expect(tableOf(q1)).toMatchObject({ pot: 18, toCall: 5 });
    near(price(q1), 0.22);
    near(nextCards('Ad 8d Jd 6d 2s', (c) => c[1] === 'd').length / 47, 0.19);
    expect(nextCards('Ad 8d Jd 6d 2s', (c) => c[0] === 'A' && c[1] !== 'd')).toHaveLength(3);
    // question 2: 50 to call, 37 in 100, a heart 19 in 100, and even two cards give less than the price
    expect(tableOf(q2)).toMatchObject({ pot: 85, toCall: 50 });
    near(price(q2), 0.37);
    near(nextCards('5h 4h Kh Th 8c', heart).length / 47, 0.19);
    near(1 - choose(38, 2) / choose(47, 2), 0.35);
    expect(1 - choose(38, 2) / choose(47, 2)).toBeLessThan(price(q2));
    expect(winner('5h 4h', 'Ah Qh', 'Kh Th 8c 2h 3d')).toBe('b');
    // question 3: a flush already, 14 is about half of 25, 188 are left, and a fourth club can beat it
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 25, toCall: 0 });
    expect(200 - 6 - 6).toBe(188);
    expect(winner('7c 6c', 'Ks Qd', 'Kc 9c 2d 3c 4h')).toBe('a');
    expect(winner('7c 6c', 'Kh 8c', 'Kc 9c 2d 3c 4c')).toBe('b');
    near(14 / 25, 0.5, 0.07);
    // question 4: backdoor, then one card, then two cards
    expect(q4.board!.filter(heart)).toHaveLength(1);
    near((10 / 47) * (9 / 46), 0.04);
    near(9 / 47, 0.19);
    near(1 - (38 / 47) * (37 / 46), 0.35);
    // card 1: a third club gives the ace the pot, and 6-5 wins about 1 time in 5
    expect(winner('Ac Jc', '6c 5c', 'Kc 8c 2d 9c 3h')).toBe('a');
    near(equityOf('6c 5c', ['Ac Jc'], 'Kc 8c 2d'), 0.2, 0.02);
    // card 2: 18 on the turn, and a higher flush beats 7-6
    expect(tableOf(MORE[1].hand!).toCall).toBe(18);
    expect(winner('7h 6h', 'Kh Qh', 'Ah Jh 4c 2h 9s')).toBe('b');
    // card 3: a turn of the suit leaves 9 cards
    expect(nextCards('Qh 9h 7h Ks 2c 3h', heart)).toHaveLength(9);
  });
});
