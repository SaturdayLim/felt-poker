/* The rules that every lesson in this folder must pass, and the figures its test needs. Each lesson has its own test file
   (<id>.test.ts), which calls checkLesson and then holds the numbers in the text. Used by tests only. */
import { expect, it } from 'vitest';
import type { Card } from '../../types';
import { DECK, bestHand, isValidCard } from '../../lib/cards';
import type { Lesson } from '../lessons';
import type { More } from '../more';
import { ADVANCED } from '../topics/advanced';
import { BASIC } from '../topics/basic';
import { MATH } from '../topics/math';
import { PEOPLE } from '../topics/people';
import { RULES } from '../topics/rules';
import { critiqueOf, postOrder, preOrder, streetLines, type HandSpot, type Spot } from '../spots';
import { wordsIn } from '../terms';
import { DEEP, deepIds } from './plan';

/** n over k. */
export const choose = (n: number, k: number) => { let v = 1; for (let i = 0; i < k; i++) v = (v * (n - i)) / (i + 1); return v; };
export const score = (cards: string) => bestHand(cards.split(' '))!.score;
export const nameOfHand = (cards: string) => bestHand(cards.split(' '))!.name;
/** Who wins: "a", "b" or "split". Each hand is two cards, for example "Ah Kd". */
export const winner = (a: string, b: string, board: string) => { const x = score(`${a} ${board}`), y = score(`${b} ${board}`); return x === y ? 'split' : x > y ? 'a' : 'b'; };
const left = (seen: string) => { const s = seen.split(' '); return (DECK as string[]).filter((c) => !s.includes(c)); };
/** The ways to hold a class ("AK", "AKs", "AKo", "55") when the cards in `seen` ("Kd 9d Ks") are gone. */
export const ways = (h: string, seen = '') => { const d = left(seen); return d.flatMap((a, i) => d.slice(i + 1).filter((b) => ((a[0] === h[0] && b[0] === h[1]) || (a[0] === h[1] && b[0] === h[0])) && (h[2] !== 's' || a[1] === b[1]) && (h[2] !== 'o' || a[1] !== b[1]))).length; };
/** The next cards that satisfy `ok`, for example the outs. */
export const nextCards = (seen: string, ok: (card: string) => boolean) => left(seen).filter(ok);
const combosOf = (h: string, dead: string[]) => { const d = (DECK as string[]).filter((c) => !dead.includes(c)); return h.includes(' ') ? [h.split(' ')].filter((x) => !x.some((c) => dead.includes(c))) : d.flatMap((a, i) => d.slice(i + 1).filter((b) => ((a[0] === h[0] && b[0] === h[1]) || (a[0] === h[1] && b[0] === h[0])) && (h[2] !== 's' || a[1] === b[1]) && (h[2] !== 'o' || a[1] !== b[1])).map((b) => [a, b])); };
/** The share of the pot (0 to 1) that `me` ("Ah Kd") wins at the showdown against one player whose hand is one of `range`
    (classes such as "AKs", "QQ", "AT", or exact hands such as "Qh Jh"). Simulated with a fixed seed: right to about 0.015. */
export function equityOf(me: string, range: string[], board = '', n = 6000): number {
  const mine = me.split(' '), b0 = board ? board.split(' ') : [], all = range.flatMap((h) => combosOf(h, [...mine, ...b0]));
  let seed = 11, w = 0;
  const pick = <X,>(l: readonly X[]) => { seed = (seed * 48271) % 2147483647; return l[seed % l.length]; };
  for (let i = 0; i < n; i++) {
    const o = pick(all), used = new Set([...mine, ...o, ...b0]), b = [...b0];
    while (b.length < 5) { const x = pick(DECK as readonly string[]); if (!used.has(x)) { used.add(x); b.push(x); } }
    const x = bestHand([...mine, ...b])!.score, y = bestHand([...o, ...b])!.score;
    w += x > y ? 1 : x === y ? 0.5 : 0;
  }
  return w / n;
}
/** The share of the prize money each stack is worth (Independent Chip Model): the chance to finish first is the share of
    the chips, and so on for the places below. `prizes` in any unit, for example [50, 30, 20]. */
