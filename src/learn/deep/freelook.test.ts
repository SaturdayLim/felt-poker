import { describe, expect, it } from 'vitest';
import { critiqueOf, tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, nameOfHand, near, winner } from './check';
import { LESSON, MORE } from './freelook';

const spot = (i: number) => LESSON.spots[i] as ChoiceSpot;
const pot = (acts: string[][]) => tableOf({ pos: 'BB', acts }).pot;
const five = (hole?: readonly string[], board?: readonly string[]) => nameOfHand([...hole!, ...board!].join(' '));

describe('freelook', () => {
  checkLesson('freelook', LESSON, MORE);
  it('the sizes are 8 plus 2 for each limper', () => {
    expect([1, 2].map((n) => 8 + 2 * n)).toEqual([10, 12]);
    expect(MORE[0].sum!.reduce((a, x) => a + x[1], 0)).toBe(12);
  });
  it('the example pot is 7 and the hand is a pair of kings, ahead of the hands that can call', () => {
    expect(pot([LESSON.example!.hand!.acts[0]])).toBe(7);
    expect(five(LESSON.example!.hole, LESSON.example!.board)).toMatch(/^pair$/i);
    for (const worse of ['Kh Tc', 'Ah 8h']) expect(winner('Ks Jd', worse, 'Kd 8c 3s')).toBe('a');
  });
  it('the pot after the called raise is 27 and A-Q has a pair of aces', () => {
    expect(pot([MORE[1].hand!.acts[0]])).toBe(27);
    expect(five(MORE[1].hole, MORE[1].board)).toMatch(/pair/i);
    near(15 / 27, 0.55, 0.01);
    // a bet of 9 with nothing needs a fold 1 time in 4
    near(9 / (27 + 9), 1 / 4);
  });
  it('7-4 has two pair', () => expect(five(MORE[2].hole, MORE[2].board)).toMatch(/two pair/i));
  it('a pot bet needs 1 win in 3', () => near(7 / (7 + 7 + 7), 1 / 3));
  it('the questions hold', () => {
    expect(tableOf({ pos: 'BB', acts: spot(0).hand!.acts }).pot).toBe(7);
    // 2 more for a player who has 2 in
    expect(tableOf({ pos: 'HJ', acts: [['HJ calls', 'BB raises to 4']] }).toCall).toBe(2);
    expect(tableOf({ pos: 'BB', acts: spot(1).hand!.acts }).toCall).toBe(0);
    expect(five(spot(3).hole, spot(3).board)).toMatch(/^pair$/i);
    expect(spot(3).hole!.some((c) => c[0] === spot(3).board![0][0])).toBe(true);
    const t = tableOf({ pos: 'BB', acts: spot(3).hand!.acts });
    expect([t.pot, t.toCall]).toEqual([21, 7]);
  });
  it('records where the critique grades differently', () => {
    const ask = (i: number, did: string) => { const s = spot(i); return critiqueOf({ kind: 'hand', ask: '', pos: 'BB', hole: s.hole!, board: s.board, acts: s.hand!.acts, options: [] } as HandSpot, did).g; };
    expect([ask(0, 'checks'), ask(0, 'raises to 4'), ask(0, 'raises to 12')]).toEqual(['green', 'blue', 'green']);
    expect([ask(1, 'checks'), ask(1, 'raises to 10'), ask(1, 'folds')]).toEqual(['green', 'green', 'blue']);
    expect([ask(3, 'folds'), ask(3, 'calls'), ask(3, 'raises to 30')]).toEqual(['blue', 'green', 'green']);
  });
});
