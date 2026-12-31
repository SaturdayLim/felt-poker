import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot, type HandSpot } from '../spots';
import { checkLesson, nameOfHand, near, winner } from './check';
import { LESSON, MORE } from './solver';

describe('solver', () => {
  checkLesson('solver', LESSON, MORE);
  it('the figures are right', () => {
    const [, q2, q3] = LESSON.spots as [ChoiceSpot, HandSpot, ChoiceSpot, ChoiceSpot];
    // the example: 4 into 13 needs a fold 4 times in 17
    expect(tableOf(LESSON.example!.hand!).pot).toBe(13);
    near(4 / (13 + 4), 0.24);
    // question 2: four callers, and the two before you have checked
    expect(tableOf(q2)).toMatchObject({ pot: 30, toCall: 0 });
    expect(tableOf(q2).live).toHaveLength(5);
    // question 3: the three of a kind wins, and the missed 8-7 ends with no pair
    expect(nameOfHand('9s 9d Ah 9h 5c 3d Jc')).toMatch(/three/i);
    expect(nameOfHand(`8s 7d ${q3.board!.join(' ')}`)).toMatch(/high/i);
    expect(nameOfHand(`Kc Jd ${q3.board!.join(' ')}`)).toMatch(/pair/i);
    // card 2: the three 4s beat one pair of 9s, and the missed Q-J loses to it
    const river = MORE[1].board!.join(' ');
    expect(winner('4c 4h', 'As 9d', river)).toBe('a');
    expect(winner('Qs Jh', 'As 9d', river)).toBe('b');
    expect(nameOfHand(`Qs Jh ${river}`)).toMatch(/high/i);
    // card 3: half the pot has to work 1 time in 3, and four folds in a row are about 13 in 100
    near(0.5 / 1.5, 1 / 3);
    near(0.6 ** 4, 0.13);
    expect(tableOf(MORE[2].hand!).pot).toBe(30);
    expect(tableOf(MORE[2].hand!).live).toHaveLength(5);
    expect(nameOfHand(`As Ts ${MORE[2].board!.join(' ')}`)).toMatch(/high/i);
    // question 4: 600 is three times 200
    expect(600 / 200).toBe(3);
  });
});
