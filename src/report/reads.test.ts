import { describe, expect, it } from 'vitest';
import { critiqueFor, type CritClose, type Decision, type PlayerCrit } from './critique';
import { against, allReads, decisionsOf, likelyRange, replays, sureOf, topReads, trendOf, type ReadInput } from './reads';
import { emptyStyle, type StyleCounts } from '../lib/style';

const input = (over: { logged?: number; vpip?: number; pfr?: number; sawFlop?: number; wtsd?: number; style?: Partial<StyleCounts>; decisions?: ReadInput['decisions'] } = {}): ReadInput => ({
  s: { logged: over.logged ?? 0, vpip: over.vpip ?? 0, pfr: over.pfr ?? 0, sawFlop: over.sawFlop ?? 0, wtsd: over.wtsd ?? 0, style: { ...emptyStyle(), ...over.style } },
  vpipTarget: 34, decisions: over.decisions ?? [],
});
const d = (over: Partial<Decision>): Decision => ({ pre: false, did: 'call', rec: 'call', facing: true, bluff: false, add: 4, ...over });
/** `hit` decisions of one kind and `n - hit` of another, one per hand. */
const many = (hit: number, n: number, bad: Partial<Decision>, good: Partial<Decision>, from = 1) =>
  Array.from({ length: n }, (_, i) => ({ d: d(i < hit ? { ...bad, add: i + 1 } : good), ref: { n: from + i } }));
const loose = (hit: number, n: number) => many(hit, n, { rec: 'fold', miss: 'loose' }, {});

describe('how sure a read is', () => {
  it('the likely range narrows with more chances', () => {
    const [a, b] = likelyRange(3, 5), [c, e] = likelyRange(60, 100);
    expect(b - a).toBeGreaterThan(0.6);
    expect(e - c).toBeLessThan(0.2);
    expect(c).toBeLessThan(0.6); expect(e).toBeGreaterThan(0.6);
  });
  it('3 of 5 and 7 of 10 are no read, 10 of 12 an early sign, 70 of 90 a clear pattern', () => {
    expect(sureOf(3, 5, 0.6, 0.45)).toBeNull();
    expect(sureOf(7, 10, 0.6, 0.45)).toBeNull();
    expect(sureOf(10, 12, 0.6, 0.45)).toBe('early');
    expect(sureOf(12, 12, 0.6, 0.45)).toBe('early');
    expect(sureOf(70, 90, 0.6, 0.45)).toBe('clear');
  });
  it('reads low rates the same way', () => {
    expect(sureOf(0, 30, 0.25, 0.6)).toBe('clear');
    expect(sureOf(12, 30, 0.25, 0.6)).toBeNull();
  });
});

