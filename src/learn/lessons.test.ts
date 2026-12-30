import { describe, expect, it } from 'vitest';
import { LESSONS, TOPICS } from './lessons';
import { MORE } from './more';
import { DECK, RANKS, bestHand, isValidCard } from '../lib/cards';
import type { Card } from '../types';
import { cardsOf, critiqueOf, edgeOf, handClass, openFrom, optionLabel, seatsOf, streetLines, tableOf, type HandSpot, type Spot } from './spots';
import { streetPots } from '../report/critique';
import { TERMS, pieces, wordsIn } from './terms';

const all = LESSONS.flatMap((l) => l.spots.map((s, i) => ({ id: `${l.id} ${i + 1}`, s })));
const hands = all.filter((x): x is { id: string; s: HandSpot } => x.s.kind === 'hand');
const cardsIn = (s: Spot) => (s.kind === 'showdown' || s.kind === 'better' ? [...s.board, ...s.a, ...s.b] : [...(s.hole ?? []), ...(s.board ?? [])]);
const wins = (a: string[], b: string[]) => { const x = bestHand(a)!.score, y = bestHand(b)!.score; return x === y ? 'split' : x > y ? 'a' : 'b'; };

describe('lessons', () => {
  it('have one id each, 2 to 4 questions, in six topics, with at most 10 under one heading', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    for (const l of LESSONS) { expect(l.spots.length, l.id).toBeGreaterThanOrEqual(2); expect(l.spots.length, l.id).toBeLessThanOrEqual(4); }
    expect(TOPICS.map((t) => t.id)).toEqual(['rules', 'basic', 'math', 'advanced', 'people', 'exercises']);
    for (const t of TOPICS) for (const p of new Set(t.lessons.map((l) => l.part))) expect(t.lessons.filter((l) => l.part === p).length, `${t.id} ${p}`).toBeLessThanOrEqual(10);
  });
  it('no lesson has the address of another School page', () => {
    // the lesson "often" once opened the look-up page of the same name (src/screens/Learn.tsx)
    for (const page of ['practice', 'quiz', 'words', 'points', 'ranks', 'chances', 'sizes', 'chart']) expect(LESSONS.map((l) => l.id)).not.toContain(page);
  });
  it('no lesson uses a poker word before the lesson that explains it', () => {
    const at = (id: string) => LESSONS.findIndex((l) => l.id === id);
    for (const w of TERMS) if (w.in) expect(at(w.in), w.w).toBeGreaterThanOrEqual(0);
    const early = LESSONS.flatMap((l, i) => {
      const spots = l.spots.flatMap((s) => [s.ask, ...(s.kind === 'showdown' || s.kind === 'better' ? [s.why] : s.kind === 'choice' ? [...(s.steps ?? []), ...(s.hand?.acts.flatMap((a) => streetLines(s.hand!, a)) ?? []), ...s.options.flatMap((o) => [o.label, o.why])] : [s.pos, ...s.acts.flatMap((a) => streetLines(s, a)), ...s.options.map((o) => o.why)])]);
      const more = (MORE[l.id] ?? []).flatMap((m) => [m.head, m.text, ...(m.steps ?? []), ...(m.sum ?? []).map((x) => x[0]), ...(m.hand?.acts.flatMap((a) => streetLines(m.hand!, a)) ?? [])]);
      return [l.title, l.idea, ...more, ...l.points, l.example?.text ?? '', ...(l.example?.hand?.acts.flatMap((a) => streetLines(l.example!.hand!, a)) ?? []), l.tryIt, ...spots].flatMap((t) => wordsIn(t).filter((w) => w.in && at(w.in) > i).map((w) => `${l.id}: ${w.w} in "${t}"`));
    });
    expect(early).toEqual([]);
  });
  it('makes each poker word a link once, and leaves the text as it is', () => {
    const t = 'The BB checks the turn, and a flush draw is not a check-raise. The BB folds.', p = pieces(t);
    expect(p.map((x) => x.t).join('')).toBe(t);
    expect(pieces('That card is called the kicker.', new Set(), true).filter((x) => x.word).map((x) => x.t)).toEqual(['kicker']);
    expect(p.filter((x) => x.word).map((x) => [x.t, x.word!.w])).toEqual([['BB', 'BB'], ['the turn', 'Turn'], ['flush draw', 'Draw'], ['check-raise', 'Check-raise']]);
    expect(pieces('Act in turn. The host sets the rule. Draw to the best.').some((x) => x.word)).toBe(false);
    expect(pieces('Fold or bet the pot', new Set(), true).filter((x) => x.word)).toHaveLength(3);
  });
  it('the Math figures are right', () => {
    const c = (n: number, k: number) => { let v = 1; for (let i = 0; i < k; i++) v = (v * (n - i)) / (i + 1); return v; };
    const hit = (outs: number) => 1 - c(47 - outs, 2) / c(47, 2);
    expect(1326 / 78).toBeCloseTo(17, 0); expect(1326 / 6).toBe(221);
    expect(1 - c(44, 3) / c(50, 3)).toBeCloseTo(0.32, 2);
    expect(1 / (1 - c(48, 3) / c(50, 3))).toBeCloseTo(8.5, 1);
    expect(c(50, 3) / (c(11, 2) * 39)).toBeCloseTo(9.1, 1);
    expect(hit(9)).toBeCloseTo(0.35, 2); expect(hit(15)).toBeCloseTo(0.54, 2);
    // Q-Q against A-A, K-K (12 ways) and A-K (16 ways)
    expect((12 * 0.19 + 16 * 0.55) / 28).toBeCloseTo(0.4, 1);
    const from = (k: string[]) => RANKS.flatMap((a, i) => RANKS.map((b, j) => (i === j ? a + b : i < j ? `${a}${b}s` : `${b}${a}o`))).filter((h) => k.includes(openFrom(h))).reduce((n, h) => n + (h.length === 2 ? 6 : h[2] === 's' ? 4 : 12), 0) / 1326;
    expect(1 / from(['early'])).toBeCloseTo(12, 0); expect(1 / from(['early', 'middle', 'late'])).toBeCloseTo(3, 0);
  });
  it('the counts of hands in the 1.29.0 lessons are right', () => {
    // the ways to hold a hand class (AK, 55) with the seen cards gone
    const ways = (h: string, seen: string) => { const left = DECK.filter((c) => !seen.split(' ').includes(c)), a = left.filter((c) => c[0] === h[0]).length, b = left.filter((c) => c[0] === h[1]).length; return h[0] === h[1] ? (a * (a - 1)) / 2 : a * b; };
    const sum = (hs: string[], seen: string) => hs.reduce((n, h) => n + ways(h, seen), 0);
    const count = 'Kd 9d Ks Th 5h 3c 8s';
    expect(['KQ', 'KJ', 'KT', '55', '88', 'QJ'].map((h) => ways(h, count))).toEqual([8, 8, 6, 3, 3, 16]);
    expect([sum(['AQ', 'KQ', '44'], 'Qh Jc Qs 9d 4c 2h 6s'), ways('JT', 'Qh Jc Qs 9d 4c 2h 6s')]).toEqual([19, 12]);
    const board = 'Jd 8s 3c 2h 5d';
    for (const [mine, bluffs, all] of [['8h Tc', 12, 39], ['8h 7c', 16, 43]] as const) {
      const seen = `${board} ${mine}`;
      expect(ways('T9', seen)).toBe(bluffs); expect(sum(['AJ', 'KJ', '33', 'T9'], seen)).toBe(all);
    }
    expect([ways('QJ', 'Qh 8h 3c 2d 7s Jc Tc'), ways('QT', 'Qh 8h 3c 2d 7s Jc Tc')]).toEqual([9, 9]);
    // stay in: the pot divided by the pot and the bet
    expect(20 / 30).toBeCloseTo(2 / 3); expect(30 / 50).toBeCloseTo(0.6); expect(3 / 4).toBeCloseTo(1 / (1 + 1 / 3));
    // two hearts with no pair on Q-8-3-2-7: with J-10 of clubs in hand, and of hearts
    const hearts = (mine: string[]) => { const c = DECK.filter((x) => x[1] === 'h' && !['Qh', '8h', ...mine].includes(x) && !'Q8327'.includes(x[0])).length; return (c * (c - 1)) / 2; };
    expect([hearts(['Jc', 'Tc']), hearts(['Jh', 'Th'])]).toEqual([28, 15]);
  });
  it('use real cards, each one once', () => {
    for (const { id, s } of all) { const c = cardsIn(s); expect(c.every(isValidCard), id).toBe(true); expect(new Set(c).size, id).toBe(c.length); }
  });
  it('the longer explanations belong to a lesson, cover all of Rules and Basic strategy, and have real cards', () => {
    expect(Object.keys(MORE).filter((id) => !LESSONS.some((l) => l.id === id))).toEqual([]);
    for (const l of TOPICS.filter((t) => t.id === 'rules' || t.id === 'basic').flatMap((t) => t.lessons)) expect(MORE[l.id]?.length, l.id).toBeGreaterThanOrEqual(3);
    for (const [id, ms] of Object.entries(MORE)) for (const m of ms) {
      const c = [...(m.hole ?? []), ...(m.board ?? [])];
      expect(c.every(isValidCard), id).toBe(true); expect(new Set(c).size, id).toBe(c.length);
      expect(m.text, id).not.toMatch(/[–—;]|n't\b/);
    }
  });
  it('the figures in the longer explanations are right', () => {
    const c = (n: number, k: number) => { let v = 1; for (let i = 0; i < k; i++) v = (v * (n - i)) / (i + 1); return v; };
    // two cards of one suit: three or more of that suit among the five on the board
    expect((c(11, 3) * c(39, 2) + c(11, 4) * 39 + c(11, 5)) / c(50, 5)).toBeCloseTo(0.064, 3);
    // the best five that the text names
    const same = (a: string, b: string) => expect(bestHand(a.split(' '))!.score).toBe(bestHand(b.split(' '))!.score);
    same('5s 4s 9d 5c 4h Kd Kc', 'Kd Kc 5s 5c 9d'); same('Ac 7h As Kd Qh 9c 4s', 'Ad 5h As Kd Qh 9c 4s');
    const beats = (a: string, b: string) => expect(bestHand(a.split(' '))!.score).toBeGreaterThan(bestHand(b.split(' '))!.score);
    beats('Ts Th 9d 5c 4h Kd Kc', '5s 4s 9d 5c 4h Kd Kc'); beats('Ad Th As Kd Qh 9c 4s', 'Ac 7h As Kd Qh 9c 4s');
    beats('Ks Kd 3s 3d 2c', 'Qs Qd Js Jd Ac'); beats('8s 8d 8c 2s 2d', '7s 7d 7c As Ad');
    // every straight has a 5 or a 10
    for (let i = 0; i < 10; i++) expect([...'A23456789TJQKA'.slice(i, i + 5)].some((x) => x === '5' || x === 'T')).toBe(true);
  });
  it('a word question has one right answer', () => {
    for (const { id, s } of all) if (s.kind === 'choice') expect(s.options.filter((o) => o.right).length, id).toBe(1);
  });
  it('the showdowns end as the text says', () => {
    const got = all.flatMap(({ s }) => (s.kind === 'showdown' ? [wins([...s.board, ...s.a], [...s.board, ...s.b])] : []));
    expect(got).toEqual(['b', 'a', 'split', 'b', 'a', 'split']);
  });
  it('the nuts and the gutshot of the slang lesson are what it says', () => {
    const [nuts, gut] = LESSONS.find((l) => l.id === 'slang')!.spots as Extract<Spot, { kind: 'choice' }>[];
    const mine = bestHand([...nuts.hole!, ...nuts.board!])!.score, left = DECK.filter((c) => !cardsIn(nuts).includes(c));
    for (const a of left) for (const b of left) if (a !== b) expect(bestHand([...nuts.board!, a, b])!.score).toBeLessThan(mine);
    const helps = (s: Card[]) => new Set(DECK.filter((c) => !s.includes(c) && bestHand([...s, c])!.category === 4).map((c) => c[0]));
    expect([...helps(cardsIn(gut))]).toEqual(['9']);
    expect([...helps(['9h', '8d', 'Qs', 'Jd', '3c'])]).toEqual(['T']);
  });
  it('every hand answer has the grade of the gameplay critique', () => {
    const off = hands.flatMap(({ id, s }) => s.options.flatMap((o) => { const c = critiqueOf(s, o.do); return c.g === o.g ? [] : [`${id} "${o.do}": lesson ${o.g}, critique ${c.g} (${c.v}: ${c.why})`]; }));
    expect(off).toEqual([]);
  });
  it('an example does not show the hand of a question in the same lesson', () => {
    const start = (a: string[] = [], b: string[] = []) => a.slice(0, Math.min(a.length, b.length)).join() === b.slice(0, Math.min(a.length, b.length)).join();
    // 7-2 is the subject of its own lesson
    const same = LESSONS.filter((l) => l.id !== 'bounty' && l.example?.hole && l.spots.some((s) => (s.kind === 'hand' || s.kind === 'choice') && s.hole?.join() === l.example!.hole!.join() && start(s.board, l.example!.board)));
    expect(same.map((l) => l.id)).toEqual([]);
  });
  it('every hand question has a right and a wrong answer', () => {
    for (const { id, s } of hands) { expect(s.options.some((o) => o.g === 'green'), id).toBe(true); expect(s.options.some((o) => o.g !== 'green'), id).toBe(true); }
  });
  it('the action before each decision is complete and in turn', () => {
    const examples = LESSONS.flatMap((l) => (l.example?.hand && l.example.hole ? [{ id: `${l.id} example`, s: { ...l.example.hand, hole: l.example.hole, board: l.example.board } }] : []));
    expect(examples.length).toBeGreaterThan(10);
    const choices = all.flatMap(({ id, s }) => (s.kind === 'choice' && s.hand ? [{ id, s: { ...s.hand, board: s.board } }] : []));
    expect(choices.length).toBe(38);
    const full = Object.entries(MORE).flatMap(([id, ms]) => ms.flatMap((m) => (m.hand ? [{ id: `${id}, ${m.head}`, s: { ...m.hand, board: m.board } }] : [])));
    for (const { id, s } of [...hands, ...examples, ...choices, ...full]) {
      const seats = seatsOf(s), out = new Set<string>(), pre = [...seats.slice(2), 'SB', 'BB'];
      expect((s.board ?? []).length, id).toBe([0, 3, 4, 5][s.acts.length - 1]);
      s.acts.forEach((street, i) => {
        const order = i === 0 ? pre : seats, last = i === s.acts.length - 1;
        let at = -1;
        for (const a of [...street, ...(last ? [`${s.pos} acts`] : [])]) {
          const who = a.split(' ')[0];
          expect(out.has(who), `${id}: ${a}`).toBe(false);
          // the next seat still in, round the table
          let k = at; do { k = (k + 1) % order.length; } while (out.has(order[k]));
          expect(order[k], `${id}: ${a}`).toBe(who);
          at = k;
          if (/folds$/.test(a)) out.add(who);
        }
      });
    }
  });
});

