import { describe, expect, it } from 'vitest';
import { DRILLS, DRILL_FOR, DRILL_LESSON, ODDS, drill, nameAt, shareOf, type DrillId, type OddsKind } from './drills';
import { beatenBy, waysOf } from './drillsMore';
import { critiqueOf, seatsNow, tableOf, type Spot } from './spots';
import { DECK, bestHand } from '../lib/cards';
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

/** The number in the right answer of a choice question. */
const rightOf = (s: Spot) => (s.kind === 'choice' ? s.options.find((o) => o.right)!.label : '');
const deals = (id: DrillId, n: number, seed = 13) => { const r = seeded(seed); return Array.from({ length: n }, () => drill(id, r)); };

describe('the seven kinds of 30 Dec 2026', () => {
  it('gives each answer of a choice about as often as the other', () => {
    for (const id of ['facing', 'bet'] as const) {
      const r = Math.random, folds = Array.from({ length: 120 }, () => drill(id, r)).filter((s) => s.kind === 'hand' && /folds|checks/.test(s.options.find((o) => o.g === 'green')!.do)).length;
      expect(folds, id).toBeGreaterThan(30); expect(folds, id).toBeLessThan(90);
    }
  });
  it('raises back with the best hands only, and names the size', () => {
    for (const s of deals('facing', 200)) {
      if (s.kind !== 'hand') continue;
      const up = s.options.find((o) => o.do.startsWith('raises') && o.g === 'green');
      if (up) { expect(['AA', 'KK', 'QQ', 'AK', 'KA']).toContain(s.hole[0][0] + s.hole[1][0]); expect(Number(up.do.split(' ')[2])).toBe(3 * Math.max(...s.acts[0].map((a) => Number(/raises to (\d+)/.exec(a)?.[1] ?? 0)))); }
    }
  });
  it('bets ahead and checks behind', () => {
    for (const s of deals('bet', 60)) {
      if (s.kind !== 'hand') continue;
      const bets = s.options.find((o) => o.g === 'green')!.do.startsWith('bets'), b = beatenBy(s.hole, s.board!);
      if (bets) expect(b).toBeLessThanOrEqual(0.1); else if (s.board!.length === 5) expect(b).toBeGreaterThanOrEqual(0.2); else expect(tableOf(s).live.length).toBeGreaterThan(2);
      // all the others checked, so it costs nothing to stay in
      expect(tableOf(s).toCall).toBe(0);
    }
  });
  it('names the share of the pot that a bet is', () => {
    for (const s of deals('size', 40)) {
      if (s.kind !== 'hand') continue;
      const pot = tableOf(s).pot, share = Number(s.options.find((o) => o.g === 'green')!.do.split(' ')[1]) / pot;
      expect(Math.min(Math.abs(share - 1 / 3), Math.abs(share - 2 / 3))).toBeLessThan(0.04);
      expect(s.options.every((o) => o.why.includes(o.do.split(' ')[1]))).toBe(true);
    }
  });
  it('knows whose turn it is', () => {
    const PRE = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'], POST = ['SB', 'BB', 'UTG', 'HJ', 'CO', 'BTN'];
    for (const s of deals('turn', 200)) {
      if (s.kind !== 'choice') continue;
      // "the turn" is a card and a link, so no answer uses it for the order
      expect(s.options.map((o) => o.why).join(' ')).not.toMatch(/the turn/i);
      const right = rightOf(s).replace(/^You \((\w+)\)$/, '$1'), live = tableOf(s.hand!).live;
      expect(live).toContain(right); expect(live).toContain(s.hand!.pos);
      if (/first|last/.test(s.ask)) { const order = POST.filter((p) => live.includes(p)); expect(right).toBe(s.ask.includes('first') ? order[0] : order[order.length - 1]); continue; }
      // the first live player after the last action who has not matched the bet
      const seats = seatsNow(s.hand!), high = Math.max(...seats.map((x) => x.bet)), acts = s.hand!.acts[0], last = PRE.indexOf(acts[acts.length - 1].split(' ')[0]);
      const after = [...PRE.slice(last + 1), ...PRE.slice(0, last + 1)];
      expect(right, acts.join()).toBe(after.find((p) => live.includes(p) && seats.find((x) => x.pos === p)!.bet < high));
    }
  });
  it('splits the pots so that every chip has one place', () => {
    for (const s of deals('sides', 200)) {
      if (s.kind !== 'choice') continue;
      const text = s.steps!.join(' '), a = Number(/all-in for (\d+)\. The SB/.exec(text)![1]), sb = Number(/SB goes all-in for (\d+)/.exec(text)![1]), bb = Number(/BB calls (?:with the )?(\d+)/.exec(text)![1]);
      const main = 3 * a, side = 2 * (Math.min(sb, bb) - a), back = Math.abs(sb - bb), right = rightOf(s);
      expect(s.sum!.reduce((n, x) => n + x[1], 0)).toBe(a + sb + bb);
      expect(main + side + back).toBe(a + sb + bb);
      if (s.ask.startsWith('How many chips can you')) expect(right).toBe(`${main} chips`);
      if (s.ask.startsWith('How big')) expect(right).toBe(`${side} chips`);
      if (s.ask.includes('take back')) expect(right).toBe(`${back} chips`);
      if (s.ask === 'Who wins what?') expect(right).toContain(text.includes('You show the best') ? `You win ${main}, ` : `wins all ${main + side}`);
    }
  });
  it('counts the outs of a draw', () => {
    for (const s of deals('outs', 50)) {
      if (s.kind !== 'choice') continue;
      const all = [...s.hole!, ...s.board!], n = DECK.filter((c) => !all.includes(c) && bestHand([...all, c])!.category >= 4).length;
      expect(Number(rightOf(s)), all.join(' ')).toBe(n);
    }
  });
  it('counts the ways to hold a hand', () => {
    expect([waysOf(14, 14, []), waysOf(14, 14, ['As']), waysOf(14, 13, []), waysOf(14, 13, ['As', 'Kd'])]).toEqual([6, 3, 16, 9]);
    for (const s of deals('ways', 100)) {
      if (s.kind !== 'choice') continue;
      const seen = [...(s.hole ?? []), ...(s.board ?? [])], [x, y] = /hold (\w+)-(\w+)\?/.exec(s.ask)!.slice(1).map((v) => (v === '10' ? 'T' : v)), deck = DECK.filter((c) => !seen.includes(c));
      let n = 0;
      deck.forEach((c, i) => deck.slice(i + 1).forEach((d) => { if ((c[0] === x && d[0] === y) || (c[0] === y && d[0] === x)) n++; }));
      expect(rightOf(s)).toBe(`${n} way${n === 1 ? '' : 's'}`);
    }
  });
  it('has a lesson for each practice', () => {
    for (const d of DRILLS) if (d.id !== 'odds') expect(LESSONS.map((l) => l.id)).toContain(DRILL_LESSON[d.id]);
    for (const [lesson, id] of Object.entries(DRILL_FOR)) { expect(LESSONS.map((l) => l.id)).toContain(lesson); expect(DRILLS.map((d) => d.id)).toContain(id); }
  });
  it('writes copy with no contraction, dash or wrong article', () => {
    for (const id of ['facing', 'bet', 'size', 'turn', 'sides', 'outs', 'ways'] as const) for (const s of deals(id, 40, 17)) {
      const text = [s.ask, ...(s.kind === 'choice' ? [...(s.steps ?? []), ...s.options.flatMap((o) => [o.label, o.why])] : s.kind === 'hand' ? s.options.map((o) => o.why) : [s.why])].join(' ');
      expect(text).not.toMatch(/\w'(t|s|re|ll|ve)\b|[–—]|[Tt]he UTG|undefined|null|NaN|\ba (ace|8)\b/);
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
