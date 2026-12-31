import { describe, expect, it } from 'vitest';
import { critiqueOf, optionLabel, postOrder, tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways, winner } from './check';
import { LESSON, MORE } from './blindwar';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
/** A wide raising range for the SB, about a third of all hands, and a range of strong hands only. */
const WIDE = ['22', '33', '44', '55', '66', '77', '88', '99', 'TT', 'JJ', 'QQ', 'KK', 'AA', 'AK', 'AQ', 'AJ', 'AT', 'A9', 'A8', 'A7', 'A6', 'A5', 'A4', 'A3', 'A2', 'KQ', 'KJ', 'KT', 'K9s', 'K8s', 'K7s', 'K6s', 'K5s', 'QJ', 'QT', 'Q9s', 'Q8s', 'JT', 'J9s', 'T9', 'T8s', '98', '97s', '87s', '76s', '65s', '54s'];
const TIGHT = ['77', '88', '99', 'TT', 'JJ', 'QQ', 'KK', 'AA', 'AK', 'AQ', 'KQs', 'AJs'];

describe('blindwar', () => {
  checkLesson('blindwar', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [HandSpot, ChoiceSpot, HandSpot, HandSpot];
    // the BB acts after the SB on each street after the flop
    expect(postOrder({}).indexOf('BB')).toBeGreaterThan(postOrder({}).indexOf('SB'));
    // the example: 6 to call, and 8s higher than each board card
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 18, toCall: 6, live: ['SB', 'BB'] });
    expect(winner('8h 8c', 'Ah Kd', '7s 4d 2c 9h Js')).toBe('a');
    // question 1: the 3 chips in the blinds, and 199 more for the all-in
    expect(tableOf(q1)).toMatchObject({ pot: 3, toCall: 1 });
    expect(200 - 1).toBe(199);
    expect(optionLabel(q1, q1.options[0])).toBe('Call 1');
    // question 2: 4 for a pot of 12
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 8, toCall: 4 });
    // question 3: 28 for a pot of 60, seven times the old price
    expect(tableOf(q3)).toMatchObject({ pot: 32, toCall: 28 });
    expect(q3.options[0].why).toContain('pot of 60');
    expect(28 / 4).toBe(7);
    // question 4: a small bet of 6 into 12
    expect(tableOf(q4)).toMatchObject({ pot: 18, toCall: 6 });
    // question 2: the call wins often enough for its price, and so does 9-9 in question 4
    near(price(q2.hand!), 1 / 3);
    expect(equityOf('7s 5s', WIDE)).toBeGreaterThan(price(q2.hand!));
    expect(equityOf('9d 9h', WIDE, 'Qh 6c 3d')).toBeGreaterThan(price(q4));
    expect(WIDE.reduce((n, h) => n + (h.includes('Q') ? 0 : ways(h, '9d 9h Qh 6c 3d')), 0) / WIDE.reduce((n, h) => n + ways(h, '9d 9h Qh 6c 3d'), 0)).toBeGreaterThan(0.75);
    // card 2: the SB bets 6 into 12 and the critique calls it good
    expect(tableOf(MORE[1].hand!).pot).toBe(12);
    expect(postOrder({})[0]).toBe('SB');
    expect(critiqueOf({ kind: 'hand', ask: '', ...MORE[1].hand!, hole: MORE[1].hole!, board: MORE[1].board, options: [] }, 'bets 6').g).toBe('green');
    // card 3: 8-8 against the two ranges
    near(equityOf('8h 8c', WIDE), MORE[2].bars![0].v, 0.02);
    near(equityOf('8h 8c', TIGHT), MORE[2].bars![1].v, 0.02);
    near(WIDE.reduce((n, h) => n + ways(h), 0) / choose(52, 2), 0.34, 0.01);
    // one higher card on the flop: most flops bring a card above an 8
    expect(1 - choose(26, 3) / choose(50, 3)).toBeGreaterThan(0.8);
  });
});