describe('spots', () => {
  const s = hands.find((x) => x.id === 'price 2')!.s;
  it('works out the pot and the price', () => {
    expect(tableOf(s)).toMatchObject({ pot: 26, toCall: 5 });
    expect(optionLabel(s, { do: 'calls' })).toBe('Call 5');
    expect(streetLines(s, s.acts[0])).toEqual(['UTG folds.', 'HJ calls.', 'CO raises to 6.', 'You call.', 'SB and BB fold.', 'HJ calls.']);
  });
  it('agrees with the pots of the critique', () => {
    for (const { id, s: h } of hands.filter((x) => x.s.acts.length > 1)) {
      const seen = new Set<string>();
      const view = { n: 1, pot: 0, button: 'x', shown: [], result: '', streets: h.acts.map((acts, i) => ({ street: 'x', cards: (h.board ?? []).slice(0, i ? i + 2 : 0), lines: [], segs: acts.map((a) => { const w = a.split(' ')[0], f = !seen.has(w); seen.add(w); return [{ t: f ? `${w} (P${w})` : w, c: 0 }, { t: ` ${a.slice(w.length + 1)}.` }]; }) })) };
      const pots = streetPots(view as never, { sb: 1, bb: 2 });
      expect(pots[pots.length - 1], id).toBe(tableOf(h).pot);
    }
  });
});

