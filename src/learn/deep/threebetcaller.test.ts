import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, near, ways, winner } from './check';
import { LESSON, MORE } from './threebetcaller';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
/** A player who raises back with the biggest hands only. */
const QUIET = ['QQ', 'KK', 'AA', 'AK'];

describe('threebetcaller', () => {
  checkLesson('threebetcaller', LESSON, MORE);
  it('the pots, prices and SPR are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the second raise: 12 to call, and the pot is 37 after the call, with 182 behind
    expect(tableOf(q1.hand!)).toMatchObject({ pot: 25, toCall: 12 });
    near(182 / 37, 5, 0.15);
    // one raise and one call: 13 with 194 behind
    expect(6 + 6 + 1).toBe(13);
    near(194 / 13, 15, 0.1);
    // the flop bets of 12
    for (const s of [LESSON.example!, q2, q3]) expect(tableOf(s.hand!)).toMatchObject({ pot: 49, toCall: 12 });
    near(price(q2.hand!), 0.2);
    // the all-in with 100 chips: 82 behind, about twice the pot
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 119, toCall: 82 });
    near(82 / 37, 2.2, 0.05);
    near(price(q4.hand!), 0.41);
    // three bets that use the 182 chips
    expect(25 + 60 + 97).toBe(182);
    // the last card: 200 chips in all
    expect(tableOf(MORE[2].hand!)).toMatchObject({ pot: 244, toCall: 157 });
    expect(18 + 25 + 157).toBe(200);
  });
  it('the hands win and lose as the text says', () => {
    // example: A-K beats Q-Q and a lower side card, and A-A and K-K are ahead
    expect(winner('As Ks', 'Qh Qd', 'Kh 8d 3c 5s 2h')).toBe('a');
    expect(winner('As Ks', 'Kc Qd', 'Kh 8d 3c 5s 2h')).toBe('a');
    expect(equityOf('As Ks', QUIET, 'Kh 8d 3c')).toBeGreaterThan(0.5);
    // question 1: J-J against A-K before the flop
    expect(equityOf('Jh Jc', ['AK'])).toBeGreaterThan(0.53);
    // question 2: A-Q beats A-K, loses to A-A and K-K, and has far more than the price
    expect(winner('Ad Qd', 'As Ks', 'Qc 8h 3s 5d 2c')).toBe('a');
    for (const h of ['As Ah', 'Ks Kh']) expect(winner('Ad Qd', h, 'Qc 8h 3s 5d 2c')).toBe('b');
    expect(equityOf('Ad Qd', QUIET, 'Qc 8h 3s')).toBeGreaterThan(0.4);
    // question 3: K-Q has nothing on an ace board
    expect(equityOf('Kh Qh', [...QUIET, 'AQ'], 'As 8c 3d')).toBeLessThan(0.1);
    // question 4: against a player who goes all-in with draws and pairs, the call is far ahead of its price
    expect(equityOf('Ah Qh', ['QQ', 'KK', 'AA', 'AK', 'KQ', 'QJ', 'JJ', 'TT', '99', '88', '7s 6s', 'As Js', 'Ks Ts'], 'Qs 7s 4d')).toBeGreaterThan(0.6);
    // the last card: the big pairs all beat the pair of queens that A-Q makes, and Q-Q is the rarest of them
    expect([ways('QQ', 'Ac Qc Qd 8h 3c 5s'), ways('KK', 'Ac Qc Qd 8h 3c 5s'), ways('AA', 'Ac Qc Qd 8h 3c 5s')]).toEqual([1, 6, 3]);
    for (const h of ['Qs Qh', 'Ks Kh', 'As Ah']) expect(winner('Ac Qc', h, 'Qd 8h 3c 5s 2d')).toBe('b');
    expect(equityOf('Ac Qc', ['QQ', 'KK', 'AA'], 'Qd 8h 3c 5s')).toBeLessThan(0.1);
    // a pocket pair flops three of a kind about 1 time in 8
    near(1 - choose(48, 3) / choose(50, 3), 1 / 8.5, 0.002);
  });
});
