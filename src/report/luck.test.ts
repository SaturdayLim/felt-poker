import { describe, expect, it } from 'vitest';
import { bestHand, DECK } from '../lib/cards';
import { cardId, drawOf, equity, evalCards, nightLuck, phi, seeded, spotLuck, type Spot } from './luck';

const ids = (cs: string[]) => cs.map(cardId);

describe('evalCards', () => {
  it('orders 7-card hands the same as bestHand', () => {
    const rng = seeded(7);
    for (let i = 0; i < 400; i++) {
      const d = [...DECK];
      for (let k = 0; k < 9; k++) { const x = k + Math.floor(rng() * (d.length - k)); [d[k], d[x]] = [d[x], d[k]]; }
      const board = d.slice(4, 9), a = [d[0], d[1], ...board], b = [d[2], d[3], ...board];
      const slow = Math.sign(bestHand(a)!.score - bestHand(b)!.score);
      const fast = Math.sign(evalCards(ids(a)) - evalCards(ids(b)));
      expect(fast).toBe(slow);
      expect(evalCards(ids(a)) >> 20).toBe(bestHand(a)!.category);
    }
  });
  it('reads the wheel as the lowest straight', () => {
    expect(evalCards(ids(['As', '2d', '3c', '4h', '5s', 'Kd', 'Qc'])) >> 20).toBe(4);
    expect(evalCards(ids(['6s', '2d', '3c', '4h', '5s', 'Kd', 'Qc']))).toBeGreaterThan(evalCards(ids(['As', '2d', '3c', '4h', '5s', 'Kd', 'Qc'])));
  });
});

describe('equity', () => {
  it('gives AA about 82% against KK before the flop', () => {
    const [aa, kk] = equity([ids(['Ah', 'As']), ids(['Kd', 'Kc'])], [], { rng: seeded(1), samples: 20000 });
    expect(aa).toBeGreaterThan(0.8);
    expect(aa).toBeLessThan(0.84);
    expect(aa + kk).toBeCloseTo(1, 2);
  });
  it('counts the river exactly: AK of hearts against QQ on the turn has 15 outs in 44 (9 hearts, 3 aces, 3 kings)', () => {
    const [draw] = equity([ids(['Ah', 'Kh']), ids(['Qs', 'Qd'])], ids(['2h', '7h', 'Jc', '3s']), { rng: seeded(1) });
    expect(draw).toBeCloseTo(15 / 44, 6);
  });
});

describe('spotLuck', () => {
  // AA against KK, all-in before the flop for 200 each; a king on the flop wins it for KK
  const spot = (n: number): Spot => ({
    n, known: { a: ['Ah', 'As'], k: ['Kd', 'Kc'] }, boards: [{ cards: ['Ks', '7c', '2d', '9h', '3s'], w: 1 }], qualify: ['a', 'k'],
    steps: [0, 1, 2].map((st) => ({ street: st as 0 | 1 | 2, field: ['a', 'k'], pot: { a: 400, k: 400 } })),
  });
  it('charges the all-in at its odds: AA loses about 82% of the pot in luck', () => {
    const r = spotLuck(spot(3));
    expect(r.a.luck).toBeGreaterThan(-0.84 * 400);
    expect(r.a.luck).toBeLessThan(-0.8 * 400);
    expect(r.a.luck + r.k.luck).toBeCloseTo(0, 0);
    expect(r.a.vari).toBeGreaterThan(0);
  });
  it('gives the same figure every time (seeded)', () => {
    expect(spotLuck(spot(3))).toEqual(spotLuck(spot(3)));
  });
  it('skips a hand with a card twice', () => {
    const s = spot(4);
    s.known.k = ['Ks', 'Kc'];
    expect(spotLuck(s)).toEqual({});
  });
});

describe('draws and the rating', () => {
  it('finds 9 outs for a flush draw and 8 for an open-ended straight draw', () => {
    expect(drawOf(ids(['Ah', 'Kh']), ids(['2h', '7h', 'Jc']), [], cardId('3h'))).toEqual({ outs: 9, unseen: 47, hit: true });
    expect(drawOf(ids(['9s', '8d']), ids(['7c', '6h', 'Kd']), [], cardId('2c'))).toEqual({ outs: 8, unseen: 47, hit: false });
    expect(drawOf(ids(['9s', '8d']), ids(['Ac', 'Kh', '2d']), [], cardId('2c'))).toBeNull();
  });
  it('rates 50 at no luck, NA under 5 hands, and above 50 for good luck', () => {
    const row = (luck: number) => ({ n: 1, r: { luck, vari: 100 ** 2, draws: [] }, counts: true });
    expect(nightLuck([row(0), row(0), row(0), row(0), row(0)]).rating).toBe(50);
    expect(nightLuck([row(50), row(50)]).rating).toBeNull();
    expect(nightLuck([row(100), row(100), row(0), row(0), row(0)]).rating).toBe(Math.round(100 * phi(200 / Math.sqrt(5 * 100 ** 2))));
    expect(phi(0)).toBeCloseTo(0.5, 6);
    expect(phi(1.96)).toBeCloseTo(0.975, 3);
  });
});
