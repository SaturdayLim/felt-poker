import { describe, expect, it } from 'vitest';
import { DRILLS, ODDS, drill, nameAt, shareOf, type OddsKind } from './drills';
import { critiqueOf } from './spots';
import { bestHand } from '../lib/cards';
import type { Card } from '../types';
import { READ, cleanDone, mixedFrom, nextStep, spotKey } from './progress';
import { KEPT } from './kept';
import { cleanList } from './review';
import { LESSONS } from './lessons';
import { LESSON_FOR, lessonFor } from './reads';

/** Repeatable random numbers. */
const seeded = (n: number) => () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; };

describe('practice', () => {
  // one test for each practice, so a run can split them (vitest -t)
  it.each(DRILLS.map((d) => d.id))('deals clear questions, graded as the critique grades them: %s', (id) => {
    const r = seeded(7);
    for (let i = 0; i < 60; i++) {
      const s = drill(id, r);
      const cards = s.kind === 'showdown' || s.kind === 'better' ? [...s.board, ...s.a, ...s.b] : [...(s.hole ?? []), ...(s.board ?? [])];
      expect(new Set(cards).size).toBe(cards.length);
      if (s.kind === 'choice') { expect(s.options.filter((o) => o.right), s.ask).toHaveLength(1); expect(new Set(s.options.map((o) => o.label)).size).toBe(s.options.length); }
      if (s.kind !== 'hand') continue;
      expect(s.options.filter((o) => o.g === 'green')).toHaveLength(1);
      for (const o of s.options) expect(critiqueOf(s, o.do).g).toBe(o.g);
    }
  });
  it.each(Object.keys(ODDS) as OddsKind[])('deals clear odds questions: %s', (kind) => {
    const r = seeded(9);
    for (let i = 0; i < 25; i++) { const s = drill('odds', r, kind); if (s.kind === 'choice') { expect(s.options.filter((o) => o.right), s.ask).toHaveLength(1); expect(new Set(s.options.map((o) => o.label)).size).toBe(s.options.length); } }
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
  it('deals close showdowns only', () => {
    const r = seeded(4), kinds = { split: 0, same: 0, other: 0 };
    for (let i = 0; i < 100; i++) {
      const s = drill('showdown', r);
      if (s.kind !== 'showdown') continue;
      const x = bestHand([...s.board, ...s.a])!, y = bestHand([...s.board, ...s.b])!;
      expect(Math.abs(x.category - y.category)).toBeLessThanOrEqual(2);
      kinds[x.score === y.score ? 'split' : x.category === y.category ? 'same' : 'other']++;
    }
    expect(kinds.split).toBeGreaterThan(3); expect(kinds.same).toBeGreaterThan(30); expect(kinds.other).toBeGreaterThan(20);
  });
  it('knows which hand is better', () => {
    expect(shareOf(['Jc', 'Ts'], ['As', 'Ad'], ['9d', '8h', '2c'])).toBeCloseTo(0.342, 2);
    expect(shareOf(['9h', '8h'], ['As', 'Td'], ['Th', '7c', '2h'])).toBeCloseTo(0.568, 2);
    const r = seeded(8);
    for (let i = 0; i < 25; i++) {
      const s = drill('better', r);
      if (s.kind !== 'better') continue;
      expect(s.why).toMatch(new RegExp(`Hand ${s.share > 0.5 ? 1 : 2}[^.]* wins about|so it wins about`));
      if (s.board.length) expect(shareOf(s.a, s.b, s.board)).toBeCloseTo(s.share, 5);
    }
  });
  it('names a hand', () => {
    const at = (h: string, b: string) => nameAt(h.split(' ') as Card[], b.split(' ') as Card[]);
    expect([at('Ah Kd', 'Kc 8s 3d'), at('Qs Qh', 'Jc 7d 2s'), at('8s 8h', '8d Kc 3h'), at('Ah 7c', '7d 7s Kc'), at('Kh 7h', 'Kd 7s 2c'), at('9s 9h', 'Kd 7s 2c'), at('Ah 4d', 'Kd 7s 2c')]).toEqual([4, 5, 8, 7, 6, 3, 0]);
    expect([at('8h 7h', 'Kh Jd 2h'), at('Jc Ts', '9d 8h 2c'), at('Ah 9h', 'Kh 9d 2h')]).toEqual([2, 1, -1]);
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

const next = (d: Record<string, number>, quiz = {}) => { const s = nextStep(d, quiz); return s?.kind === 'lesson' ? s.lesson.id : s && `${s.topic.id} quiz`; };

describe('progress', () => {
  it('ignores what it does not know', () => {
    expect(cleanDone({ hands: 3, old: 2, streets: 'x' })).toEqual({ hands: 3 });
    expect(cleanDone(null)).toEqual({});
  });
  it('counts a lesson read with no questions as done', () => {
    expect(READ).toBeLessThan(0);
    expect(next({ [LESSONS[0].id]: READ })).toBe(LESSONS[1].id);
  });
  it('knows each question by what it asks', () => {
    const keys = LESSONS.flatMap((l) => l.spots.map((s) => spotKey(l.id, s)));
    expect(new Set(keys).size).toBe(keys.length);
    expect(Object.keys(cleanList([keys[4], 'old:abc']))).toEqual([keys[4]]);
    expect(cleanList({})).toEqual({});
  });
  it('keeps a reworded question in Review', () => {
    const keys = LESSONS.flatMap((l) => l.spots.map((s) => spotKey(l.id, s)));
    for (const [now, was] of Object.entries(KEPT)) { expect(keys, was).toContain(was); expect(keys, now).not.toContain(now); }
  });
  it('mixes questions from finished lessons only, each one once', () => {
    expect(mixedFrom({})).toEqual([]);
    const done = { hands: 1, price: READ, bluff: 0, value: 2, open: 1 }, m = mixedFrom(done, 10, seeded(9));
    expect(m).toHaveLength(10);
    expect(new Set(m.map((x) => x.key)).size).toBe(10);
    for (const x of m) expect(Object.keys(done)).toContain(x.lesson.id);
  });
  it('has a lesson for each weakness, and none for a strength', () => {
    for (const key of Object.keys(LESSON_FOR) as (keyof typeof LESSON_FOR)[]) expect(lessonFor({ key, kind: 'weakness' }), key).toBeDefined();
    expect(lessonFor({ key: 'cbet', kind: 'strength' })).toBeUndefined();
  });
  it('goes on with the first lesson not finished', () => {
    expect(next({})).toBe(LESSONS[0].id);
    expect(next({ [LESSONS[0].id]: 0, [LESSONS[2].id]: 3 })).toBe(LESSONS[1].id);
    expect(next(Object.fromEntries(LESSONS.map((l) => [l.id, 1])))).toBeUndefined();
  });
});
