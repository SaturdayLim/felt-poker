import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, near, ways, winner } from './check';
import { LESSON, MORE } from './bluffratio';

/** The share a call must win. */
const need = (pot: number, bet: number) => bet / (pot + 2 * bet);

describe('bluffratio', () => {
  checkLesson('bluffratio', LESSON, MORE);
  it('the figures are right', () => {
    const [q1, q2, q3] = LESSON.spots as [ChoiceSpot, ChoiceSpot, ChoiceSpot, ChoiceSpot];
    // the rule: pot 1 in 3 (1 bluff for 2), half pot 1 in 4 (1 for 3)
    near(need(60, 60), 1 / 3); near(need(60, 30), 1 / 4);
    // the chips: a caller breaks even
    expect(120 - 2 * 60).toBe(0); expect(90 - 3 * 30).toBe(0);
    // the example: 60 in the pot, A-K has 12 ways, half pot takes 4 bluffs, Q-J has 16 and 4 are of one suit
    const ex = LESSON.example!, b = ex.board!.join(' ');
    expect(tableOf(ex.hand!).pot).toBe(60);
    expect(ways('AK', b)).toBe(12); expect(ways('AK', b) / 3).toBe(ways('QJs', b)); expect(ways('QJs', b)).toBe(4);
    expect(ways('QJ', b) - 4).toBe(12);
    expect(winner('Ah Kc', 'Qh Jh', b)).toBe('a');
    // question 1: 24 good ways, pot size bet
    expect(q1.chips).toEqual({ pot: 40, bet: 40 });
    near(12 / 36, 1 / 3); near(8 / 32, 1 / 4); expect(12 - 8).toBe(4);
    // question 2: half pot
    expect(q2.chips).toEqual({ pot: 40, bet: 20 });
    near(8 / 32, need(40, 20)); expect(8 - 6).toBe(2);
    // question 3: the flush draw missed and J high has no pair
    expect(q3.board!.filter((c) => c[1] === 's')).toHaveLength(2);
    expect(winner(q3.hole!.join(' '), '3h 3c', q3.board!.join(' '))).toBe('b');
    // question 4: half of the bets are bluffs, more than the 1 in 3 a call needs
    expect(1 / 2).toBeGreaterThan(need(60, 60));
    // card 1
    expect(MORE[0].pay).toEqual([120, 60, 'They']);
    // card 2: 60 in the pot, K-9 9 ways, 7-7 3 ways, 6-5 16 ways
    const m = MORE[1], mb = m.board!.join(' ');
    expect(tableOf(m.hand!).pot).toBe(60);
    expect(ways('K9', mb)).toBe(9); expect(ways('77', mb)).toBe(3);
    expect((ways('K9', mb) + ways('77', mb)) / 2).toBe(6);
    expect(ways('65', mb)).toBe(16); expect(16 - 6).toBe(10);
    expect(winner('Kd 9d', '6h 5h', mb)).toBe('a'); expect(winner('7d 7h', '6h 5h', mb)).toBe('a');
  });
});