describe('player reads', () => {
  it('a chip result is never a read', () => {
    // 3 of 8 showdowns won for +66 used to read as a strength
    expect(allReads(input({ logged: 33, vpip: 12, pfr: 5, sawFlop: 29, wtsd: 8 }))).toEqual([]);
  });
  it('names the hands behind a card read, most chips first', () => {
    const r = allReads(input({ decisions: loose(20, 30) }))[0];
    expect(r).toMatchObject({ key: 'looseCalls', kind: 'weakness', sure: 'clear', hit: 20, n: 30 });
    expect(r.hands.slice(0, 2).map((h) => h.n)).toEqual([20, 19]);
  });
  it('gives one read per topic, so a leak and its opposite never both show', () => {
    const x = input({ sawFlop: 40, wtsd: 30, decisions: loose(20, 30), style: { foldCbet: 1, foldCbetOpp: 12 } });
    expect(allReads(x).map((r) => r.key)).toEqual(['looseCalls']);
  });
  it('drops the action-only read once enough graded decisions answer the question', () => {
    const calls = { calls: 60, betsRaises: 20 };
    const fine = many(0, 25, {}, { did: 'raise', rec: 'raise' });
    expect(allReads(input({ style: calls })).map((r) => r.key)).toContain('passive');
    expect(allReads(input({ style: calls, decisions: fine })).map((r) => r.key)).not.toContain('passive');
  });
  it('cards for a few hands do not overrule what the action shows', () => {
    const tidy = many(2, 24, { pre: true, rec: 'fold', did: 'call', miss: 'loose' }, { pre: true, rec: 'fold', did: 'fold' });
    expect(allReads(input({ logged: 100, vpip: 82, pfr: 50, decisions: tidy }))[0].key).toBe('vpipHigh');
    expect(allReads(input({ logged: 40, vpip: 32, pfr: 20, decisions: tidy })).map((r) => r.key)).not.toContain('vpipHigh');
  });
  it('no praise for flop bets while the bluffs go wrong', () => {
    const x = input({ style: { cbet: 19, cbetOpp: 20 } });
    expect(allReads(x)[0]).toMatchObject({ key: 'cbet', kind: 'strength' });
    const bluffs = many(14, 16, { did: 'raise', rec: 'check', bluff: true, miss: 'bluff', facing: false }, { did: 'raise', rec: 'raise', bluff: true, facing: false });
    expect(allReads({ ...x, decisions: bluffs }).map((r) => r.key)).toEqual(['badBluffs']);
  });
  it('counts a weak starting hand once, whatever the later raises', () => {
    const one = d({ pre: true, rec: 'fold', did: 'call', miss: 'loose' });
    const x = input({ decisions: Array.from({ length: 10 }, (_, i) => [{ d: one, ref: { n: i } }, { d: { ...one, did: 'fold' as const }, ref: { n: i } }]).flat() });
    expect(allReads(x).find((r) => r.key === 'weakHands')).toMatchObject({ hit: 10, n: 10 });
  });
  it('the focus is a leak, with at most 2 more and 2 strengths', () => {
    const t = topReads(input({ logged: 80, vpip: 70, pfr: 0, decisions: loose(20, 30) }));
    expect(t.focus?.kind).toBe('weakness');
    expect(t.leaks.length).toBeLessThanOrEqual(2);
  });
  it('a loose player hears fold more before raise more', () => {
    const weak = Array.from({ length: 50 }, (_, i) => ({ d: d({ pre: true, rec: 'fold', did: i < 44 ? 'call' : 'fold', miss: i < 44 ? 'loose' : undefined }), ref: { n: i } }));
    const t = topReads(input({ logged: 81, vpip: 64, pfr: 0, decisions: weak }));
    expect([t.focus?.key, t.leaks[0]?.key]).toEqual(['weakHands', 'raisePre']);
  });
  it('does not call raises rare for a loose player who raises 1 hand in 5', () => {
    expect(against(input({ logged: 81, vpip: 68, pfr: 17 }))?.title).toBe('Plays too many hands');
    expect(against(input({ logged: 81, vpip: 30, pfr: 1 }))?.title).toBe('Rarely raises before the flop');
  });
  it('the plan against a player uses the action only', () => {
    const x = input({ logged: 40, vpip: 30, pfr: 1, style: { foldCbet: 12, foldCbetOpp: 14 } });
    expect(against(x)?.title).toBe('Gives up on the flop');
    expect(against(input())).toBeNull();
  });
});

describe('last game against the games before', () => {
  it('calls a change only past what chance gives', () => {
    const was = input({ decisions: loose(30, 60) });
    expect(trendOf('looseCalls', was, input({ decisions: loose(2, 20) }))?.trend).toBe('better');
    expect(trendOf('looseCalls', was, input({ decisions: loose(18, 20) }))?.trend).toBe('worse');
    expect(trendOf('looseCalls', was, input({ decisions: loose(9, 20) }))?.trend).toBe('same');
    expect(trendOf('looseCalls', was, input({ decisions: loose(1, 5) }))).toBeNull();
  });
  it('knows that a low rate can be the leak', () => {
    expect(trendOf('raisePre', input({ vpip: 60, pfr: 3 }), input({ vpip: 20, pfr: 10 }))?.trend).toBe('better');
  });
});

describe('plays to look at again', () => {
  const close = (g: CritClose['g'], add: number, miss?: Decision['miss']): CritClose => ({ g, v: g, text: '', why: `why ${add}`, d: d({ add, miss }) });
  const crit = { hands: [
    { n: 1, status: 'cards', lines: {}, close: { 0: { 0: close('blue', 90, 'small'), 1: close('green', 200) } } },
    { n: 2, status: 'cards', lines: {}, close: { 0: { 0: close('red', 5, 'loose') } } },
    { n: 3, status: 'cards', lines: {}, close: { 0: { 0: close('red', 40, 'loose'), 1: close('red', 60, 'loose') } } },
    { n: 4, status: 'cards', lines: {}, close: { 0: { 0: close('green', 40) } } },
  ] } as unknown as PlayerCrit;
  it('red first, then the most chips, one per hand, good plays left out', () => {
    expect(replays(crit).map((x) => [x.n, x.text])).toEqual([[3, 'why 60'], [2, 'why 5'], [1, 'why 90']]);
  });
  it('shows the same mistake twice at most', () => {
    const same = { hands: Array.from({ length: 6 }, (_, i) => ({ n: i, status: 'cards', lines: {}, close: { 0: { 0: close('red', i, i === 0 ? 'bluff' : 'loose') } } })) } as unknown as PlayerCrit;
    expect(replays(same).map((x) => x.n)).toEqual([5, 4, 0]);
  });
  it('collects the decisions with their hands', () => {
    expect(decisionsOf(crit, 'g1').length).toBe(6);
    expect(decisionsOf(crit, 'g1')[0].ref).toEqual({ n: 1, g: 'g1' });
  });
});