describe('opening hands', () => {
  const classes = RANKS.flatMap((a, i) => RANKS.map((b, j) => (i === j ? a + b : i < j ? `${a}${b}s` : `${b}${a}o`)));
  const spot = (h: string, pos: string): HandSpot => {
    const pre = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'];
    return { kind: 'hand', ask: '', pos, hole: cardsOf(h), acts: [pre.slice(0, pre.indexOf(pos)).map((p) => `${p} folds`)], options: [] };
  };
  it('reads a hand class from two cards', () => { for (const c of classes) expect(handClass(cardsOf(c))).toBe(c); });
  it('never opens a hand that the critique folds', () => {
    const from = { early: ['UTG', 'HJ', 'CO', 'BTN', 'SB'], middle: ['HJ', 'CO', 'BTN', 'SB'], late: ['CO', 'BTN', 'SB'], fold: [] } as const;
    const off = classes.flatMap((h) => from[openFrom(h)].filter((p) => critiqueOf(spot(h, p), 'raises to 6').g !== 'green').map((p) => `${h} ${p}`));
    expect(off).toEqual([]);
  });
  it('leaves out no UTG raise that the critique calls good, and names the ones to fold too', () => {
    const off = classes.flatMap((h) => {
      const good = critiqueOf(spot(h, 'UTG'), 'raises to 6').g === 'green', fold = critiqueOf(spot(h, 'UTG'), 'folds').g === 'green';
      return good !== (openFrom(h) === 'early') || (good && fold) !== edgeOf(h) ? [`${h} raise ${good} fold ${fold}`] : [];
    });
    expect(off).toEqual([]);
  });
  it('folds early and middle hands exactly as the critique does', () => {
    const off = classes.flatMap((h) => {
      const f = openFrom(h), out: string[] = [];
      if (f !== 'early' && critiqueOf(spot(h, 'UTG'), 'folds').g !== 'green') out.push(`${h} UTG`);
      if ((f === 'late' || f === 'fold') && critiqueOf(spot(h, 'HJ'), 'folds').g !== 'green') out.push(`${h} HJ`);
      return out;
    });
    expect(off).toEqual([]);
  });
});
