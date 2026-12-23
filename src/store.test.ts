import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('idb-keyval', () => ({ get: async () => undefined, set: async () => undefined, del: async () => undefined }));
import { rememberCountOpen, useStore, withoutOpenCount } from './store';
import { estimateStacks } from './lib/stacks';
import { hasCashedOut, playerStatus } from './lib/calc';

const st = () => useStore.getState();

/** A cash game with three players and a 200 buy-in each, time under test control. */
function setup() {
  const [a, b, c] = ['a', 'b', 'c'].map((n) => st().addPlayer(n).id);
  const g = st().createGame({ type: 'cash', name: 'T', playerIds: [a, b], currency: 'S$', unitValue: 0.1, sb: 1, bb: 2, defaultBuyIn: 200, tournamentBuyIn: 20, startingStack: 10000, autoBuyIn: true, rules: {} as never });
  const game = () => st().games.find((x) => x.id === g.id)!;
  const stack = (p: string) => estimateStacks(game()).stack[p];
  const tick = () => vi.advanceTimersByTime(1000);
  return { a, b, c, id: g.id, game, stack, tick };
}

describe('stacks before the game starts', () => {
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(1_000_000); useStore.setState({ players: [], games: [] }); });
  afterEach(() => vi.useRealTimers());

  it('adding, clocking out, + and deleting a buy-in never drops a playing stack to 0', () => {
    const { a, b, c, id, game, stack, tick } = setup();
    tick(); st().addPlayerToGame(id, c);
    expect([stack(a), stack(b), stack(c)]).toEqual([200, 200, 200]);
    tick(); st().clockOut(id, a, 150);
    expect(stack(a)).toBe(0);
    // the + on a player who is out: back with the 150 left, plus the new 200
    tick(); st().addBuyIn(id, a, 200);
    expect(playerStatus(game(), a)).toBe('playing');
    expect(hasCashedOut(game(), a)).toBe(false);
    expect(stack(a)).toBe(350);
    // deleting that buy-in leaves the chips from before, not 0
    tick(); st().removeBuyIn(id, game().buyIns.filter((x) => x.playerId === a).at(-1)!.id);
    expect(stack(a)).toBe(150);
    expect(playerStatus(game(), a)).toBe('playing');
    expect([stack(b), stack(c)]).toEqual([200, 200]);
  });

  it('the old cash-out never lingers on a player who plays again', () => {
    const { a, id, game, stack, tick } = setup();
    tick(); st().clockOut(id, a, 120);
    tick(); st().addBuyIn(id, a, 200);
    tick(); st().clockOut(id, a, 300);
    // one clock-out of 300, not 120 + 300
    expect(game().cashOuts.filter((x) => x.playerId === a).map((x) => x.amount)).toEqual([300]);
    tick(); expect(st().backIn(id, a)).toEqual({ kind: 'resumed', chips: 300 });
    expect(stack(a)).toBe(300);
  });

  it('back in after a clock-out of 0 chips buys in: the stack is never silently 0', () => {
    const { a, id, game, stack, tick } = setup();
    tick(); st().clockOut(id, a, 0);
    tick(); expect(st().backIn(id, a)).toEqual({ kind: 'rebuy', chips: 200 });
    expect(playerStatus(game(), a)).toBe('playing');
    expect(hasCashedOut(game(), a)).toBe(false);
    expect(game().cashOuts.filter((x) => x.playerId === a)).toEqual([]);
    expect(stack(a)).toBe(200);
  });

  it('+ on a player clocked out with 0 chips drops the 0 cash-out and buys in', () => {
    const { a, id, game, stack, tick } = setup();
    tick(); st().clockOut(id, a, 0);
    tick(); st().addBuyIn(id, a, 200);
    expect(hasCashedOut(game(), a)).toBe(false);
    expect(playerStatus(game(), a)).toBe('playing');
    expect(stack(a)).toBe(200);
  });

  it('back in with chips left writes those chips as the count', () => {
    const { a, id, game, stack, tick } = setup();
    tick(); st().clockOut(id, a, 90);
    tick(); expect(st().backIn(id, a)).toEqual({ kind: 'resumed', chips: 90 });
    expect(game().counts?.at(-1)).toMatchObject({ playerId: a, chips: 90 });
    expect(stack(a)).toBe(90);
  });

  it('count page: leaving without closing puts back the cash-outs it filled, and keeps older ones', () => {
    const { a, b, id, game, stack, tick } = setup();
    tick(); st().clockOut(id, a, 120);
    const opened = game().cashOuts.map((c) => ({ ...c }));
    // the count fills every player, then Back to game restores the list from before it opened
    tick(); st().setCashOut(id, a, 130); st().setCashOut(id, b, 280);
    expect(stack(b)).toBe(0);
    st().restoreCashOuts(id, opened);
    expect(game().status).toBe('live');
    expect(game().cashOuts).toEqual(opened);
    expect(hasCashedOut(game(), b)).toBe(false);
    expect(stack(b)).toBe(200);
    expect(game().cashOuts.filter((x) => x.playerId === a).map((x) => x.amount)).toEqual([120]);
  });

  it('a player with no cash-out who is out comes back with a default buy-in', () => {
    const { a, id, stack, tick } = setup();
    tick(); st().setStatus(id, a, 'out');
    tick(); expect(st().backIn(id, a)).toEqual({ kind: 'rebuy', chips: 200 });
    expect(stack(a)).toBe(400);
  });
});

