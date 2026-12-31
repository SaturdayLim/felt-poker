import { describe, expect, it } from 'vitest';
import { handClass, openFrom, tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, equityOf, nameOfHand, near, winner } from './check';
import { LESSON, MORE } from './raiserfirst';

/** The share of all 1326 starting hands that the chart raises from UTG (early), and from the BTN (all but folds). */
function shares() {
  const r = 'AKQJT98765432';
  let early = 0, btn = 0, all = 0;
  for (let i = 0; i < 13; i++) for (let j = i; j < 13; j++) {
    const hands: [string, number][] = i === j ? [[r[i] + r[i], 6]] : [[`${r[i]}${r[j]}s`, 4], [`${r[i]}${r[j]}o`, 12]];
    for (const [h, n] of hands) { const f = openFrom(h); all += n; if (f === 'early') early += n; if (f !== 'fold') btn += n; }
  }
  return { early: early / all, btn: btn / all, all };
}

describe('raiserfirst', () => {
  checkLesson('raiserfirst', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, ChoiceSpot, HandSpot];
    // the example: three 9s, a bet of 8 and a raise to 26
    expect(nameOfHand('9h 9s 9d 5c 2h')).toMatch(/three/i);
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 23, toCall: 8 });
    // question 1: the hands named are ahead of K-J, and five seats act after UTG
    expect(openFrom('KJo')).not.toBe('early');
    for (const h of ['As Kh', 'As Jh', 'Ks Qh']) expect(equityOf('Kc Jd', [h])).toBeLessThan(0.45);
    expect(tableOf(q1).live.length - 1).toBe(5);
    expect(tableOf(q1).toCall).toBe(2);
    // question 2: 15 in the pot, a bet of 15 is all of it, and A-K has no pair and no draw
    expect(tableOf(q2.hand!).pot).toBe(15);
    expect(nameOfHand('Ac Kd 8d 7c 4h')).toMatch(/high/i);
    // question 3: 8 to call for a pot of 31
    const t = tableOf(q3.hand!);
    expect(t).toMatchObject({ pot: 23, toCall: 8 });
    expect(t.pot + t.toCall).toBe(31);
    // question 4: three 8s, and a heart, a 9 or a 10 can complete a draw
    expect(nameOfHand('8d 8s Jh 8h 5c')).toMatch(/three/i);
    expect(winner('8d 8s', 'Ah 2h', 'Jh 8h 5c 3h Kd')).toBe('b');
    expect(winner('8d 8s', 'Qs Ts', 'Jh 8h 5c 9d 2c')).toBe('b');
    expect(winner('8d 8s', 'Qs 9s', 'Jh 8h 5c Td 2c')).toBe('b');
    expect(winner('8d 8s', 'Ts 9s', 'Jh 8h 5c Qd 2c')).toBe('b');
    expect(winner('8d 8s', 'Ts 9s', 'Jh 8h 5c 7d 2c')).toBe('b');
    expect(q4.acts[1]).toHaveLength(0);
    // each hand that raises from UTG is one that the starting chart raises there
    for (const [a, b] of [LESSON.example!.hole!, q2.hole!, q3.hole!, q4.hole!, MORE[1].hole!]) expect(openFrom(handClass([a, b])), `${a} ${b}`).toBe('early');
    // the chart: about 8 hands in 100 from UTG, about 35 from the BTN
    const s = shares();
    expect(s.all).toBe(1326);
    near(s.early, 0.084, 0.001);
    near(s.btn, 0.354, 0.001);
    // the J-J card: a bet of 7, and J-J is behind a king
    expect(tableOf(MORE[1].hand!)).toMatchObject({ pot: 22, toCall: 7 });
    expect(winner('Jh Jd', 'Ks Qs', 'Kc 8s 3d 2h 4c')).toBe('b');
  });
});
