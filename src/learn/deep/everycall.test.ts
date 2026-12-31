import { describe, expect, it } from 'vitest';
import { DECK, bestHand } from '../../lib/cards';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, near, nameOfHand, winner } from './check';
import { LESSON, MORE } from './everycall';

/** The share of the pot that As Ah wins against `n` random hands, with no more betting. Fixed seed. */
function aces(n: number, runs = 20000) {
  let seed = 11, share = 0;
  for (let i = 0; i < runs; i++) {
    const d = (DECK as string[]).filter((c) => c !== 'As' && c !== 'Ah');
    for (let k = 0; k < n * 2 + 5; k++) { seed = (seed * 48271) % 2147483647; const j = k + (seed % (d.length - k)); [d[k], d[j]] = [d[j], d[k]]; }
    const b = d.slice(n * 2, n * 2 + 5), me = bestHand(['As', 'Ah', ...b])!.score;
    const o = Array.from({ length: n }, (_, p) => bestHand([d[2 * p], d[2 * p + 1], ...b])!.score);
    if (me >= Math.max(...o)) share += 1 / (1 + o.filter((x) => x === me).length);
  }
  return share / runs;
}
const spot = (i: number) => LESSON.spots[i] as HandSpot;

describe('everycall', () => {
  checkLesson('everycall', LESSON, MORE);

  it('A-A against 1, 3 and 4 random hands, and what that earns', () => {
    const got = [1, 3, 4].map((n) => aces(n));
    MORE[1].bars!.forEach((b, i) => near(got[i], b.v, 0.008));
    // each player puts in 10, so the pot is 10 for each of them
    [[1, 7], [3, 16], [4, 18]].forEach(([n, gain], i) => near(got[i] * 10 * (n + 1) - 10, gain, 0.5));
    expect(Math.round((1 - MORE[1].bars![2].v) * 100)).toBe(44);
    near((1 - got[2]) ** 2, 1 / 5, 0.02);
  }, 60000);

  it('the example and the sizes', () => {
    const h = LESSON.example!.hand!;
    expect(tableOf({ ...h, acts: [[...h.acts[0], 'CO raises to 14', 'BTN folds', 'SB folds', 'BB folds', 'UTG calls', 'HJ calls']] }).pot).toBe(45);
    expect(MORE[0].sum!.reduce((a, x) => a + x[1], 0)).toBe(14);
    expect(tableOf(spot(0)).toCall).toBe(2);
    expect(tableOf(spot(0)).live.length).toBe(5);
  });

  it('the pots and hands of the questions', () => {
    expect(tableOf(spot(1)).pot).toBe(40);
    expect(nameOfHand('Ac Kd 9h 8h 4c')).toMatch(/high/i);
    expect(tableOf(spot(2)).pot).toBe(25);
    expect(nameOfHand('5s 5d Kh 8h 5c')).toMatch(/three/i);
  });

  it('the raise on the turn', () => {
    const s = LESSON.spots[3] as ChoiceSpot, t = tableOf(s.hand!);
    expect(t.toCall).toBe(80);
    near(t.toCall / (t.pot + t.toCall), 0.26);
    // against three of a kind or two pair, count the river cards that save the aces
    const board = s.board!.join(' ');
    for (const them of ['7h 7s', 'Td 7h']) {
      const rest = (DECK as string[]).filter((c) => !`Ad Ac ${them} ${board}`.split(' ').includes(c));
      const wins = rest.filter((c) => winner('Ad Ac', them, `${board} ${c}`) === 'a').length;
      expect(wins / rest.length, them).toBeLessThan(0.26);
    }
  });

});
