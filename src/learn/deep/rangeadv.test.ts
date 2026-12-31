import { describe, expect, it } from 'vitest';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, choose, nameOfHand, near, ways } from './check';
import { LESSON, MORE } from './rangeadv';

const ACES = 'Ah Kd 9c', LOW = '6h 5d 4c';
const total = (hands: string[], board: string) => hands.reduce((n, h) => n + ways(h, board), 0);
/** Every way to hold each class on this board, so that the test can name the hand it makes. */
function makes(hands: string[], board: string, name: RegExp) {
  const deck = [...'23456789TJQKA'].flatMap((r) => [...'shdc'].map((s) => r + s)).filter((c) => !board.split(' ').includes(c));
  let n = 0;
  for (const h of hands) deck.forEach((a, i) => deck.slice(i + 1).forEach((b) => {
    const is = (a[0] === h[0] && b[0] === h[1]) || (a[0] === h[1] && b[0] === h[0]);
    if (is && (h[2] !== 's' || a[1] === b[1])) { expect(nameOfHand(`${a} ${b} ${board}`)).toMatch(name); n++; }
  }));
  expect(n).toBe(total(hands, board));
  return n;
}

describe('rangeadv', () => {
  checkLesson('rangeadv', LESSON, MORE);
  it('counts A-K-9', () => {
    const mine = [makes(['AA', 'KK', '99'], ACES, /three/i), makes(['AK', 'A9s'], ACES, /two pair/i)];
    const theirs = [makes(['99'], ACES, /three/i), makes(['A9s', 'K9s'], ACES, /two pair/i)];
    expect(mine).toEqual([9, 11]);
    expect(theirs).toEqual([3, 4]);
    near((9 + 11) / (3 + 4), 2.86, 0.05);
    // a BB who only calls with A-A, K-K and A-K
    expect(total(['AA', 'KK', '99', 'AK', 'A9s', 'K9s'], ACES)).toBe(22);
  });
  it('counts 6-5-4', () => {
    const mine = [makes(['66', '55', '44'], LOW, /three/i), makes(['65s'], LOW, /two pair/i), makes(['87s'], LOW, /straight/i)];
    const theirs = [makes(['66', '55', '44'], LOW, /three/i), makes(['65s', '64s', '54s'], LOW, /two pair/i), makes(['87'], LOW, /straight/i)];
    expect(mine).toEqual([9, 2, 4]);
    expect(theirs).toEqual([9, 6, 16]);
    expect([9 + 2 + 4, 9 + 6 + 16]).toEqual([15, 31]);
    near(31 / 15, 2, 0.1);
  });
  it('counts the pairs and the two pairs', () => {
    const [q1] = LESSON.spots as ChoiceSpot[];
    expect(total(['QQ', '88', '33'], q1.board!.join(' '))).toBe(9);
    expect(ways('QQ', 'Qh 8d 3c')).toBe(3);
    expect(choose(4, 2)).toBe(6);
    expect(ways('Q8', 'Qh 8d 3c')).toBe(9);
  });
  it('has the straights behind the flop question and the last count', () => {
    for (const h of ['Ts 9s', '5s 4s']) expect(nameOfHand(`${h} 8h 7d 6c`)).toMatch(/straight/i);
    for (const h of ['7s 4s', '4s 2s']) expect(nameOfHand(`${h} 6h 5d 3c`)).toMatch(/straight/i);
    const q4 = (LESSON.spots[3] as ChoiceSpot).board!.join(' ');
    expect(makes(['87'], q4, /straight/i)).toBe(16);
    expect(ways('87s', q4)).toBe(4);
    expect(ways('96', q4)).toBe(9);
  });
  it('has the pot and the bet sizes it names', () => {
    const [, , q3] = LESSON.spots as ChoiceSpot[];
    for (const h of [LESSON.example!.hand!, q3.hand!]) expect(tableOf(h).pot).toBe(13);
    near(10 / 13, 0.75, 0.03);
    expect(2 * 13).toBe(26);
  });
});
