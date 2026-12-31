import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, icm, near, ways } from './check';
import { LESSON, MORE } from './bubble';

const PRIZES = [50, 30, 20];
const worth = (stacks: number[], i: number) => icm(stacks, PRIZES)[i];
const R = '23456789TJQKA';
const pairs = (from: string) => [...R.slice(R.indexOf(from))].map((x) => x + x);
const ANY = [...R].flatMap((a, i) => [...R.slice(0, i + 1)].map((b) => a + b));
/** A big stack that goes all-in with about 3 hands in 10. */
const WIDE = [...pairs('2'), ...'KQJT98765432'.split('').map((r) => `A${r}`), 'KQ', 'KJ', 'KT', 'QJ', 'QT', 'JT', 'K9s', 'K8s', 'K7s', 'Q9s', 'J9s', 'T9s', '98s', '87s', '76s'];
/** A middle stack that calls a small stack with good hands. */
const TIGHT = [...pairs('7'), 'AK', 'AQ', 'AJ', 'ATs'];
const share = (r: string[]) => r.reduce((t, h) => t + ways(h), 0) / choose(52, 2);

describe('bubble', () => {
  checkLesson('bubble', LESSON, MORE);
  it('the price in chips and in prize money', () => {
    const [q1, , , q4] = LESSON.spots as ChoiceSpot[];
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 33, toCall: 28 });
    near(28 / 61, 0.46);
    // seats in the lists: UTG, BTN, SB, BB
    const fold = worth([30, 83, 9, 28], 3), win = worth([30, 50, 9, 61], 3), lose = worth([30, 111, 9, 0], 3);
    near(fold, 25, 0.6); near(win, 34, 0.6); expect(lose).toBe(0);
    near(fold / win, 0.73, 0.006);
    near(share(WIDE), 0.3, 0.02);
    for (const h of ['Ah Qd', 'Jh Js']) expect(equityOf(h, WIDE, '', 20000)).toBeLessThan(0.71);
    near(equityOf('Ah Qd', WIDE), 0.6, 0.02);
    // against any two cards J-J is enough
    expect(equityOf('Jh Js', ANY, '', 20000)).toBeGreaterThan(0.75);
    // three left, all paid (BTN, SB, BB): losing still pays 20 and the price drops to about 55 in 100
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 33, toCall: 28 });
    const f = worth([83, 39, 28], 2), w = worth([50, 39, 61], 2);
    near((f - 20) / (w - 20), 0.55);
    expect(equityOf('As Qc', WIDE, '', 20000)).toBeGreaterThan(0.58);
  }, 60000);
  it('the big stack earns by putting the others all-in, even with weak cards', () => {
    // BTN raises to 30 over SB 10 and BB 30. The SB calls with good hands, the BB only with the best.
    const SB = [...pairs('5'), 'AK', 'AQ', 'AJ', 'AT', 'A9', 'A8', 'KQ', 'KJs'], BB = [...pairs('T'), 'AK'];
    const fold = worth([30, 80, 9, 31], 1);
    for (const h of ['7h 2d', 'Jd 8c', 'Kh 5h']) {
      const q = share(SB), r = share(BB), e = equityOf(h, SB, '', 20000), eb = equityOf(h, BB, '', 20000);
      const sb = e * worth([30, 92, 0, 28], 1) + (1 - e) * worth([30, 70, 21, 29], 1);
      const bb = eb * worth([30, 111, 9, 0], 1) + (1 - eb) * worth([30, 50, 9, 61], 1);
      expect(q * sb + (1 - q) * (r * bb + (1 - r) * worth([30, 83, 9, 28], 1)), h).toBeGreaterThan(fold);
    }
  }, 60000);
  it('the shortest stack earns by going all-in first', () => {
    // UTG 10 chips, then BTN 80, SB 30, BB 30. The BTN calls wide and the blinds call tight.
    const fold = worth([10, 80, 29, 31], 0);
    for (const h of ['Ac 8d', 'Ks Td', 'Ah 2d', '2h 2d', 'Qh Th', 'Jh Th']) {
      let v = 0, p = 1;
      [{ r: WIDE, won: [23, 70, 29, 28] }, { r: TIGHT, won: [22, 80, 20, 28] }, { r: TIGHT, won: [21, 80, 29, 20] }].forEach((c) => {
        const q = share(c.r);
        v += p * q * equityOf(h, c.r, '', 20000) * worth(c.won, 0);
        p *= 1 - q;
      });
      v += p * worth([13, 80, 29, 28], 0);
      expect(v, h).toBeGreaterThan(fold);
    }
    // with a stack of 3 chips about to go out, waiting is worth more than the all-in with K-10
    const wait = worth([10, 80, 57, 3], 0);
    const q = share(WIDE), e = equityOf('Ks Td', WIDE, '', 20000);
    const push = q * e * worth([23, 70, 54, 3], 0) + (1 - q) * worth([13, 80, 54, 3], 0);
    expect(wait).toBeGreaterThan(push);
  }, 90000);
});
