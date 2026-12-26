import { describe, expect, it } from 'vitest';
import { LESSONS, TOPICS } from './lessons';
import { DRILLS, DRILL_FOR, DRILL_LESSON, ODDS, TOPIC_DRILL, deal1, drill, drillOf, oddsKinds, type OddsKind } from './drills';
import { QUIZ_SIZE, READ, hasQuiz, nextStep, quizFrom, spotKey } from './progress';
import { answered, ask, cleanList, dayOf, dueKeys } from './review';
import { tableOf } from './spots';
import { DECK, bestHand } from '../lib/cards';

const seeded = (n: number) => () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; };
const key = spotKey(LESSONS[0].id, LESSONS[0].spots[0]), ids = LESSONS.map((l) => l.id);
const all = (topic: string) => Object.fromEntries(TOPICS.find((t) => t.id === topic)!.lessons.map((l) => [l.id, READ]));

describe('review', () => {
  it('brings a miss back until it is right on three days', () => {
    let l = answered({}, key, false, 100);
    expect(dueKeys(l, 100)).toEqual([key]);
    l = answered(l, key, true, 100);
    expect(l[key]).toEqual({ n: 1, due: 101 });
    // a second right answer on the same day changes nothing
    expect(answered(l, key, true, 100)).toEqual(l);
    expect(dueKeys(l, 100)).toEqual([]);
    l = answered(l, key, true, 101);
    expect(l[key]).toEqual({ n: 2, due: 104 });
    expect(answered(l, key, true, 104)).toEqual({});
    expect(answered(l, key, false, 102)[key]).toEqual({ n: 0, due: 102 });
  });
  it('does not list a question that was never missed', () => expect(answered({}, key, true, 100)).toEqual({}));
  it('keeps the list of an older version, due now, and drops what it does not know', () => {
    expect(cleanList([key, 'old:abc', 4])).toEqual({ [key]: { n: 0, due: 0 } });
    expect(cleanList({ [key]: { n: 1, due: 5 }, 'drill:odds.ev': { n: 0, due: 2 }, 'drill:odds': { n: 0, due: 2 }, 'drill:nope': { n: 0, due: 2 }, 'drill:open': null })).toEqual({ [key]: { n: 1, due: 5 }, 'drill:odds.ev': { n: 0, due: 2 } });
    expect(cleanList(null)).toEqual({});
  });
  it('counts calendar days', () => {
    expect(dayOf(new Date(2026, 11, 25, 0, 5)) - dayOf(new Date(2026, 11, 24, 23, 55))).toBe(1);
    expect(dayOf(new Date(2026, 11, 25, 23, 0)) - dayOf(new Date(2026, 11, 25, 1, 0))).toBe(0);
  });
  it('gives each practice question a key that deals the same kind again, and a real lesson', () => {
    const r = seeded(6);
    for (const { id } of DRILLS) {
      const q = deal1(id, undefined, r), d = drillOf(q.key);
      expect(d?.id).toBe(id); expect(ids, id).toContain(q.lesson);
      expect(ask(q.key)?.lesson.id).toBe(q.lesson);
    }
    for (const k of Object.keys(ODDS) as OddsKind[]) { expect(ids).toContain(ODDS[k][0]); expect(deal1('odds', [k], r)).toMatchObject({ key: `drill:odds.${k}`, lesson: ODDS[k][0] }); }
    for (const id of [...Object.keys(DRILL_FOR), ...Object.values(DRILL_LESSON)]) expect(ids).toContain(id);
    for (const t of Object.keys(TOPIC_DRILL)) expect(TOPICS.map((x) => x.id)).toContain(t);
  });
  it('asks odds questions from finished lessons only', () => {
    expect(oddsKinds({ price: 1 })).toEqual(['next', 'call']);
    expect(oddsKinds({ hands: 1 })).toHaveLength(6);
  });
});

describe('the next step', () => {
  const step = (d: Record<string, number>, q = {}) => { const s = nextStep(d, q); return s && `${s.kind} ${s.kind === 'quiz' ? s.topic.id : s.lesson.id}`; };
  it('is the quiz when a section is done, then the next section', () => {
    expect(step({})).toBe('lesson play');
    expect(step(all('rules'))).toBe('quiz rules');
    expect(step(all('rules'), { rules: 2 })).toBe('lesson mistakes');
  });
  it('goes past a section with a passed quiz', () => {
    expect(step({}, { rules: 5 })).toBe('lesson mistakes');
    expect(step({}, { rules: 4 })).toBe('lesson play');
  });
  it('does not call back a player who is in a later section', () => expect(step({ ...all('rules'), mistakes: 1 })).toBe('lesson position'));
  it('a lesson from an update never calls back a player in a later section, and comes at the end', () => {
    const old = (d: Record<string, number>) => Object.fromEntries(Object.entries(d).filter(([k]) => !LESSONS.find((l) => l.id === k)!.since));
    expect(step({ ...old(all('rules')), mistakes: 1 })).toBe('lesson position');
    expect(step(old(all('rules')))).toBe('lesson five');
    const every = Object.fromEntries(LESSONS.map((l) => [l.id, READ]));
    expect(step(old(every), { rules: 5, basic: 5, math: 5, advanced: 5, people: 5 })).toBe('lesson five');
    expect(step(every, { rules: 5 })).toBeUndefined();
  });
  it('a quiz asks one question from each of six lessons of its section', () => {
    for (const t of TOPICS.filter(hasQuiz)) {
      const q = quizFrom(t, seeded(3));
      expect(new Set(q.map((x) => x.lesson.id)).size).toBe(QUIZ_SIZE);
      for (const x of q) expect(t.lessons).toContain(x.lesson);
    }
    expect(TOPICS.filter(hasQuiz).map((t) => t.id)).toEqual(['rules', 'basic', 'math', 'advanced', 'people']);
  });
});

describe('explanations', () => {
  it('Best possible hand says possible only for a hand that two cards can make', () => {
    const r = seeded(12), KIND = ['A high card', 'A pair', 'Two pair', 'Three of a kind', 'A straight', 'A flush', 'A full house', 'Four of a kind', 'A straight flush'];
    for (let i = 0; i < 25; i++) {
      const s = drill('nuts', r);
      if (s.kind !== 'choice') continue;
      const d = DECK.filter((c) => !s.board!.includes(c)), can = new Set<number>();
      for (let a = 0; a < d.length; a++) for (let b = a + 1; b < d.length; b++) can.add(bestHand([...s.board!, d[a], d[b]])!.category);
      expect(KIND.indexOf(s.options.find((o) => o.right)!.label)).toBe(Math.max(...can));
      for (const o of s.options) if (!o.right) expect(/^It is possible/.test(o.why), `${s.board} ${o.label}`).toBe(can.has(KIND.indexOf(o.label)));
    }
  });
  it('each price in a lesson answer is the price on the table', () => {
    let n = 0;
    for (const l of LESSONS) for (const s of l.spots) if (s.kind === 'hand') for (const o of s.options) for (const m of o.why.matchAll(/(?:pay|add) (\d+)(?: chips)? into a pot that becomes (\d+)(?:,[^.]*?(\d+)%)?/g)) {
      const t = tableOf(s), pot = t.pot + t.toCall;
      expect([Number(m[1]), Number(m[2]), Number(m[3] ?? Math.round((t.toCall / pot) * 100))], l.id).toEqual([t.toCall, pot, Math.round((t.toCall / pot) * 100)]);
      n++;
    }
    expect(n).toBeGreaterThan(10);
  });
});
