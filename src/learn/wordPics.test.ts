import { describe, expect, it } from 'vitest';
import { bestHand } from '../lib/cards';
import { TERMS } from './terms';
import { WORD_PICS } from './wordPics';

const cardsOf = (w: string) => (WORD_PICS[w].sets ?? []).flatMap((s) => s.cards);
const five = (w: string) => bestHand(cardsOf(w))!;
describe('the picture of a poker word', () => {
  it('every link has one, with each card once', () => {
    for (const t of TERMS) {
      const p = WORD_PICS[t.w];
      expect(p && (p.sets || p.seats || p.sum || p.acts || p.street), t.w).toBeTruthy();
      expect(new Set(cardsOf(t.w)).size, t.w).toBe(cardsOf(t.w).length);
    }
  });
  it('a hand with a flop shows five cards', () => {
    for (const [w, p] of Object.entries(WORD_PICS)) if (p.sets?.length === 2 && p.sets[0].cards.length === 2 && p.sets[1].label === 'Board') expect(cardsOf(w), w).toHaveLength(5);
  });
  it('the example is what the word says', () => {
    const cat = (w: string) => five(w).category;
    expect(['Pocket pair', 'Kicker', 'Top pair', 'Overpair', 'Set', 'Trips', 'Straight', 'Flush', 'Full house', 'The nuts', 'Bluff', 'Draw', 'Float'].map(cat)).toEqual([1, 1, 1, 1, 3, 3, 4, 5, 6, 5, 0, 0, 0]);
    for (const w of ['Bad beat', 'Cooler', 'Showdown']) {
      const [a, b, board] = WORD_PICS[w].sets!.map((s) => s.cards), x = bestHand([...a, ...board])!.score, y = bestHand([...b, ...board])!.score;
      expect(w === 'Showdown' ? x > y : x < y, w).toBe(true);
    }
  });
});