export function icm(stacks: number[], prizes: number[]): number[] {
  const out = stacks.map(() => 0);
  const go = (left: number[], p: number, place: number) => {
    if (place >= prizes.length || !left.length) return;
    const sum = left.reduce((n, i) => n + stacks[i], 0);
    for (const i of left) { const q = p * (stacks[i] / sum); if (q > 0) { out[i] += q * prizes[place]; go(left.filter((x) => x !== i), q, place + 1); } }
  };
  go(stacks.map((_, i) => i), 1, 0);
  return out;
}
export const near = (a: number, b: number, d = 0.0051) => expect(Math.abs(a - b), `${a} is not about ${b}`).toBeLessThan(d);

const cardsIn = (s: Spot) => (s.kind === 'showdown' || s.kind === 'better' ? [...s.board, ...s.a, ...s.b] : [...(s.hole ?? []), ...(s.board ?? [])]);
function inTurn(s: Pick<HandSpot, 'pos' | 'acts' | 'seats'> & { board?: Card[] }, id: string) {
  const seats = postOrder(s), out = new Set<string>(), pre = preOrder(s);
  expect((s.board ?? []).length, `${id}: cards on the board for ${s.acts.length} streets`).toBe([0, 3, 4, 5][s.acts.length - 1]);
  s.acts.forEach((street, i) => {
    const order = i === 0 ? pre : seats; let at = -1;
    for (const a of [...street, ...(i === s.acts.length - 1 ? [`${s.pos} acts`] : [])]) {
      const who = a.split(' ')[0]; expect(order, `${id}: ${a}`).toContain(who); expect(out.has(who), `${id}: ${a}, but this seat has folded`).toBe(false);
      let k = at; do { k = (k + 1) % order.length; } while (out.has(order[k]));
      expect(order[k], `${id}: ${a}, but ${order[k]} is next`).toBe(who); at = k;
      if (/folds$/.test(a)) out.add(who);
    }
  });
}
const lines = (h?: Pick<HandSpot, 'pos' | 'acts'>) => h?.acts.flatMap((a) => streetLines(h, a)) ?? [];