describe('a solid player over a few nights', () => {
  // a seeded generator: the test gives the same answer each time
  let seed = 7;
  const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  const bin = (n: number, p: number) => { let k = 0; for (let i = 0; i < n; i++) if (rnd() < p) k++; return k; };
  const night = (N: number): ReadInput => {
    const vpip = bin(N, 0.34), flops = Math.round(N * 0.35), c = Math.round(N * 0.12);
    const calls = Math.round(N * 0.2), bets = Math.round(N * 0.4);
    return input({
      logged: N, vpip, pfr: bin(vpip, 0.6), sawFlop: flops, wtsd: bin(flops, 0.3),
      style: { foldCbet: bin(c, 0.45), foldCbetOpp: c, cbet: bin(c, 0.55), cbetOpp: c, bbDefend: bin(c, 0.6), bbDefendOpp: c, calls: bin(bets, 0.35), betsRaises: bets },
      decisions: [
        ...many(bin(Math.round(N * 0.6), 0.15), Math.round(N * 0.6), { pre: true, rec: 'fold', did: 'call', miss: 'loose' }, { pre: true, rec: 'fold', did: 'fold' }),
        ...many(bin(calls, 0.1), calls, { rec: 'fold', miss: 'loose' }, {}, 1000),
        ...many(bin(bets, 0.1), bets, { did: 'raise', rec: 'raise', miss: 'small', facing: false }, { did: 'raise', rec: 'raise', facing: false }, 2000),
      ],
    });
  };
  it.each([30, 80, 200])('gets a wrong clear leak in under 2%% of %i-hand samples, and an early one in under 15%%', (N) => {
    let clear = 0, early = 0;
    const T = 1500;
    for (let i = 0; i < T; i++) {
      const leaks = allReads(night(N)).filter((r) => r.kind === 'weakness');
      if (leaks.some((r) => r.sure === 'clear')) clear++;
      if (leaks.some((r) => r.sure === 'early')) early++;
    }
    expect(clear / T).toBeLessThan(0.02);
    expect(early / T).toBeLessThan(0.15);
  });
});

describe('close spots', () => {
  /** 30 hands of the same spot, graded by the critique: the reads must agree with the grades. */
  const night30 = (pos: string, hole: string, before: string[], did: string) => {
    const views = Array.from({ length: 30 }, (_, i) => {
      const seen = new Set<string>(), lines = [...before, `${pos} ${did}`];
      const segs = lines.map((l) => { const [w, ...r] = l.split(' '), f = !seen.has(w); seen.add(w); return [{ t: f ? `${w} (${w === pos ? 'You' : `P${w}`})` : w, c: 0 }, { t: ` ${r.join(' ')}.` }]; });
      return { n: i + 1, pot: 0, button: 'PBTN', shown: [], result: '', dealt: 6, streets: [{ street: 'Pre-flop', cards: [], lines: [], segs }] };
    });
    const cards = Object.fromEntries(views.map((v) => [v.n, { cards: hole.split(' '), lvl: null }]));
    const dec = decisionsOf(critiqueFor(views as never, 'You', cards as never, { sb: 1, bb: 2 }));
    return { dec, keys: allReads(input({ decisions: dec })).map((r) => `${r.kind} ${r.key}`) };
  };
  const co = ['UTG folds', 'HJ folds'];
  it('a hand graded fine is never a leak', () => {
    for (const x of [night30('CO', 'Qs 4s', co, 'raises to 6'), night30('BTN', 'Js Jd', [...co, 'CO is all-in for 200'], 'calls'), night30('UTG', '9s 9d', [], 'folds')]) {
      expect(x.dec).toHaveLength(30);
      expect(x.dec.every((y) => y.d.close && !y.d.miss)).toBe(true);
      expect(x.keys).toEqual([]);
    }
  });
  it('a clear fold that is played is still a leak', () => {
    expect(night30('CO', '7s 2s', co, 'raises to 6').keys).toEqual(['weakness weakHands']);
  });
});
