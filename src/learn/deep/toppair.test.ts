import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, equityOf, near, nextCards } from './check';
import { LESSON, MORE } from './toppair';

const price = (s: Parameters<typeof tableOf>[0]) => { const t = tableOf(s); return t.toCall / (t.pot + t.toCall); };

describe('toppair', () => {
  checkLesson('toppair', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3, q4] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the example: a bet of 12 is half of the pot
    expect(tableOf(LESSON.example!.hand!).pot).toBe(24);
    // question 1: 12 is half of 24, 48 is twice the pot
    expect(tableOf(q1.hand!).pot).toBe(24);
    // question 2: 50 to call, the BTN still to act
    expect(tableOf(q2.hand!)).toMatchObject({ pot: 90, toCall: 50 });
    expect(tableOf(q2.hand!).live).toContain('BTN');
    near(price(q2.hand!), 0.36);
    // question 3: 16 to call, with three others in
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 73, toCall: 16 });
    expect(tableOf(q3.hand!).live).toHaveLength(4);
    near(price(q3.hand!), 0.18);
    // questions 2 and 3: the hands that bet and raise are ahead, and A-6 is behind each of the hands named
    expect(equityOf('Ad Qc', ['AJ', 'A9', 'J9', '99', 'JJ', 'AK'], 'As Jh 9h')).toBeLessThan(0.25);
    expect(equityOf('Ac 6c', ['AK', 'AQ', 'AJ', 'AT', 'A9', 'T9'], 'Ah Th 9s')).toBeLessThan(0.25);
    // question 4: a small bet, 6 into 19
    expect(tableOf(q4.hand!)).toMatchObject({ pot: 25, toCall: 6 });
    // two kings left in 47 cards: one random hand, then three
    near(1 - choose(45, 2) / choose(47, 2), 0.08);
    near(1 - choose(45, 6) / choose(47, 6), 0.24);
    // the K-Q hand: 16 into 24, and the flush draw
    expect(tableOf(MORE[1].hand!).pot).toBe(24);
    expect(24 + 16 + 16).toBe(56);
    near(16 / 56, 0.29);
    near(nextCards('Ah 2h Kc 8h 3h', (c) => c[1] === 'h').length / 47, 0.19);
  });
});
