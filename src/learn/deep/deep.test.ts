import { describe, expect, it } from 'vitest';
import { DECK } from '../../lib/cards';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, equityOf, near, score, winner } from './check';
import { LESSON, MORE } from './deep';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
/** No two other cards make a better hand than `hole` on this board. */
const isBest = (hole: string, board: string) => {
  const seen = `${hole} ${board}`.split(' '), d = (DECK as string[]).filter((c) => !seen.includes(c)), mine = score(`${hole} ${board}`);
  return d.every((a, i) => d.slice(i + 1).every((b) => score(`${a} ${b} ${board}`) <= mine));
};

describe('deep', () => {
  checkLesson('deep', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, HandSpot];
    // 300 to 600 chips at a big blind of 2
    expect([300 / 2, 600 / 2]).toEqual([150, 300]);
    // the example: the best possible hand, and a raise the stack covers
    expect(isBest('Ah 5h', 'Jh 8h 2c 3h')).toBe(true);
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 60, toCall: 25 });
    expect(winner('Ah 5h', 'Kh Qh', 'Jh 8h 2c 3h')).toBe('a');
    expect(winner('Ah 5h', '8s 8d', 'Jh 8h 2c 3h')).toBe('a');
    // question 1: 66 to call, 485 left at the start of the turn
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 145, toCall: 66 });
    expect(500 - 6 - 9).toBe(485);
    for (const h of ['Jh 7h', 'Js 3s', '7h 6h', '3h 3d', '7h 7c', '6h 6c', '5h 4h']) expect(winner('As Ah', h, 'Jd 7s 3c 6d'), h).toBe('b');
    expect(equityOf('As Ah', ['J7', '76', '77', '66', '33'], 'Jd 7s 3c 6d')).toBeLessThan(0.15);
    // question 2: three kings is the best possible hand, and two pair and a smaller set lose to it
    expect(isBest('Kh Kd', 'Kc 7d 2s 9h 4c')).toBe(true);
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 129, toCall: 50 });
    expect(winner('Kh Kd', '9s 7s', 'Kc 7d 2s 9h 4c')).toBe('a');
    expect(winner('Kh Kd', '7h 7c', 'Kc 7d 2s 9h 4c')).toBe('a');
    expect(q2.options[2].right).toBe(true);
    // question 3: A-4 of one suit makes the highest flush
    expect(isBest('Ah 4h', 'Jh 8h 2c 3h')).toBe(true);
    expect(q3.options[0].right).toBe(true);
    // question 4: 45 more into the pot, and only 60 chips of theirs at risk
    expect(tableOf(q4)).toMatchObject({ pot: 76, toCall: 45 });
    expect(6 + 54).toBe(60);
    near(price(q4), 0.37);
    expect(equityOf('Ac Ad', ['AJ', 'KJ', 'QJ', 'JT', 'J9', '98s', '77'], 'Jd 7s 3c')).toBeGreaterThan(0.6);
    // card 1: three bets of the pot from 15, each called
    let pot = 15, mine = 6;
    const bets = [0, 1, 2].map(() => { const b = pot; pot += 2 * b; mine += b; return b; });
    expect(bets).toEqual([15, 45, 135]);
    expect(MORE[0].sum!.map((x) => x[1])).toEqual(bets);
    expect(mine).toBe(201);
    expect(500 - mine).toBe(299);
    expect(tableOf({ pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds']] }).pot).toBe(15);
    // card 2: 35 in the pot, 105 after a called bet of 35
    expect(tableOf(MORE[1].hand!).pot).toBe(35);
    expect(35 + 35 + 35).toBe(105);
    // card 3
    expect(80 + 520).toBe(600);
  });
});