describe('reopen game', () => {
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(1_000_000); useStore.setState({ players: [], games: [] }); });
  afterEach(() => vi.useRealTimers());

  it('seats the players who were at the table at close with their cash-out chips; earlier leavers stay out', () => {
    const { a, b, id, game, stack, tick } = setup();
    tick(); st().clockOut(id, b, 120); // b leaves early
    tick(); st().setCashOut(id, a, 260); // the End game count writes a cash-out, then Close game
    tick(); st().finishGame(id);
    expect(playerStatus(game(), a)).toBe('out');
    tick(); st().reopenGame(id);
    expect(game().status).toBe('live');
    expect(game().endedAt).toBeUndefined();
    expect(playerStatus(game(), a)).toBe('playing');
    expect(hasCashedOut(game(), a)).toBe(false);
    expect(stack(a)).toBe(260);
    expect(playerStatus(game(), b)).toBe('out');
    expect(hasCashedOut(game(), b)).toBe(true);
  });

  it('seats a player who was still playing at close', () => {
    const { a, b, id, game, tick } = setup();
    tick(); st().finishGame(id);
    tick(); st().reopenGame(id);
    expect([playerStatus(game(), a), playerStatus(game(), b)]).toEqual(['playing', 'playing']);
  });
});

describe('undo on a paid payment', () => {
  it('works the open payments out again when they cross', () => {
    const { a, b, id, game } = setup();
    st().setCashOut(id, a, 250); st().setCashOut(id, b, 150);
    st().finishGame(id);
    const first = game().transfers[0];
    st().setTransferResolved(id, first.id, true);
    st().setCashOut(id, a, 230); st().setCashOut(id, b, 170);
    st().refreshTransfers(id);
    expect(game().transfers).toHaveLength(2); // the paid one, and the difference back
    st().setTransferResolved(id, first.id, false);
    expect(game().transfers.map((t) => [t.from, t.to, t.resolved])).toEqual([[b, a, false]]);
  });
});

describe('open final count', () => {
  const kept = new Map<string, string>();
  beforeEach(() => {
    kept.clear();
    vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => { kept.set(k, v); }, removeItem: (k: string) => { kept.delete(k); } });
    vi.useFakeTimers(); vi.setSystemTime(1_000_000); useStore.setState({ players: [], games: [] });
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it('viewers keep the real stacks while the host fills in the count', () => {
    const { a, b, id, game, tick } = setup();
    tick(); st().clockOut(id, b, 120); // b left before the count
    tick(); rememberCountOpen(game());
    st().setCashOut(id, a, 260);
    expect(estimateStacks(game()).stack[a]).toBe(0);
    expect(estimateStacks(withoutOpenCount(game())).stack[a]).toBe(200);
    expect(hasCashedOut(withoutOpenCount(game()), b)).toBe(true);
    st().finishGame(id);
    expect(hasCashedOut(withoutOpenCount(game()), a)).toBe(true);
  });
});
