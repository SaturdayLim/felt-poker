import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, near, nameOfHand, nextCards, winner } from './check';
import { LESSON, MORE } from './straightdraws';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
/** The next cards that make a straight or a straight flush. */
const outs = (cards: string) => nextCards(cards, (c) => /straight/i.test(nameOfHand(`${cards} ${c}`)));
/** True when two other cards make a higher straight than `me` on this board. */
const higher = (me: string, board: string) => {
  const rest = nextCards(`${me} ${board}`, () => true);
  return rest.some((a) => rest.some((b) => a < b && /^straight/i.test(nameOfHand(`${a} ${b} ${board}`)) && winner(`${a} ${b}`, me, board) === 'a'));
};
const values = (cards: string[]) => [...new Set(cards.map((c) => c[0]))].sort().join('');

describe('straightdraws', () => {
  checkLesson('straightdraws', LESSON, MORE);
  it('the points are right', () => {
    // 9-8-7-6: two values, 8 outs
    expect(values(outs('9s 8d 7c 6h'))).toBe('5T');
    expect(outs('9s 8d 7c 6h')).toHaveLength(8);
    near(8 / 47, 0.17);
    near(4 / 47, 0.09);
  });
  it('the example is right', () => {
    const c = 'Qs Ts Ah Jd 8c';
    expect(values(outs(c))).toBe('9K');
    expect(outs(c)).toHaveLength(8);
    for (const card of outs(c)) expect(higher('Qs Ts', `Ah Jd 8c ${card}`), card).toBe(false);
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 15, toCall: 0 });
  });
  it('the questions are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, HandSpot, HandSpot, ChoiceSpot];
    // question 1: only the 10s, and the straight to the ace cannot be beaten
    expect(q1.options).toHaveLength(3);
    expect(values(outs('Ah Kd Qs Jc 4h'))).toBe('T');
    expect(outs('Ah Kd Qs Jc 4h')).toHaveLength(4);
    // 10s, aces and kings together
    expect(nextCards('Ah Kd Qs Jc 4h', (c) => 'TAK'.includes(c[0]))).toHaveLength(10);
    // question 2: queens and 7s, and no other two cards make a higher straight
    expect(values(outs('Tc 9d Js 8h 3c'))).toBe('7Q');
    expect(outs('Tc 9d Js 8h 3c')).toHaveLength(8);
    // only straights count here: a flush needs a third card of one suit, and this flop has three suits
    for (const card of outs('Tc 9d Js 8h 3c')) expect(higher('Tc 9d', `Js 8h 3c ${card}`), card).toBe(false);
    expect(tableOf(q2)).toMatchObject({ pot: 18, toCall: 3 });
    near(price(q2), 0.14);
    near(8 / 47, 0.17);
    // question 3: only the queens, 10 into a pot that becomes 33
    expect(values(outs('Js 9d Kc Th 4s 2d'))).toBe('Q');
    expect(outs('Js 9d Kc Th 4s 2d')).toHaveLength(4);
    expect(tableOf(q3)).toMatchObject({ pot: 23, toCall: 10 });
    near(price(q3), 0.3);
    near(4 / 46, 0.09);
    expect(42 / 46).toBeGreaterThan(0.9);
    // question 4: 8 outs, two of them hearts, and a 10 is the low end
    expect(values(outs('7s 6s 9h 8h 3c 2d'))).toBe('5T');
    expect(outs('7s 6s 9h 8h 3c 2d')).toHaveLength(8);
    expect(outs('7s 6s 9h 8h 3c 2d').filter((c) => c[1] === 'h')).toHaveLength(2);
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 57, toCall: 18 });
    expect(q4.hand!.stacks!.BTN - 6).toBe(18);
    expect(57 + 18).toBe(75);
    near(price(q4.hand!), 0.24);
    near(8 / 46, 0.17);
    expect(winner('Qd Jd', '7s 6s', '9h 8h 3c 2d Td')).toBe('a');
    expect(winner('Jd 7d', '7s 6s', '9h 8h 3c 2d Td')).toBe('a');
  });
  it('the cards of the explanation are right', () => {
    expect(values(outs('9s 8d 7c 6h 2s'))).toBe('5T');
    near(8 / 47, MORE[0].bars![0].v); near(4 / 47, MORE[0].bars![1].v);
    expect(values(outs('9s 8d 6c 5h Ks'))).toBe('7');
    expect(outs('9s 8d 6c 5h Ks')).toHaveLength(4);
    expect(values(outs('7d 5d 9c 6h 3s'))).toBe('48');
    expect(outs('7d 5d 9c 6h 3s')).toHaveLength(8);
    expect(values(outs('8c 7d Ts 9s 2h'))).toBe('6J');
    expect(outs('8c 7d Ts 9s 2h')).toHaveLength(8);
    expect(outs('8c 7d Ts 9s 2h').filter((c) => c[1] === 's')).toHaveLength(2);
    expect(winner('Kd Qc', '8c 7d', 'Ts 9s 2h Jd')).toBe('a');
    expect(winner('Qd 8d', '8c 7d', 'Ts 9s 2h Jd')).toBe('a');
  });
});
