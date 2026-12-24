import { describe, expect, it } from 'vitest';
import { DRILLS, drill } from './drills';
import { critiqueOf } from './spots';
import { bestHand } from '../lib/cards';
import { READ, cleanDone, missedFrom, nextLesson, spotKey } from './progress';
import { LESSONS } from './lessons';

/** Repeatable random numbers. */
const seeded = (n: number) => () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; };

describe('practice', () => {
  it('deals clear questions, graded as the critique grades them', () => {
    for (const { id } of DRILLS) {
      const r = seeded(7);
      for (let i = 0; i < 60; i++) {
        const s = drill(id, r);
        const cards = s.kind === 'showdown' ? [...s.board, ...s.a, ...s.b] : [...(s.hole ?? []), ...(s.board ?? [])];
        expect(new Set(cards).size).toBe(cards.length);
        if (s.kind !== 'hand') continue;
        expect(s.options.filter((o) => o.g === 'green')).toHaveLength(1);
        for (const o of s.options) expect(critiqueOf(s, o.do).g).toBe(o.g);
      }
    }
  });
  it('mixes the answers', () => {
    for (const id of ['open', 'price'] as const) {
      const r = seeded(3), n = Array.from({ length: 60 }, () => drill(id, r)).filter((s) => s.kind === 'hand' && s.options[0].g === 'green').length;
      expect(n, id).toBeGreaterThan(15); expect(n, id).toBeLessThan(45);
    }
  });
  it('counts the outs it names', () => {
    const r = seeded(5);
    for (let i = 0; i < 60; i++) {
      const s = drill('price', r);
      if (s.kind !== 'hand') continue;
      const m = /^(?:(\d+) (?:spades|hearts|clubs|diamonds) make a flush)?(?: and )?(?:(\d+) (?:other )?cards? makes? a straight)?\. (\d+) outs/.exec(s.options[0].why)!;
      expect(Number(m[1] ?? 0) + Number(m[2] ?? 0), s.options[0].why).toBe(Number(m[3]));
    }
  });
  it('explains a showdown with the hand that wins', () => {
    const r = seeded(11);
    for (let i = 0; i < 200; i++) {
      const s = drill('showdown', r);
      if (s.kind !== 'showdown') continue;
      const d = bestHand([...s.board, ...s.a])!.score - bestHand([...s.board, ...s.b])!.score;
      expect(s.why).toMatch(d === 0 ? /split/ : /Hand 1|Hand 2/);
    }
  });
});

describe('progress', () => {
  it('ignores what it does not know', () => {
    expect(cleanDone({ hands: 3, old: 2, streets: 'x' })).toEqual({ hands: 3 });
    expect(cleanDone(null)).toEqual({});
  });
  it('counts a lesson read with no questions as done', () => {
    expect(READ).toBeLessThan(0);
    expect(nextLesson({ [LESSONS[0].id]: READ })?.id).toBe(LESSONS[1].id);
  });
  it('knows each question by what it asks', () => {
    const keys = LESSONS.flatMap((l) => l.spots.map((s) => spotKey(l.id, s)));
    expect(new Set(keys).size).toBe(keys.length);
    expect(missedFrom([keys[4], 'old:abc']).map((m) => m.key)).toEqual([keys[4]]);
    expect(missedFrom({})).toEqual([]);
  });
  it('goes on with the first lesson not finished', () => {
    expect(nextLesson({})?.id).toBe(LESSONS[0].id);
    expect(nextLesson({ [LESSONS[0].id]: 0, [LESSONS[2].id]: 3 })?.id).toBe(LESSONS[1].id);
    expect(nextLesson(Object.fromEntries(LESSONS.map((l) => [l.id, 1])))).toBeUndefined();
  });
});
