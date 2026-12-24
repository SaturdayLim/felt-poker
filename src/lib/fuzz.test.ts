/* Random hands played through the recorder's own functions. Whatever the table does, no chip may appear or vanish. */
import { describe, expect, it } from 'vitest';
import type { Act, Card, Game, Hand, HandLog, ID } from '../types';
import { actionClosed, closeStreet, contributions, finalists, inAtEnd, minRaiseTo, newBoxLog, openStreetBoxes, partlyRecorded, potTotal, replayStreet, resolve, setAct, STREETS, type MinRaise } from './hand';
import { round2 } from './calc';
import { handSteps, resultAt, tableAt } from './replay';
import { estimateStacks, exactStacks } from './stacks';

/** Small seeded generator, so a failure repeats. */
const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const DECK = [...'23456789TJQKA'].flatMap((r) => [...'shdc'].map((s) => (r + s) as Card));

function playHand(g: Game, minRaise: MinRaise, n: number, rnd: () => number): Hand {
  const at = n * 1000;
  const stacks = exactStacks(g, n);
  const dealt = g.playerIds.filter((p) => (stacks[p] ?? 0) > 0);
  const button = dealt[n % dealt.length];
  const deck = [...DECK].sort(() => rnd() - 0.5);
  let log: HandLog = { ...newBoxLog(g, dealt, button, stacks), startedAt: at };
  for (const st of STREETS) {
    if (!log.streets[st]) log = openStreetBoxes(g, log, st, stacks);
    for (let guard = 0; ; guard++) {
      expect(guard, 'the street never ends').toBeLessThan(200);
      const rp = replayStreet(g, log, st, stacks);
      if (!rp.next) break;
      const { p, r } = rp.next, cell = rp.cells[p][r], x = rnd();
      const min = minRaiseTo(g, minRaise, cell.high, cell.inc);
      const act: Act = x < 0.22 && cell.toCall > 0 ? { k: 'fold' }
        : x < 0.75 || !cell.canRaise ? { k: 'call' }
          : x < 0.83 ? { k: 'allin' }
            : { k: 'bet', to: min + Math.floor(rnd() * 30), ...(cell.canStraddle && rnd() < 0.5 ? { dark: true } : {}) };
      log = setAct(g, log, st, p, r, act, stacks);
    }
    log = closeStreet(g, log, st, at + 1, stacks);
    if (inAtEnd(log, st).length < 2 || actionClosed(log, st)) break;
  }
  const fin = finalists(log);
  const shown: Record<ID, Card[]> = Object.fromEntries(fin.map((p, i) => [p, [deck[i * 2], deck[i * 2 + 1]]]));
  const rest = deck.slice(fin.length * 2);
  const runs = fin.length > 1 && rnd() < 0.3 ? 2 + Math.floor(rnd() * 2) : 1;
  log = { ...log, shown, runs, ...(runs > 1 ? { runFrom: 3, runCards: Array.from({ length: runs }, (_, i) => rest.slice(5 + i * 2, 7 + i * 2)) } : {}) };
  const board = rest.slice(0, 5);
  const res = resolve(g, log, board, button, {});
  expect(res.missing).toBe(false);
  return {
    id: `h${n}`, n, at, endedAt: at + 500, dealerId: button, pot: round2(res.pots.reduce((a, p) => a + p.amount, 0)), winners: res.winners,
    pots: res.pots.map((p) => ({ amount: p.amount, eligible: p.eligible, winners: p.winners })), returned: Object.keys(res.returned).length ? res.returned : undefined,
    board, shown: Object.entries(shown).map(([playerId, cards]) => ({ playerId, cards })), allIn: Object.keys(log.allInAt ?? {}).length > 0, log,
  } as unknown as Hand;
}

function check(g: Game, h: Hand) {
  const log = h.log!, start = exactStacks(g, h.n), c = contributions(g, log, log.button);
  for (const p of log.dealt) expect(c[p], 'a player puts in more than the stack').toBeLessThanOrEqual((start[p] ?? 0) + 0.005);
  const out = h.winners.reduce((a, w) => a + w.amount, 0) + Object.values(h.returned ?? {}).reduce((a, v) => a + v, 0);
  expect(out, 'chips out = chips in').toBeCloseTo(potTotal(g, log, log.button), 2);
  expect(partlyRecorded(g, log, start)).toBe(false);
  const inp = { g, log, steps: handSteps(g, log, start), start, board: h.board };
  const end = tableAt(inp, inp.steps.length), after = resultAt(inp, h), next = estimateStacks({ ...g, hands: [...g.hands, h] });
  for (const p of log.dealt) {
    expect(end.stacks[p], 'the Table charges what the log charges').toBeCloseTo((start[p] ?? 0) - (c[p] ?? 0), 2);
    expect(after.stacks[p], 'the Table ends on the next stack').toBeCloseTo(next.stack[p] ?? 0, 2);
  }
}

describe('random hands', () => {
  for (const players of [2, 3, 6, 9]) for (const minRaise of ['last', 'sb', 'double'] as const)
    it(`${players} players, ${minRaise}: every chip is accounted for`, () => {
      for (let seed = 1; seed <= 12; seed++) {
        const rnd = rng(seed * 7919 + players);
        const playerIds = Array.from({ length: players }, (_, i) => `p${i}`);
        // uneven buy-ins give side pots, and short stacks that cannot cover a blind
        const g = {
          id: 'g', name: 'g', type: 'cash', status: 'live', createdAt: 0, startedAt: 0, currency: 'S$', unitValue: 0.1, sb: 1, bb: 2, defaultBuyIn: 200,
          playerIds, seats: Object.fromEntries(playerIds.map((p, i) => [p, i + 1])),
          buyIns: playerIds.map((p, i) => ({ id: `b${i}`, playerId: p, amount: rnd() < 0.2 ? 1 + Math.floor(rnd() * 4) : 20 + Math.floor(rnd() * 200), at: 1 })),
          cashOuts: [], statusEvents: playerIds.map((p) => ({ playerId: p, status: 'playing', at: 1 })), hands: [], expenses: [], transfers: [],
        } as unknown as Game;
        const total = g.buyIns.reduce((a, b) => a + b.amount, 0);
        for (let n = 1; n <= 25; n++) {
          if (Object.values(exactStacks(g, n)).filter((v) => v > 0).length < 2) break;
          const h = playHand(g, minRaise, n, rnd);
          try { check(g, h); } catch (e) { throw new Error(`seed ${seed} hand ${n}: ${(e as Error).message}\n${JSON.stringify({ start: exactStacks(g, n), log: h.log, winners: h.winners, returned: h.returned, pots: h.pots })}`); }
          g.hands.push(h);
          const s = estimateStacks(g).stack;
          expect(Object.values(s).reduce((a: number, v) => a + (v ?? 0), 0)).toBeCloseTo(total, 2);
          for (const v of Object.values(s)) expect(v).toBeGreaterThanOrEqual(-0.005);
        }
      }
    });
});
