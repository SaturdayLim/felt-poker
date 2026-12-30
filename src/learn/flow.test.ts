import { describe, expect, it } from 'vitest';
import { LESSONS } from './lessons';
import { MORE } from './more';
import { WORDS } from './words';
import { seatsNow, streetLines, tableOf } from './spots';
import { START, canTurn, flow, framesOf, progressOf, screensOf, stepsOf, type Act, type Flow } from './flow';

const TOUR = 7;
const all = LESSONS.map((l) => ({ l, steps: stepsOf(l, MORE[l.id], TOUR) }));
const sentences = (t: string) => t.replace(/\(.*?\)/g, '').split(/[.!?] (?=[A-Z0-9])/).length;

describe('the cards of a lesson', () => {
  it('are 5 to 7 steps, from the hook to the takeaways', () => {
    for (const { l, steps } of all) {
      expect(steps.length, l.id).toBeGreaterThanOrEqual(5); expect(steps.length, l.id).toBeLessThanOrEqual(7);
      expect(steps[0].k).toBe('hook'); expect(steps.slice(-2).map((s) => s.k)).toEqual(['quiz', 'recap']);
      for (const s of steps) if (s.k === 'points') expect(s.points.length, l.id).toBeGreaterThan(0);
    }
  });
  it('the hook has 2 sentences at most, and a poker word has one', () => {
    for (const l of LESSONS) expect(sentences(l.idea), l.id).toBeLessThanOrEqual(2);
    for (const w of WORDS.flatMap((g) => g.words)) expect(sentences(w.t), w.w).toBe(1);
  });
  it('a played hand says what the log says, and ends on the full hand', () => {
    const parts = LESSONS.flatMap((l) => [...(l.example ? [l.example] : []), ...(MORE[l.id] ?? [])]).filter((x) => x.hand);
    expect(parts.length).toBeGreaterThan(30);
    for (const p of parts) {
      const h = p.hand!, frames = framesOf(p), last = frames[frames.length - 1];
      expect(p.board?.length ?? 0).toBe(h.acts.length > 1 ? h.acts.length + 1 : 0);
      expect(last.say).toBe(p.text); expect(last.board).toEqual(p.board);
      expect(tableOf(last.hand!)).toEqual(tableOf(h)); expect(seatsNow(last.hand!)).toEqual(seatsNow(h));
      const said = frames.map((f) => f.say);
      for (const line of h.acts.flatMap((a) => streetLines(h, a))) expect(said).toContain(line);
      // the pot never shrinks, and each step changes something
      frames.slice(1).forEach((f, i) => expect(tableOf(f.hand!).pot).toBeGreaterThanOrEqual(tableOf(frames[i].hand!).pot));
    }
  });
});

describe('stepping through a lesson', () => {
  const screens = screensOf([{ k: 'hook' }, { k: 'play', head: '', frames: [0, 1, 2].map(() => ({ say: '', hot: [] })) }, { k: 'quiz', of: 2 }, { k: 'recap' }]);
  const step = flow(screens), run = (f: Flow, ...acts: Act[]) => acts.reduce(step, f);
  const next: Act = { do: 'next' }, back: Act = { do: 'back' };
  const quiz = run(START, next, next, next, next);
  it('plays the walkthrough before it goes on, and back undoes one step', () => {
    expect(run(START, next, next)).toMatchObject({ at: 1, frame: { 1: 1 } });
    expect(run(START, next, next, back)).toMatchObject({ at: 1, frame: { 1: 0 } });
    expect(quiz).toMatchObject({ at: 2, from: 1 });
    expect(run(START, back)).toEqual(START);
  });
  it('a swipe turns the card, not the moment', () => expect(run(START, next, { do: 'turn', by: 1 }).at).toBe(2));
  it('a question waits for an answer or a skip', () => {
    expect(run(quiz, next)).toBe(quiz); expect(run(quiz, { do: 'turn', by: 1 })).toBe(quiz); expect(canTurn(quiz, screens, 1)).toBe(false);
    expect(run(quiz, { do: 'check' })).toBe(quiz);
    // the marked answer can change until the check
    const m = run(quiz, { do: 'choose', q: 0, i: 0 }, { do: 'choose', q: 0, i: 1 });
    expect(m.picks).toEqual({}); expect(run(m, next)).toBe(m);
    const a = run(m, { do: 'check' });
    expect(a.picks).toEqual({ 0: 1 }); expect(run(a, { do: 'choose', q: 0, i: 0 })).toBe(a);
    expect(run(a, next).at).toBe(3);
    const s = run(quiz, { do: 'skip' });
    expect(s).toMatchObject({ at: 3, skipped: { 0: true }, picks: {} });
    // a skipped question can still be answered later
    expect(run(s, back, { do: 'choose', q: 0, i: 0 }, { do: 'check' }).picks).toEqual({ 0: 0 });
  });
  it('the list opens any card, also past an open question', () => {
    expect(run(quiz, { do: 'jump', to: 4 })).toMatchObject({ at: 4, from: 2, picks: {}, skipped: {} });
    expect(run(START, { do: 'jump', to: 0 })).toBe(START); expect(run(START, { do: 'jump', to: 9 })).toBe(START);
  });
  it('ends on the takeaways, and Try again opens a clean first question', () => {
    const end = run(quiz, { do: 'skip' }, { do: 'skip' });
    expect(end.at).toBe(4); expect(run(end, next)).toBe(end);
    expect(run(end, { do: 'again' })).toMatchObject({ at: 2, picks: {}, skipped: {}, round: 1 });
  });
  it('fills the bar a part at a time', () => {
    expect(progressOf(START, screens)).toEqual([1, 0, 0, 0]);
    expect(progressOf(run(START, next, next), screens)[1]).toBeCloseTo(2 / 3);
    expect(progressOf(run(quiz, { do: 'choose', q: 0, i: 0 }, { do: 'check' }), screens)).toEqual([1, 1, 0.5, 0]);
    expect(progressOf(run(quiz, { do: 'skip' }, { do: 'skip' }), screens)).toEqual([1, 1, 1, 1]);
  });
});
