import { describe, expect, it } from 'vitest';
import { tableOf, type HandSpot } from '../spots';
import { checkLesson, near, nextCards, winner } from './check';
import { LESSON, MORE } from './crowdsize';

/** The price for each caller in turn: the bet, against the pot after that call. */
const ladder = (pot: number, bet: number) => [1, 2, 3].map((n) => bet / (pot + bet + n * bet));
const flush = (hole: string, board: string) => nextCards(`${hole} ${board}`, (c) => c[1] === 'h').length / 47;
const spot = (i: number) => LESSON.spots[i] as Extract<(typeof LESSON.spots)[number], { kind: 'choice' }>;
const tableAt = (i: number) => { const s = LESSON.spots[i]; return tableOf(s.kind === 'choice' ? s.hand! : (s as HandSpot)); };

describe('crowdsize', () => {
  checkLesson('crowdsize', LESSON, MORE);
  it('the price ladder is right', () => {
    expect(tableOf(LESSON.example!.hand!).pot).toBe(24);
    const [a, b, c] = ladder(24, 12);
    near(a, 0.25); near(b, 0.2); near(c, 0.17);
    const [x, y, z] = ladder(24, 18);
    near(x, 0.3); near(y, 0.23); near(z, 0.19);
    near(ladder(24, 24)[2], 0.2);
    expect(MORE[0].sum!.reduce((s, [, v]) => s + v, 0)).toBe(72);
    near(flush('Ah 6h', 'Qh 8h 2c'), 0.19);
    expect(ladder(24, 12)[2]).toBeLessThan(9 / 47);
    near((9 / 47) * 72 - 12, 1.8, 0.05);
    near(18 / 96, 9 / 47);
    expect(ladder(24, 24)[2]).toBeGreaterThan(9 / 47);
  });
  it('the example and the questions hold', () => {
    expect(winner('9s 9c', 'Ks Qd', 'Kh 9h 4d')).toBe('a');
    expect(winner('Jc Tc', 'Ad Jd', 'Jh Th 5s')).toBe('a');
    expect(winner('Jc Tc', 'Ah 2h', 'Jh Th 5s')).toBe('a');
    for (const i of [0, 1]) expect(tableAt(i).pot).toBe(24);
    expect(24 + 5 + 5).toBe(34);
    expect(tableAt(2)).toMatchObject({ pot: 60, toCall: 12 });
    near(12 / (60 + 12), 0.17);
    near(nextCards('6c 5c 9h 8h 2s', (c) => c[0] === '7').length / 47, 0.09);
    expect(nextCards('6c 5c 9h 8h 2s', (c) => c[0] === '7')).toHaveLength(4);
    expect(winner('6c 5c', 'Jd Td', '9h 8h 2s 7c')).toBe('b');
    expect(tableAt(3).pot).toBe(13);
    near(4 / (13 + 4), 0.24); near(13 / (13 + 13), 0.5);
    expect(0.5 * 13 - 0.5 * 4).toBeGreaterThan(0.5 * 13 - 0.5 * 13);
    expect(spot(2).options[2].right).toBe(true);
  });
  it('a bluff needs every player to fold', () => {
    near(0.5 ** 2, 0.25); near(0.5 ** 3, 0.125);
    near(12 / (24 + 12), 1 / 3);
  });
});
