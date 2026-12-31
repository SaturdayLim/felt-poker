import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, equityOf, near, ways, winner } from './check';
import { LESSON, MORE } from './riveroptions';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };
const count = (hands: string[], seen: string) => hands.reduce((n, h) => n + ways(h, seen), 0);
const beats = (me: string, them: string[], board: string) => { for (const t of them) expect(winner(me, t, board), `${me} against ${t}`).toBe('a'); };
const loses = (me: string, them: string[], board: string) => { for (const t of them) expect(winner(me, t, board), `${me} against ${t}`).toBe('b'); };

describe('riveroptions', () => {
  checkLesson('riveroptions', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: 8 is about a third of 25, and a weaker king, a jack or an 8 is behind
    expect(tableOf(LESSON.example!.hand!)).toMatchObject({ pot: 25, toCall: 0 });
    near(8 / 25, 1 / 3, 0.02);
    beats('Kc 9c', ['Kd 6d', 'Qs Js', 'Ah 8h'], 'Kh 8d 4s 2c Jh');
    // question 1: 8 is about a third of 25; many more worse pairs than better queens
    expect(tableOf(q1.hand!).pot).toBe(25);
    near(8 / 25, 1 / 3, 0.02);
    const b1 = 'Qs 8h 4c 2d 3h';
    beats('Qd Td', ['Ah 8d', 'Kh 8d', 'Jh 8d', '9h 8d', '9h 9d'], b1);
    loses('Qd Td', ['Ah Qh', 'Kh Qh', 'Qh Jh'], b1);
    expect(count(['A8', 'K8', 'J8', 'T8', '98', '87', '99', '77', '66', '55'], `Qd Td ${b1}`)).toBeGreaterThan(2 * count(['AQ', 'KQ', 'QJ'], `Qd Td ${b1}`));
    // question 2: the spade draw and Q-J missed, and a pair of 10s beats them
    expect(tableOf(q2.hand!).pot).toBe(25);
    beats('Ah Th', ['As 8s', 'Qd Jd'], 'Ks Ts 4d 2c 3h');
    loses('Ah Th', ['Ad Kd'], 'Ks Ts 4d 2c 3h');
    // question 3: 30 into 49, behind an ace and a flush
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 79, toCall: 30 });
    loses('Jd Td', ['As Ks', 'Kh Qh'], 'Jc 7h 4h 9s Ah');
    // question 4: 24 more into 65, so 27 in 100
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 65, toCall: 24 });
    near(price(q4.hand!), 0.27);
    expect(equityOf('Ac 8c', ['AK', 'AQ', 'AJ', 'A6', 'JJ', '66'], 'As Jd 6h 3c 2s')).toBeLessThan(0.1);
    // card 1: bet 8 against 7 worse and 3 better hands; check and call 18 loses to all 3 that bet
    expect([7 * 8, 3 * 8, 7 * 8 - 3 * 8, 3 * 18]).toEqual([56, 24, 32, 54]);
    expect(MORE[0].bars!.map((b) => b.v)).toEqual([0.7, 0.3]);
    // card 2: the queen makes the jack second pair, and a 7 or a weaker jack is behind
    expect(tableOf(MORE[1].hand!).pot).toBe(25);
    beats('Js 9s', ['Ah 7h', 'Jh 8h'], 'Jc 7d 4h 2s Qd');
    // card 3: 16 to call a pot that becomes 56
    expect(MORE[2].pay).toEqual([24 + 16, 16]);
    near(16 / 56, 0.29);
  });
});
