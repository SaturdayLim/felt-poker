import { describe, expect, it } from 'vitest';
import { bestHand } from '../lib/cards';
import { LESSONS, topicOf } from './lessons';
import { TWO_WAYS, pictureOf, tagOf } from './stage';
import { seatsNow, tableOf } from './spots';

describe('the stage of a lesson', () => {
  it('has a table, cards or chips for every lesson, each card once', () => {
    for (const l of LESSONS) {
      const p = pictureOf(l);
      expect(p && (p.hand || p.hole || p.board || p.sets || p.sum), l.id).toBeTruthy();
      const cards = [...(p!.hole ?? []), ...(p!.board ?? []), ...(p!.sets ?? []).flatMap((s) => s[1])];
      expect(new Set(cards).size, l.id).toBe(cards.length);
      expect(tagOf(l.id, topicOf(l.id)!.id)).toBeTruthy();
    }
  });
  it('does not show the hand of a question in the same lesson', () => {
    const key = (h: readonly string[]) => [...h].sort().join();
    for (const l of LESSONS) {
      const p = pictureOf(l)!, seen = [l.example ? undefined : p.hole, TWO_WAYS[l.id]?.hole, ...(p.sets ?? []).map((s) => s[1])].flatMap((h) => (h?.length === 2 ? [key(h)] : []));
      const asked = l.spots.flatMap((s) => ('hole' in s && s.hole ? [key(s.hole)] : 'a' in s ? [key(s.a), key(s.b)] : []));
      expect(asked.filter((h) => seen.includes(h)), l.id).toEqual([]);
    }
  });
  it('the two endings are true: the winner, the pot and who is left', () => {
    for (const { hole, ways } of Object.values(TWO_WAYS)) for (const { beats } of ways) {
      const last = beats[beats.length - 1], pot = tableOf(last.hand).pot, live = tableOf(last.hand).live;
      expect(last.win).toBe(true); expect(last.say).toContain(` ${pot}`);
      if (last.show) expect(bestHand([...hole, ...last.board])!.score).toBeGreaterThan(bestHand([...last.show.cards, ...last.board])!.score);
      else expect(live).toEqual(['BTN']);
      for (const b of beats) { expect(b.board.length).toBe(b.hand.acts.length + 1); expect(seatsNow(b.hand)).toHaveLength(4); }
    }
  });
});
