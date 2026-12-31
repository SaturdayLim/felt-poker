import { describe, expect, it } from 'vitest';
import { LESSONS, TOPICS } from './lessons';
import { MORE } from './more';
import { DECK, RANKS, bestHand, isValidCard } from '../lib/cards';
import type { Card } from '../types';
import { cardsOf, critiqueOf, edgeOf, handClass, openFrom, openShares, optionLabel, postOrder, preOrder, streetLines, tableOf, type HandSpot, type Spot } from './spots';
import { BTN_ONLY, streetPots } from '../report/critique';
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
      const more = (MORE[l.id] ?? []).flatMap((m) => [m.head, m.text, ...(m.steps ?? []), ...m.points, m.key, m.note ?? '', ...(m.acts ?? []).flatMap((a) => [a[0], a[1]]), ...(m.sets ?? []).map((x) => x[0]), ...(m.sum ?? []).map((x) => x[0]), ...(m.bars ?? []).map((x) => x.label), ...(m.hand?.acts.flatMap((a) => streetLines(m.hand!, a)) ?? [])]);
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
    expect(1 / from(['early'])).toBeCloseTo(12, 0); expect(from(['early', 'middle', 'late', 'button'])).toBeCloseTo(0.4, 2);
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
  it('the longer explanations belong to a lesson, cover every lesson, and have real cards', () => {
    expect(Object.keys(MORE).filter((id) => !LESSONS.some((l) => l.id === id))).toEqual([]);
    for (const l of LESSONS) expect(MORE[l.id]?.length, l.id).toBeGreaterThanOrEqual(3);
    for (const [id, ms] of Object.entries(MORE)) for (const m of ms) {
      const c = [...(m.hole ?? []), ...(m.board ?? [])];
      expect(c.every(isValidCard), id).toBe(true); expect(new Set(c).size, id).toBe(c.length);
      if (m.board) expect([3, 4, 5], id).toContain(m.board.length);
      for (const [, set] of m.sets ?? []) { expect(set.every(isValidCard), id).toBe(true); expect(new Set(set).size, id).toBe(set.length); }
      // four short blocks: a card is read at a glance
      expect(m.text.length, `${id}: ${m.text}`).toBeLessThanOrEqual(115);
      for (const p of m.points) expect(p.length, `${id}: ${p}`).toBeLessThanOrEqual(115);
      // a title names the thing or the rule (owner, 31 Dec 2026)
      expect(m.head, id).not.toMatch(/^(When|What|Why|How)\b[^?]*$/);
      if (m.note) expect(m.note.length, `${id}: ${m.note}`).toBeLessThanOrEqual(115);
      // the chips after a raise are the chips before it plus what it adds
      (m.acts ?? []).forEach((a, i, all) => { if (a[3] !== undefined && i && all[i - 1][2]) expect(a[2], `${id}: ${a}`).toBe(Math.max(...all.slice(0, i).map((x) => x[2] ?? 0)) + a[3]); });
      expect(m.key.length, `${id}: ${m.key}`).toBeLessThanOrEqual(85);
      for (const t of [m.head, m.text, ...m.points, m.key, m.note ?? '', ...(m.steps ?? [])]) expect(t, id).not.toMatch(/[–—;]|n't\b/);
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
  it('the figures in the longer explanations of Math are right', () => {
    const c = (n: number, k: number) => { let v = 1; for (let i = 0; i < k; i++) v = (v * (n - i)) / (i + 1); return v; };
    const near = (a: number, b: number, d = 0.0051) => expect(Math.abs(a - b), `${a} is not about ${b}`).toBeLessThan(d);
    const byRiver = (outs: number) => 1 - c(47 - outs, 2) / c(47, 2);
    // often
    near(1 - c(44, 3) / c(50, 3), 0.32); near(1 - c(44, 5) / c(50, 5), 0.49); expect(1326 / 24).toBeCloseTo(55, 0); near((1 - 1 / 221) ** 200, 0.4);
    expect(c(50, 3) / c(11, 3)).toBeCloseTo(119, 0); near((c(11, 3) * c(39, 2) + c(11, 4) * 39 + c(11, 5)) / c(50, 5), 0.06);
    // twofour, implied: the draws
    near(9 / 47, 0.19); near(byRiver(9), 0.35); near(byRiver(15), 0.54); near(byRiver(12), 0.45); expect(38 / 9).toBeCloseTo(4.2, 1);
    // foldmath: 10 into 20 with 9 outs on the turn, and no bet on the river
    const ev = (f: number) => f * 20 + (1 - f) * ((9 / 46) * 30 - (37 / 46) * 10);
    near(ev(0.1), 0, 0.1); near(0.6 ** 2, 0.36); near(0.6 ** 3, 0.22);
    // luck
    const atLeast = (n: number, k: number) => Array.from({ length: n - k + 1 }, (_, i) => c(n, k + i)).reduce((a, b) => a + b, 0) / 2 ** n;
    near(2 * atLeast(10, 7), 0.34); near(atLeast(5, 4), 0.19); near(atLeast(10, 8), 0.055, 0.001); near(atLeast(20, 16), 1 / 170, 0.0001);
    // spr: three bets of two thirds of the pot, from 15 in the pot and 194 behind
    let pot = 15, left = 194; for (let i = 0; i < 3; i++) { const b = (pot * 2) / 3; left -= b; pot += 2 * b; } expect(left / 194).toBeGreaterThan(0.5);
  });
  it('the cards in the longer explanations of Math do what the text says', () => {
    const left = (seen: string[]) => (DECK as string[]).filter((x) => !seen.includes(x));
    const kind = (cards: string) => bestHand(cards.split(' '))!.name;
    const score = (cards: string) => bestHand(cards.split(' '))!.score;
    const pairs = (seen: string[], ok: (a: string, b: string) => boolean) => { const d = left(seen); return d.flatMap((a, i) => d.slice(i + 1).filter((b) => ok(a, b) || ok(b, a))).length; };
    const is = (x: string, y: string) => (a: string, b: string) => a[0] === x && b[0] === y;
    // price: 9 hearts, and 6 more kings and eights
    const outs = left('Qh Jh Th 9s 3h'.split(' ')).filter((x) => /straight|flush/i.test(kind(`Qh Jh Th 9s 3h ${x}`)));
    expect(outs).toHaveLength(15);
    // dirty: the same 7 helps J-10 and 10-6 more
    expect(score('Jc Tc 9h 8s 2d 7c')).toBeGreaterThan(score('6c 5d 9h 8s 2d 7c')); expect(score('Tc 6h 9h 8s 2d 7c')).toBeGreaterThan(score('6c 5d 9h 8s 2d 7c'));
    // combos
    const k = 'Kd Qs Kh 7c 2s'.split(' '); expect(pairs(k, is('K', 'K'))).toBe(1); expect(pairs(k, is('A', 'K'))).toBe(8);
    expect(pairs(['Qh', 'Qc'], is('A', 'K'))).toBe(16); expect(pairs(['Qh', 'Qc'], is('J', 'J'))).toBe(6);
    // bluffcount: the ways, who is ahead, and that the hearts missed
    const board = 'Ad Jh 6h 3s 8c', seen = `As 9s ${board}`.split(' '), mine = score(`As 9s ${board}`);
    expect([is('A', 'Q'), is('A', 'J'), is('8', '8'), is('6', '6'), is('3', '3')].map((f) => pairs(seen, f))).toEqual([8, 6, 3, 3, 3]);
    for (const h of ['Ac Qc', 'Ac Js', '8s 8d', '6s 6d', '3c 3d']) expect(score(`${h} ${board}`), h).toBeGreaterThan(mine);
    for (const h of ['Kh Qh', 'Kh Th', 'Qh Th', 'Th 9h', '7h 5h', '5h 4h']) expect(kind(`${h} ${board}`), h).toMatch(/high/i);
    // lastcall: 9-9 beats an 8 and what missed, and loses to a jack
    const river = 'Jc 8c 4d 2s 3h', nines = score(`9h 9d ${river}`);
    for (const h of ['Ts 9c', 'Ac Qc', '8h 7h']) expect(score(`${h} ${river}`), h).toBeLessThan(nines);
    expect(score(`Jd Td ${river}`)).toBeGreaterThan(nines);
    expect(tableOf({ ...MORE.lastcall[1].hand!, board: river.split(' ') } as Parameters<typeof tableOf>[0])).toMatchObject({ pot: 37, toCall: 12 });
  });
  it('the figures in the longer explanations of Advanced strategy and People are right', () => {
    const near = (a: number, b: number, d = 0.0051) => expect(Math.abs(a - b), `${a} is not about ${b}`).toBeLessThan(d);
    const left = (seen: string[]) => (DECK as string[]).filter((x) => !seen.includes(x));
    const score = (cards: string) => bestHand(cards.split(' '))!.score;
    const ways = (seen: string, x: string, y: string) => { const d = left(seen.split(' ')); return d.flatMap((a, i) => d.slice(i + 1).filter((b) => (a[0] === x && b[0] === y) || (a[0] === y && b[0] === x))).length; };
    const suit = (seen: string, s: string) => { const n = left(seen.split(' ')).filter((x) => x[1] === s).length; return (n * (n - 1)) / 2; };
    // reraised, steal, squeeze, lightthree
    near(12 / 39, 0.31); near(34 / 1326, 1 / 39); near(6 / 9, 0.67); near(30 / 45, 2 / 3); near(170 / 69, 2.5, 0.05); expect(6 * 9 - 4 * 18).toBe(-18);
    // favour: A-A, K-K and A-K on A-K-4
    expect(ways('Ah Kd 4c', 'A', 'A') + ways('Ah Kd 4c', 'K', 'K') + ways('Ah Kd 4c', 'A', 'K')).toBe(15);
    // semibluff, float: a hundred bets and ten tries
    expect(Math.round((60 * 9) / 46)).toBe(12); expect(40 * 20 + 12 * 30 - 48 * 10).toBe(680); expect(4 * 20 - 4 * 5 - 2 * 18).toBe(24);
    const helps = left('Qs Js 9s 6d 2c'.split(' ')).filter((x) => 'QJT'.includes(x[0]) || x[1] === 's'); expect(helps).toHaveLength(19);
    // thin: the ways that call
    const k = 'Kd Jc Kh 8c 4s 6h 2d', me = score(k), better: [string, string][] = [['K', 'Q'], ['K', '8'], ['8', '8'], ['6', '6'], ['4', '4']], worse: [string, string][] = [['K', 'T'], ['K', '9'], ['T', 'T'], ['9', '9']];
    const sum = (l: [string, string][]) => l.reduce((n, [x, y]) => n + ways(k, x, y), 0);
    expect([sum(worse), sum(better), ways(k, 'K', 'T') + ways(k, 'K', '9')]).toEqual([28, 23, 16]);
    const b = 'Kh 8c 4s 6h 2d'; for (const h of ['Ks Qh', 'Ks 8d', '8s 8d', '6s 6d', '4h 4d']) expect(score(`${h} ${b}`), h).toBeGreaterThan(me); for (const h of ['Ks Th', 'Ks 9h', 'Ts Td', '9s 9d']) expect(score(`${h} ${b}`), h).toBeLessThan(me);
    // scare, control
    near(8 / 47, 1 / 6, 0.01); near(1 - (39 * 38) / (47 * 46), 0.315); near(5 / 46, 1 / 9);
    // riverraise: 7-5 has a straight, and the price
    expect(bestHand('7c 5d Jh 8h 4c 3s 6h'.split(' '))!.name).toMatch(/straight/i);
    expect(tableOf({ ...MORE.riverraise[1].hand!, board: MORE.riverraise[1].board } as Parameters<typeof tableOf>[0])).toMatchObject({ pot: 160, toCall: 55 });
    // bigsmall, blockers, unblock
    expect(60 / 160).toBe(3 / 8); expect([ways('Ks', 'K', 'Q'), ways('Ks Kd', 'K', 'Q'), ways('As', 'A', 'K'), ways('As Ad', 'A', 'A')]).toEqual([12, 8, 12, 1]);
    const r = 'Ks 9h 5h 3c 2d'; expect([suit(r, 'h'), suit(`${r} Ah`, 'h'), suit(`${r} Ah 6h`, 'h')]).toEqual([55, 45, 36]); expect([ways(`${r} Qc Jc`, 'K', 'Q'), ways(`${r} Qc Jc`, 'K', 'J')]).toEqual([9, 9]);
    // crowd, straddle, bounty
    near(0.8 ** 3, 0.51); near(0.8 ** 4, 0.41); near(8 / 57, 0.14); near(4 / 47, 0.09); near(12 / 19, 0.63); near(6 / 59, 0.1); expect(Math.round(1326 / ways('Ks', '7', '2'))).toBe(83); near(5 / 83, 1 / 17);
    // players: what three calls bring, from a pot of 13
    const three = (share: number) => { let pot = 13, won = 0; for (let i = 0; i < 3; i++) { const x = pot * share; won += x; pot += 2 * x; } return won; };
    near(three(0.5), 45, 1); near(three(0.75), 95, 1);
    // made: a hand that moves down, and 12 outs against a better queen
    expect(left('Qh Jh Qc 8h 4h Ac Qs'.split(' ')).filter((x) => score(`Qh Jh Qc 8h 4h ${x}`) > score(`Ac Qs Qc 8h 4h ${x}`)).length).toBeGreaterThanOrEqual(12);
  });
  it('the line of hands by seat grows from UTG to the BTN, drops at the SB, and fits the text of its card', () => {
    const s = Object.fromEntries(openShares());
    expect(Math.abs(s.UTG - 1 / 12)).toBeLessThan(0.01); expect(Math.abs(s.BTN - 0.4)).toBeLessThan(0.01);
    expect(s.HJ).toBeGreaterThan(s.UTG); expect(s.CO).toBeGreaterThan(s.HJ);
    expect(s.BTN).toBeGreaterThan(s.CO); expect(s.SB).toBeLessThan(s.BTN);
    expect(MORE.facing[0].bars!.map((b) => b.v)).toEqual([expect.closeTo(s.UTG, 2), expect.closeTo(s.BTN, 2)]);
  });
  it('the chances of A-J, A-9 and A-10 in the longer explanations are right', () => {
    const suits = ['s', 'h', 'd', 'c'], grid = RANKS.flatMap((a, i) => RANKS.map((b, j) => (i === j ? a + b : i < j ? `${a}${b}s` : `${b}${a}o`)));
    const ways = (h: string) => suits.flatMap((x, i) => suits.flatMap((y, j) => ((h.length === 2 ? i < j : h[2] === 's' ? i === j : i !== j) ? [[h[0] + x, h[1] + y]] : [])));
    let seed = 11; const pick = <X,>(l: readonly X[]) => { seed = (seed * 48271) % 2147483647; return l[seed % l.length]; };
    const share = (me: string[], range: string[]) => {
      const all2 = range.flatMap(ways).filter((h) => !h.some((x) => me.includes(x))); let w = 0; const n = 5000;
      for (let i = 0; i < n; i++) {
        const o = pick(all2), used = new Set([...me, ...o]), b: string[] = [];
        while (b.length < 5) { const x = pick(DECK); if (!used.has(x)) { used.add(x); b.push(x); } }
        const r = wins([...me, ...b], [...o, ...b]); w += r === 'a' ? 1 : r === 'split' ? 0.5 : 0;
      }
      return w / n;
    };
    const careful = ['AA', 'KK', 'QQ', 'JJ', 'TT', '99', '88', '77', 'AKs', 'AKo', 'AQs', 'AQo'];
    expect(careful.flatMap(ways)).toHaveLength(80);
    const [a, b] = MORE.ranges[1].bars!;
    expect(Math.abs(share(['As', 'Jd'], careful) - a.v)).toBeLessThan(0.03);
    expect(Math.abs(share(['As', 'Jd'], grid.filter((h) => openFrom(h) !== 'fold')) - b.v)).toBeLessThan(0.03);
    expect(Math.abs(share(['Ac', '9d'], grid.filter((h) => h.length === 2 || h.includes('A') || [...h.slice(0, 2)].every((x) => 'KQJT'.includes(x)))) - 0.49)).toBeLessThan(0.03);
    expect(Math.abs(share(['Ah', 'Tc'], ['AA', 'KK', 'QQ', 'JJ', 'AKs', 'AKo', 'AQs', 'AQo']) - 0.27)).toBeLessThan(0.03);
  }, 30000);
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
    expect(choices.length).toBeGreaterThanOrEqual(38);
    const full = Object.entries(MORE).flatMap(([id, ms]) => ms.flatMap((m) => (m.hand ? [{ id: `${id}, ${m.head}`, s: { ...m.hand, board: m.board } }] : [])));
    for (const { id, s } of [...hands, ...examples, ...choices, ...full]) {
      const seats = postOrder(s), out = new Set<string>(), pre = preOrder(s);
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
    const from = { early: ['UTG', 'HJ', 'CO', 'BTN', 'SB'], middle: ['HJ', 'CO', 'BTN', 'SB'], late: ['CO', 'BTN', 'SB'], button: ['BTN'], fold: [] } as const;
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
  it('has eight hands for the BTN alone, which may be folded there, and are a fold from the HJ', () => {
    expect(classes.filter((h) => openFrom(h) === 'button').sort()).toEqual([...BTN_ONLY].sort());
    for (const h of BTN_ONLY) {
      expect(critiqueOf(spot(h, 'BTN'), 'raises to 6').g, h).toBe('green'); expect(critiqueOf(spot(h, 'BTN'), 'folds').g, h).toBe('green');
      for (const p of ['UTG', 'HJ', 'CO']) expect(critiqueOf(spot(h, p), 'folds').g, `${h} ${p}`).toBe('green');
    }
  });
  it('folds early and middle hands exactly as the critique does', () => {
    const off = classes.flatMap((h) => {
      const f = openFrom(h), out: string[] = [];
      if (f !== 'early' && critiqueOf(spot(h, 'UTG'), 'folds').g !== 'green') out.push(`${h} UTG`);
      if ((f === 'late' || f === 'button' || f === 'fold') && critiqueOf(spot(h, 'HJ'), 'folds').g !== 'green') out.push(`${h} HJ`);
      return out;
    });
    expect(off).toEqual([]);
  });
});