export function checkLesson(id: string, l: Lesson, more: More[]) {
  const at = DEEP.find((d) => d.ids.includes(id))!;
  it('has its place, 2 to 4 questions, an example and 3 parts of explanation', () => {
    expect(l).toMatchObject({ id, part: at.part, since: at.since ?? '1.32.0' });
    expect(l.spots.length).toBeGreaterThanOrEqual(3); expect(l.spots.length).toBeLessThanOrEqual(4);
    expect(l.points.length).toBeGreaterThanOrEqual(3); expect(l.points.length).toBeLessThanOrEqual(5);
    expect(l.example, 'example').toBeTruthy(); expect(more.length, 'parts of explanation: a lesson has 7 steps at most').toBe(3);
    expect((l.idea.match(/[.?!](?= |$)/g) ?? []).length, 'sentences in the idea').toBeLessThanOrEqual(2);
    expect(l.title.length, 'title length').toBeLessThanOrEqual(34);
  });
  it('has short explanation cards: a setup, two points and the rule', () => {
    for (const m of more) { for (const t of [m.text, ...m.points]) expect(t.length, `115 characters at most: ${t}`).toBeLessThanOrEqual(115); expect(m.key.length, `85 characters at most: ${m.key}`).toBeLessThanOrEqual(85); }
  });
  it('has no stock title or rule (owner, 31 Dec 2026)', () => {
    expect(l.title).not.toMatch(/^When\b/);
    for (const m of more) { expect(m.head).not.toMatch(/^(When|Why|What|How|Which)\b/); expect(m.key).not.toMatch(/^The \w+(er|re)\b.*, the \w+(er|re)\b|\bbefore you\b/); }
  });
  const text = [l.title, l.idea, ...l.points, l.example?.text ?? '', l.tryIt, ...more.flatMap((m) => [m.head, m.text, ...m.points, m.key, ...(m.steps ?? []), ...(m.sets ?? []).map((x) => x[0]), ...(m.sum ?? []).map((x) => x[0]), ...(m.bars ?? []).map((x) => x.label)]),
    ...l.spots.flatMap((s) => [s.ask, ...(s.kind === 'showdown' || s.kind === 'better' ? [s.why] : s.kind === 'choice' ? [...(s.steps ?? []), ...s.options.flatMap((o) => [o.label, o.why])] : s.options.map((o) => o.why))])];
  it('has no dash, semicolon, contraction or stock phrase', () => {
    for (const t of text) {
      expect(t).not.toMatch(/[–—;]|n't\b|\b(?:it|that|you|they|we|i|there|what|who|here|let)'(?:s|re|ll|ve|d|m)\b| - /i);
      expect(t).not.toMatch(/\b(?:simply|just remember|crucial|key takeaway|leverage|delve|usually the case|it is important to|not only|equity realization)\b/i);
    }
  });
  it('uses no poker word before the lesson that explains it', () => {
    const order = [...RULES, ...BASIC, ...MATH, ...ADVANCED].map((x) => x.id).filter((x) => !deepIds('advanced').includes(x));
    const all = [...order, ...deepIds('advanced'), ...PEOPLE.map((x) => x.id).filter((x) => !deepIds('people').includes(x)), ...deepIds('people')], me = all.indexOf(id);
    expect([...text, ...lines(l.example?.hand), ...more.flatMap((m) => lines(m.hand)), ...l.spots.flatMap((s) => ('acts' in s ? lines(s) : s.kind === 'choice' ? lines(s.hand) : []))]
      .flatMap((t) => wordsIn(t).filter((w) => w.in && all.indexOf(w.in) > me).map((w) => `${w.w} in "${t}"`))).toEqual([]);
  });
  it('uses real cards, each once, and actions in turn', () => {
    const sets = [...l.spots.map(cardsIn), ...more.map((m) => [...(m.hole ?? []), ...(m.board ?? [])]), ...more.flatMap((m) => (m.sets ?? []).map((x) => x[1])), [...(l.example?.hole ?? []), ...(l.example?.board ?? [])]];
    for (const c of sets) { expect(c.every(isValidCard), c.join(' ')).toBe(true); expect(new Set(c).size, c.join(' ')).toBe(c.length); }
    if (l.example?.hand) inTurn({ ...l.example.hand, board: l.example.board }, 'example');
    for (const m of more) if (m.hand) inTurn({ ...m.hand, board: m.board }, m.head);
    l.spots.forEach((s, i) => { if (s.kind === 'hand') inTurn(s, `question ${i + 1}`); else if (s.kind === 'choice' && s.hand) inTurn({ ...s.hand, board: s.board }, `question ${i + 1}`); });
  });
  it('has one right answer to each word question, not always in the same place, and the grades of the critique', () => {
    const where: number[] = [];
    l.spots.forEach((s, i) => {
      if (s.kind === 'choice') { expect(s.options.filter((o) => o.right).length, `question ${i + 1}`).toBe(1); where.push(s.options.findIndex((o) => o.right)); }
      if (s.kind === 'hand') {
        expect(s.options.some((o) => o.g === 'green') && s.options.some((o) => o.g !== 'green'), `question ${i + 1}: a good and a worse answer`).toBe(true);
        where.push(s.options.findIndex((o) => o.g === 'green'));
        expect(s.options.flatMap((o) => { const c = critiqueOf(s, o.do); return c.g === o.g ? [] : [`question ${i + 1} "${o.do}": you wrote ${o.g}, the critique says ${c.g} (${c.v}: ${c.why})`]; })).toEqual([]);
      }
    });
    if (where.length > 2) expect(new Set(where).size, 'the good answer is always in the same place').toBeGreaterThan(1);
  });
  it('does not show the hand of a question in the example or on the first card', () => {
    const key = (c?: readonly string[]) => [...(c ?? [])].sort().join(' ');
    const shown = [l.example?.hole, more.find((m) => m.hole)?.hole].filter(Boolean).map((h) => key(h));
    expect(l.spots.flatMap((s) => ('hole' in s && s.hole ? [key(s.hole)] : 'a' in s ? [key(s.a), key(s.b)] : [])).filter((h) => shown.includes(h))).toEqual([]);
  });
}
