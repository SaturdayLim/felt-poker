import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, near, nextCards, score, winner } from './check';
import { LESSON, MORE } from './fourup';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('fourup', () => {
  checkLesson('fourup', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, HandSpot, ChoiceSpot, ChoiceSpot];
    // the example: 15 into 21, and no other hand beats the ace of spades flush
    expect(tableOf(LESSON.example!.hand!).pot).toBe(21);
    const others = nextCards('As Jd Ks 9s 4s 2s', () => true);
    const nut = score('As Jd Ks 9s 4s 2s');
    expect(others.some((a) => others.some((b) => a !== b && score(`${a} ${b} Ks 9s 4s 2s`) > nut))).toBe(false);
    // question 1: the all-in of 60, a price of about 40 in 100, and 10 cards of 46 that pass a flush
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 89, toCall: 60 });
    near(price(q1.hand!), 0.40);
    const boat = (seen: string, hole: string, board: string) => nextCards(seen, (c) => score(`${hole} ${board} ${c}`) > score(`Ks 2d ${board} ${c}`));
    expect(nextCards('Jd Jc Kh Jh 6h 3h', (c) => score(`Jd Jc Kh Jh 6h 3h ${c}`) > score(`Ah 4c Kh Jh 6h 3h ${c}`)).length).toBe(10);
    expect(q1.hand!.stacks!.BB - 6 - 8).toBe(60);
    near(10 / 46, 0.22);
    // question 2: the ace of hearts is the best flush on this river
    const nuts2 = score('Ah Tc Qh 8h 3c 5h 2h'), rest = nextCards('Ah Tc Qh 8h 3c 5h 2h', () => true);
    expect(rest.some((a) => rest.some((b) => a !== b && score(`${a} ${b} Qh 8h 3c 5h 2h`) > nuts2))).toBe(false);
    expect(tableOf(q2).pot).toBe(25);
    // question 3: 6 to call, about 16 in 100, and the same 10 cards
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 31, toCall: 6 });
    near(price(q3.hand!), 0.16);
    expect(boat('6c 6d As Ts 6s 3s', '6c 6d', 'As Ts 6s 3s')).toHaveLength(10);
    // question 4: any king or any 8 beats the two pair
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 59, toCall: 30 });
    for (const h of ['Kd 2s', '8d 2s']) expect(winner(h, 'Qs Jd', 'Qc Jh 9d Ts 3c')).toBe('a');
    // card 1: one random hand, 46 unseen cards
    near(choose(10, 2) / choose(46, 2), 0.04);
    near(1 - choose(37, 2) / choose(46, 2), 0.36);
    // card 2: the ace beats the 9 on 10, J, Q, K
    expect(winner('Ad 2c', '9c 2d', 'Th Jc Qd Ks')).toBe('a');
    // card 3: 6 to win 31
    expect(MORE[2].pay).toEqual([31, 6]);
    near(6 / 37, 0.16);
  });
});
