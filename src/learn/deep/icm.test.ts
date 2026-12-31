import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, equityOf, icm, near } from './check';
import { LESSON, MORE } from './icm';

const PRIZES = [50, 30, 20];
const pairs = (from: string) => { const r = '23456789TJQKA'; return [...r.slice(r.indexOf(from))].map((x) => x + x); };
/** A BTN who goes all-in with many hands. */
const BTN = [...pairs('2'), ...'KQJT98765432'.split('').map((r) => `A${r}`), 'KQ', 'KJ', 'KT', 'QJ', 'QT', 'JT', 'K9s', 'K8s', 'K7s', 'K6s', 'K5s', 'Q9s', 'J9s', 'T9s', '98s', '87s', '76s'];

describe('icm', () => {
  checkLesson('icm', LESSON, MORE);
  it('the figures are right', () => {
    const [, q2, q3] = LESSON.spots as ChoiceSpot[];
    // four equal stacks hold 25 each, a double up is about 38, and the two who folded gain
    for (const v of icm([20, 20, 20, 20], PRIZES)) near(v, 25);
    const [win, a, b] = icm([40, 20, 20], PRIZES);
    near(win, 38.33, 0.01); near(win - 25, 13, 0.4);
    expect(a).toBeGreaterThan(25); expect(b).toBeGreaterThan(25);
    near(25 / (win - 25), 2, 0.15);
    // the BB spot: 18 to call into 23, 44 in 100 for chips
    for (const s of [LESSON.example!.hand!, q2.hand!, q3.hand!, MORE[1].hand!]) expect(tableOf(s)).toMatchObject({ pot: 23, toCall: 18 });
    near(18 / (23 + 18), 0.44);
    // stacks after the hand: UTG, BTN, SB, BB
    const fold = icm([20, 23, 19, 18], PRIZES)[3], won = icm([20, 0, 19, 41].filter(Boolean), PRIZES)[2];
    const need = fold / won;
    near(need, 0.6, 0.025);
    // a coin flip gains chips and loses prize money
    expect(0.5 * 41).toBeGreaterThan(18);
    expect(0.5 * won).toBeLessThan(fold);
    // K-Q, A-9 (example) and 7-7 (card 2): good for chips, not for the prizes
    for (const h of ['Kc Qd', 'As 9h', '7s 7h']) { const e = equityOf(h, BTN, '', 20000); expect(e, h).toBeGreaterThan(0.45); expect(e, h).toBeLessThan(need - 0.015); }
    near(equityOf('7s 7h', BTN, '', 20000), 0.56, 0.01);
    // point 4: 10-10 and A-K clear the figure, 9-9 and A-Q are close, weaker hands fold
    for (const h of ['Th Td', 'Ah Kd']) expect(equityOf(h, BTN, '', 30000), h).toBeGreaterThan(need + 0.015);
    for (const h of ['9h 9d', 'Ah Qd']) near(equityOf(h, BTN, '', 30000), need, 0.012);
    for (const h of ['8h 8d', 'Ah Jd', 'Ah Js']) expect(equityOf(h, BTN, '', 30000), h).toBeLessThan(need - 0.015);
    // one prize for the winner: chips count like money, and A-10 calls
    const wFold = icm([20, 23, 19, 18], [100])[3], wWon = icm([20, 19, 41], [100])[2];
    near(wFold / wWon, 0.44);
    expect(equityOf('Ah Td', BTN)).toBeGreaterThan(0.5);
    // ten players and three prizes: the gap is small
    const ten = Array(10).fill(20), early = icm(ten, PRIZES)[0] / icm([40, ...Array(8).fill(20)], PRIZES)[0];
    expect(early).toBeGreaterThan(0.5); expect(early).toBeLessThan(0.56);
    expect(25 / win).toBeGreaterThan(0.64);
  }, 120000);
});
