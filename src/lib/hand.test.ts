import { describe, expect, it } from 'vitest';
import type { Act, Game, Hand, HandLog } from '../types';
import { handStats } from './calc';
import { handSteps } from './replay';
import { estAllIn, typedAllIn, isTakedown, bountyQualifiers, bountyWinner, is27, lostChips, minRaiseTo, partlyRecorded, potsAndReturns, unknownBoxes, actionClosed, closeStreet, contributions, fillBefore, finalists, inAtEnd, inAtStart, newBoxLog, newLog, openStreet, openStreetBoxes, pfr, potTotal, replayStreet, resolve, rowOrder, setAct, setStreetPot, streetOrder, switchRuns, takedown, tapPlayer, typeBet, vpip, wentToShowdown } from './hand';

const ids = ['CY', 'Edwin', 'Mike', 'Fabian', 'Everett'];
const game = () => ({
  id: 'g', type: 'cash', sb: 1, bb: 2, unitValue: 0.1, playerIds: ids,
  seats: { CY: 1, Edwin: 2, Mike: 3, Fabian: 4, Everett: 5 },
  buyIns: [], cashOuts: [], expenses: [], hands: [], statusEvents: [], transfers: [],
}) as unknown as Game;

describe('a caller who folds later matched the bet', () => {
  it('the short all-in cannot win chips it never matched', () => {
    // A bet, B went all-in for 40, C called 100 and folded to 50 more
    expect(potsAndReturns({ A: 150, B: 40, C: 100 }, ['A', 'B'])).toEqual({
      pots: [{ amount: 120, eligible: ['A', 'B'] }, { amount: 120, eligible: ['A'] }], returned: { A: 50 },
    });
  });
  it('every chip lands, and a winner never takes more from a player than it put in', () => {
    let seed = 7; const rnd = (n: number) => { seed = (seed * 48271) % 2147483647; return seed % n; };
    for (let t = 0; t < 3000; t++) {
      const ids = ['A', 'B', 'C', 'D', 'E'].slice(0, 2 + rnd(4));
      const live = ids.filter((_, i) => i < 2 || rnd(2));
      const top = 20 + rnd(200);
      // a folded player never put in more than the top live wager
      const c: Record<string, number> = Object.fromEntries(ids.map((p) => [p, p === live[0] ? top : 1 + rnd(top)]));
      const { pots, returned } = potsAndReturns(c, live);
      const all = Object.values(c).reduce((a, b) => a + b, 0);
      expect(pots.reduce((a, p) => a + p.amount, 0) + Object.values(returned).reduce((a, b) => a + b, 0)).toBe(all);
      for (const w of live) {
        const most = ids.reduce((a, q) => a + Math.min(c[q], c[w]), 0);
        const can = pots.filter((p) => p.eligible.includes(w)).reduce((a, p) => a + p.amount, 0) + (returned[w] ?? 0);
        expect(can).toBe(most);
      }
    }
  });
});

describe('a player dealt in with no chips', () => {
  it('cannot take part in the pot: the folded chips go to the last real bettor', () => {
    const g = game();
    const stacks = { CY: 0, Edwin: 200, Mike: 200, Fabian: 200, Everett: 200 };
    let log = newBoxLog(g, ids, 'Edwin', stacks);
    const rp = () => replayStreet(g, log, 'preflop', stacks);
    log = setAct(g, log, 'preflop', rp().next!.p, 0, { k: 'bet', to: 24 }, stacks);
    // the player with no chips calls: all-in for nothing, still in the hand
    while (rp().next) log = setAct(g, log, 'preflop', rp().next!.p, rp().next!.r, { k: rp().next!.p === 'CY' ? 'call' : 'fold' }, stacks);
    log = closeStreet(g, log, 'preflop', 1, stacks);
    const res = resolve(g, log, [], 'Edwin', {});
    const putIn = potTotal(g, log, 'Edwin');
    expect(inAtEnd(log, 'preflop')).toContain('CY');
    expect(finalists(log)).not.toContain('CY');
    expect(res.missing).toBe(false);
    expect(res.winners.reduce((a, w) => a + w.amount, 0) + Object.values(res.returned).reduce((a, v) => a + v, 0)).toBe(putIn);
    expect(lostChips(g, { log, winners: res.winners, returned: res.returned })).toBe(0);
    expect(lostChips(g, { log, winners: [] })).toBe(putIn);
  });
});

describe('bet entry', () => {
  it('posts blinds and has everyone call the big blind', () => {
    const log = newLog(game(), ids, 'bets', 'Edwin');
    expect(log.streets.preflop!.bets).toEqual({ Mike: 2, Fabian: 2, Everett: 2, CY: 2, Edwin: 2 });
    expect(log.streets.preflop!.prev).toMatchObject({ Mike: 1, Fabian: 2, Everett: 0 });
  });

  it('a raise updates callers; a fold keeps only what was in before', () => {
    const g = game();
    let log = newLog(g, ids, 'bets', 'Edwin');
    log = typeBet(g, log, 'preflop', 'CY', 20);
    expect(log.streets.preflop!.bets).toMatchObject({ CY: 20, Edwin: 20, Mike: 20, Fabian: 20, Everett: 20 });
    log = tapPlayer(log, 'preflop', 'Mike');      // small blind folds: 1 stays in
    log = tapPlayer(log, 'preflop', 'Everett');   // limped 2, folds to the raise
    expect(log.streets.preflop!.bets).toMatchObject({ Mike: 1, Everett: 2 });
    expect(pfr(log, 'CY')).toBe(true);
    expect(vpip(g, log, 'Everett', 'Edwin')).toBe(true); // limped then folded: still voluntary
    expect(vpip(g, log, 'Mike', 'Edwin')).toBe(false);
    expect(inAtStart(log, 'flop')).toEqual(['CY', 'Edwin', 'Fabian']);
  });

  it('replays hand 22: two all-ins, an uncalled 36 returned, run twice', () => {
    const g = game();
    const stacks = { CY: 116, Edwin: 1000, Mike: 50, Fabian: 154, Everett: 50 };
    let log = newLog(g, ids, 'bets', 'Edwin', stacks);
    log = typeBet(g, log, 'preflop', 'CY', 20, stacks);
    log = tapPlayer(log, 'preflop', 'Mike', stacks);
    log = tapPlayer(log, 'preflop', 'Everett', stacks);
    log = typeBet(g, log, 'preflop', 'Everett', 0, stacks); // Everett had not limped: override to 0
    log = openStreet(g, log, 'flop', stacks);
    log = openStreet(g, log, 'turn', stacks);
    log = typeBet(g, log, 'turn', 'Edwin', 170, stacks);
    expect(log.streets.turn!.bets).toEqual({ CY: 96, Edwin: 170, Fabian: 134 });
    expect(Object.keys(log.allInAt!).sort()).toEqual(['CY', 'Fabian']);
    expect(actionClosed(log, 'turn')).toBe(true);
    expect(contributions(g, log, 'Edwin')).toEqual({ CY: 116, Edwin: 190, Mike: 1, Fabian: 154, Everett: 0 });

    log = { ...log, runs: 2, runFrom: 4, runCards: [['5c'], ['8h']], shown: { CY: ['7d', '2c'], Edwin: ['9h', 'Jh'], Fabian: ['Qc', '9d'] } };
    const r = resolve(g, log, ['Qd', '7s', '6h', 'Th', '5c'], 'Edwin', {});
    expect(r.returned).toEqual({ Edwin: 36 });
    expect(r.pots.map((p) => [p.amount, p.eligible.sort()])).toEqual([[349, ['CY', 'Edwin', 'Fabian']], [76, ['Edwin', 'Fabian']]]);
    expect(r.pots[0].runs.map((x) => x.winners)).toEqual([['Fabian'], ['Edwin']]);
    expect(Object.fromEntries(r.winners.map((w) => [w.playerId, w.amount]))).toEqual({ Fabian: 213, Edwin: 212 });
    expect(r.missing).toBe(false);
    expect(finalists(log).sort()).toEqual(['CY', 'Edwin', 'Fabian']);
  });
});

describe('pot counting', () => {
  it('estimates wagers from each street pot', () => {
    const g = game();
    let log = newLog(g, ids, 'count', 'Edwin');
    log = tapPlayer(log, 'preflop', 'Mike');    // folds the small blind
    log = tapPlayer(log, 'preflop', 'Everett');
    log = setStreetPot(log, 'preflop', 61);
    log = openStreet(g, log, 'flop');
    log = tapPlayer(log, 'flop', 'CY');
    log = setStreetPot(log, 'flop', 101);
    const c = contributions(g, log, 'Edwin');
    expect(c).toEqual({ CY: 20, Edwin: 40, Mike: 1, Fabian: 40, Everett: 0 });
    expect(vpip(g, log, 'CY', 'Edwin')).toBe(true);
    expect(vpip(g, log, 'Mike', 'Edwin')).toBe(false);
  });
});

describe('all-in detection', () => {
  it('a call that uses the whole stack is all-in, and closes the action', () => {
    const g = game();
    const stacks = { CY: 200, Edwin: 200, Mike: 200, Fabian: 200, Everett: 200 };
    let log = newLog(g, ids, 'bets', 'Edwin', stacks);
    log = tapPlayer(log, 'preflop', 'Everett', stacks);
    log = typeBet(g, log, 'preflop', 'CY', 20, stacks);
    log = tapPlayer(log, 'preflop', 'Mike', stacks);
    log = openStreet(g, log, 'flop', stacks);
    log = typeBet(g, log, 'flop', 'Fabian', 30, stacks);
    log = openStreet(g, log, 'turn', stacks);
    log = typeBet(g, log, 'turn', 'Edwin', 300, stacks);
    expect(log.streets.turn!.bets).toEqual({ Fabian: 150, CY: 150, Edwin: 150 });
    expect(Object.keys(log.allInAt!).sort()).toEqual(['CY', 'Edwin', 'Fabian']);
    expect(actionClosed(log, 'turn')).toBe(true);
  });
});

describe('action order', () => {
  it('after the flop, action starts left of the button: the big blind acts before the cutoff', () => {
    const g = game();
    let log = newLog(g, ids, 'bets', 'Edwin');
    log = tapPlayer(log, 'preflop', 'Everett');
    log = tapPlayer(log, 'preflop', 'Mike');
    log = openStreet(g, log, 'flop');
    const live = inAtStart(log, 'flop');
    expect(streetOrder(g, log, 'flop').filter((p) => live.includes(p))).toEqual(['Fabian', 'CY', 'Edwin']);
    expect(streetOrder(g, log, 'preflop')).toEqual(['Everett', 'CY', 'Edwin', 'Mike', 'Fabian']);
  });
});

describe('action boxes', () => {
  // The user's mockup: button Bel, SB Gab, BB Clar, then Nat, Ev, Nic. Everyone has 200.
  const six = ['Bel', 'Gab', 'Clar', 'Nat', 'Ev', 'Nic'];
  const g6 = () => ({ ...game(), playerIds: six, seats: Object.fromEntries(six.map((p, i) => [p, i + 1])) }) as unknown as Game;
  const stacks = Object.fromEntries(six.map((p) => [p, 200]));

  const setAllCall = (g: Game, l: HandLog): HandLog => {
    let out = l;
    for (const p of ['Nat', 'Ev', 'Nic', 'Bel', 'Gab', 'Clar']) out = setAct(g, out, 'preflop', p, ['Gab', 'Clar'].includes(p) ? 1 : 0, { k: 'call' }, stacks);
    return out;
  };

  it('rows run from the small blind to the button; blinds post in column 1 and act from column 2', () => {
    const g = g6();
    const log = newBoxLog(g, six, 'Bel', stacks);
    expect(rowOrder(g, log)).toEqual(['Gab', 'Clar', 'Nat', 'Ev', 'Nic', 'Bel']);
    const rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Gab[0]).toMatchObject({ post: true, amount: 1 });
    expect(rp.cells.Clar[0]).toMatchObject({ post: true, amount: 2 });
    // blinds posted: two open columns from the start, because the SB and BB act again after the button
    expect(rp.cols).toBe(2);
    expect(rp.cells.Gab[1]).toMatchObject({ needed: true });
    expect(rp.cells.Clar[1]).toMatchObject({ needed: true });
    expect(rp.next).toEqual({ p: 'Nat', r: 0 });
    // no blinds on the flop: one column until a bet reopens the action
    const flop = replayStreet(g, openStreetBoxes(g, closeStreet(g, setAllCall(g, log), 'preflop', 1, stacks), 'flop', stacks), 'flop', stacks);
    expect(flop.cols).toBe(1);
    expect(potTotal(g, log)).toBe(3);
  });

  it('replays the mockup: a raise opens column 2, a re-raise opens column 3 for one player', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'call' }, stacks);
    log = setAct(g, log, 'preflop', 'Ev', 0, { k: 'call' }, stacks);
    expect(replayStreet(g, log, 'preflop', stacks).cols).toBe(2);
    log = setAct(g, log, 'preflop', 'Nic', 0, { k: 'bet', to: 4 }, stacks);
    let rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cols).toBe(2); // action reopens
    log = setAct(g, log, 'preflop', 'Bel', 0, { k: 'fold' }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Bel[1].needed).toBe(false); // folded: greyed in column 2
    expect(rp.next).toEqual({ p: 'Gab', r: 1 });
    log = setAct(g, log, 'preflop', 'Gab', 1, { k: 'call' }, stacks);
    log = setAct(g, log, 'preflop', 'Clar', 1, { k: 'fold' }, stacks);
    log = setAct(g, log, 'preflop', 'Nat', 1, { k: 'bet', to: 10 }, stacks);
    log = setAct(g, log, 'preflop', 'Ev', 1, { k: 'fold' }, stacks);
    log = setAct(g, log, 'preflop', 'Nic', 1, { k: 'call' }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cols).toBe(3);
    expect(six.filter((p) => rp.cells[p][2].needed)).toEqual(['Gab']);
    log = setAct(g, log, 'preflop', 'Gab', 2, { k: 'call' }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.next).toBeNull();
    expect(rp.street.bets).toEqual({ Bel: 0, Gab: 10, Clar: 2, Nat: 10, Ev: 2, Nic: 10 });
    expect(potTotal(g, log)).toBe(34);
    expect(inAtEnd(log, 'preflop')).toEqual(['Gab', 'Nat', 'Nic']);
  });

  it('limped pot: column 2 opens for the blinds once column 1 is done', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    for (const p of ['Nat', 'Ev', 'Nic', 'Bel']) log = setAct(g, log, 'preflop', p, 0, { k: 'call' }, stacks);
    const rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cols).toBe(2);
    expect(rp.next).toEqual({ p: 'Gab', r: 1 });
    expect(rp.cells.Clar[1]).toMatchObject({ needed: true, toCall: 0 }); // big blind option
  });

  it('picking a later box fills the boxes before it: fold facing a bet, check otherwise', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = fillBefore(g, log, 'preflop', 'Nic', 0, stacks);
    log = setAct(g, log, 'preflop', 'Nic', 0, { k: 'bet', to: 6 }, stacks);
    const rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Nat[0].act).toMatchObject({ k: 'fold', d: true });
    expect(rp.cells.Ev[0].act).toMatchObject({ k: 'fold', d: true });
    expect(rp.next).toEqual({ p: 'Bel', r: 0 });
    log = setAct(g, log, 'preflop', 'Bel', 0, { k: 'call' }, stacks);
    // on the flop nobody has bet: skipped boxes check
    let l2 = closeStreet(g, log, 'preflop', 1, stacks);
    expect(inAtEnd(l2, 'preflop')).toEqual(['Bel', 'Nic']);
    l2 = openStreetBoxes(g, l2, 'flop', stacks);
    const fo = replayStreet(g, l2, 'flop', stacks).order;
    l2 = fillBefore(g, l2, 'flop', fo[fo.length - 1], 0, stacks);
    expect(replayStreet(g, l2, 'flop', stacks).cells[fo[0]][0].act).toMatchObject({ k: 'call', d: true });
  });

  it('closing a street: empty boxes fold when facing a bet; a skipped-ahead street keeps them in', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 6 }, stacks);
    const closed = closeStreet(g, log, 'preflop', 1, stacks);
    expect(inAtEnd(closed, 'preflop')).toEqual(['Nat']);
    const partial = closeStreet(g, log, 'preflop', 1, stacks, true);
    expect(inAtEnd(partial, 'preflop')).toEqual(six);
    expect(potTotal(g, partial)).toBe(36);
  });

  it('partly recorded only while a skipped box is empty or the hand stops early', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 6 }, stacks);
    // skipped to the flop: the boxes after Nat are unknown
    let l = closeStreet(g, log, 'preflop', 1, stacks, true);
    expect(unknownBoxes(g, l, stacks)).toBeGreaterThan(0);
    expect(partlyRecorded(g, l, stacks)).toBe(true);
    // fill every skipped box: everyone folds to Nat, so the hand ended preflop and is whole again
    const rp = replayStreet(g, l, 'preflop', stacks);
    for (const p of rp.order) rp.cells[p].forEach((c, r) => { if (c.needed && c.implied) l = setAct(g, l, 'preflop', p, r, { k: 'fold' }, stacks); });
    expect(unknownBoxes(g, l, stacks)).toBe(0);
    expect(partlyRecorded(g, l, stacks)).toBe(false);
    // stopping on the flop with two players able to bet is partly recorded
    let two = fillBefore(g, log, 'preflop', 'Clar', 1, stacks);
    two = setAct(g, two, 'preflop', 'Clar', 1, { k: 'call' }, stacks);
    two = closeStreet(g, two, 'preflop', 1, stacks);
    two = closeStreet(g, openStreetBoxes(g, two, 'flop', stacks), 'flop', 1, stacks);
    expect(inAtEnd(two, 'flop').length).toBeGreaterThan(1);
    expect(partlyRecorded(g, two, stacks)).toBe(true);
  });

  it('heads-up: the button posts the small blind and acts first preflop', () => {
    const g = g6();
    const log = newBoxLog(g, ['Bel', 'Gab'], 'Bel', stacks);
    expect(streetOrder(g, log, 'preflop')).toEqual(['Bel', 'Gab']);
    const rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Bel[0].post && rp.cells.Gab[0].post).toBe(true);
    expect(rp.next).toEqual({ p: 'Bel', r: 1 });
    expect(streetOrder(g, log, 'flop')).toEqual(['Gab', 'Bel']);
  });

  it('all-in is capped at the stack and marks the player', () => {
    const g = g6();
    const st = { ...stacks, Nat: 50 };
    let log = newBoxLog(g, six, 'Bel', st);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'allin' }, st);
    expect(log.streets.preflop!.bets.Nat).toBe(50);
    expect(log.allInAt?.Nat).toBe('preflop');
  });

  it('an all-in logged for exactly the stack, or with a typed number above it, takes the stack and no more', () => {
    const g = g6();
    const st = { ...stacks, Nat: 50 };
    let log = newBoxLog(g, six, 'Bel', st);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'allin', to: 50 }, st); // typed equal to the stack
    expect(log.streets.preflop!.bets.Nat).toBe(50);
    expect(log.allInAt?.Nat).toBe('preflop');
    let log2 = newBoxLog(g, six, 'Bel', st);
    log2 = setAct(g, log2, 'preflop', 'Nat', 0, { k: 'allin', to: 999 }, st); // typed above the stack
    expect(log2.streets.preflop!.bets.Nat).toBe(50);
  });

  it('a call for less than the bet is an all-in call capped at the stack', () => {
    const g = g6();
    const st = { ...stacks, Ev: 30 };
    let log = newBoxLog(g, six, 'Bel', st);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 100 }, st);
    log = setAct(g, log, 'preflop', 'Ev', 0, { k: 'call' }, st);
    expect(log.streets.preflop!.bets.Ev).toBe(30);
    expect(log.allInAt?.Ev).toBe('preflop');
  });

  it('a range stack: the all-in is logged at the amount given (the lower end) and is flagged, not treated as the stack', () => {
    const g = g6();
    const st = { ...stacks } as Record<string, number>;
    delete st.Nat; // the stack is a range: no exact figure
    let log = newBoxLog(g, six, 'Bel', st);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'allin', to: 80, est: true } as Act, st);
    expect(log.streets.preflop!.bets.Nat).toBe(80);
    expect(log.allInAt?.Nat).toBe('preflop');
    expect(estAllIn(log, 'Nat')).toBe(true);
    expect(typedAllIn(log, 'Nat')).toBe(false);
    const typed = setAct(g, newBoxLog(g, six, 'Bel', st), 'preflop', 'Nat', 0, { k: 'allin', to: 80 }, st);
    expect(estAllIn(typed, 'Nat')).toBe(false);
    expect(typedAllIn(typed, 'Nat')).toBe(true);
  });

  it('only the latest box of a player stands; earlier ones are marked past', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    for (const p of ['Nat', 'Ev', 'Nic', 'Bel']) log = setAct(g, log, 'preflop', p, 0, { k: 'call' }, stacks);
    let rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Gab[0].past).toBe(false); // the 1 stands until the small blind acts
    log = setAct(g, log, 'preflop', 'Gab', 1, { k: 'bet', to: 2 }, stacks); // typing 2 = calling 2
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Gab[0].past).toBe(true);
    expect(rp.street.bets.Gab).toBe(2);
    expect(rp.street.raisers).toEqual([]);
  });

  it('an action whose bet was changed earlier is forgotten', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'call' }, stacks);
    log = setAct(g, log, 'preflop', 'Ev', 0, { k: 'call' }, stacks);
    expect(replayStreet(g, log, 'preflop', stacks).cells.Ev[0].act?.k).toBe('call');
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 6 }, stacks); // Ev had called 2, not 6
    const rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Ev[0].act).toBeNull();
    expect(rp.next).toEqual({ p: 'Ev', r: 0 });
  });

  it('a dark raise before the flop is a straddle: the straddler gets the last word', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 4, dark: true }, stacks);
    for (const p of ['Ev', 'Nic', 'Bel']) log = setAct(g, log, 'preflop', p, 0, { k: 'call' }, stacks);
    log = setAct(g, log, 'preflop', 'Gab', 1, { k: 'call' }, stacks);
    log = setAct(g, log, 'preflop', 'Clar', 1, { k: 'call' }, stacks);
    const rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.straddles).toEqual(['Nat']);
    expect(rp.next).toEqual({ p: 'Nat', r: 1 });
    expect(rp.cells.Nat[1].toCall).toBe(0);
    expect(rp.street.raisers).toEqual([]);
    // after the flop a dark action is only a mark
    let l2 = setAct(g, log, 'preflop', 'Nat', 1, { k: 'call' }, stacks);
    l2 = closeStreet(g, l2, 'preflop', 1, stacks);
    l2 = openStreetBoxes(g, l2, 'flop', stacks);
    l2 = setAct(g, l2, 'flop', 'Gab', 0, { k: 'call', dark: true }, stacks);
    expect(replayStreet(g, l2, 'flop', stacks).next?.p).toBe('Clar');
  });

  it('minimum raise house rules', () => {
    const g = g6();
    // last raise (standard): 2, 4, 6, 8
    expect(minRaiseTo(g, 'last', 2, 2)).toBe(4);
    expect(minRaiseTo(g, 'last', 4, 2)).toBe(6);
    expect(minRaiseTo(g, 'last', 10, 6)).toBe(16);
    // small-blind steps: 2, 3, 4, 5
    expect(minRaiseTo(g, 'sb', 2, 2)).toBe(3);
    // double: 2, 4, 8, 16
    expect(minRaiseTo(g, 'double', 4, 2)).toBe(8);
    // opening bet after the flop
    expect(minRaiseTo(g, 'last', 0, 0)).toBe(2);
    expect(minRaiseTo(g, 'sb', 0, 0)).toBe(1);
    // the replay tracks the largest raise for the cell
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 8 }, stacks);
    const c = replayStreet(g, log, 'preflop', stacks).cells.Ev[0];
    expect([c.high, c.inc]).toEqual([8, 6]);
  });

  it('only the first to act (or the next after straddles) can straddle', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'call' }, stacks);
    log = setAct(g, log, 'preflop', 'Ev', 0, { k: 'bet', to: 4, dark: true }, stacks); // not first: a plain raise
    let rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.straddles).toEqual([]);
    expect(rp.cells.Ev[0].canStraddle).toBe(false);
    expect(rp.street.raisers).toEqual(['Ev']);
    // a chain from the first to act: Nat straddles, Ev re-straddles
    log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 4, dark: true }, stacks);
    log = setAct(g, log, 'preflop', 'Ev', 0, { k: 'bet', to: 6, dark: true }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.straddles).toEqual(['Nat', 'Ev']);
    expect(rp.cells.Nic[0].canStraddle).toBe(true); // next in the chain may re-straddle
    log = setAct(g, log, 'preflop', 'Nic', 0, { k: 'call' }, stacks);
    expect(replayStreet(g, log, 'preflop', stacks).cells.Bel[0].canStraddle).toBe(false); // chain broken
  });

  it('a sleeper straddle wakes up behind folds: CO may straddle after UTG straddles and the rest fold', () => {
    const g = g6();
    // Nat (UTG) straddles to 4, Ev folds: Nic (CO) still has the straddle option
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 4, dark: true }, stacks);
    log = setAct(g, log, 'preflop', 'Ev', 0, { k: 'fold' }, stacks);
    let rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Nic[0].canStraddle).toBe(true);
    log = setAct(g, log, 'preflop', 'Nic', 0, { k: 'bet', to: 8, dark: true }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.straddles).toEqual(['Nat', 'Nic']);
    expect(rp.street.raisers).toEqual([]);
    expect(rp.high).toBe(8);
    expect(rp.cells.Bel[0].canStraddle).toBe(true); // the button may straddle again
    // the replay and the action log read both straddles, with the fold between them
    expect(handSteps(g, log, stacks).filter((x) => x.k !== 'sb' && x.k !== 'bb').map((x) => [x.pid, x.k, x.to])).toEqual([['Nat', 'straddle', 4], ['Ev', 'fold', 0], ['Nic', 'straddle', 8]]);
    // the straddlers get a later turn: everyone else calls, then Nat and Nic act again
    log = setAct(g, log, 'preflop', 'Bel', 0, { k: 'call' }, stacks);
    for (const p of ['Gab', 'Clar']) log = setAct(g, log, 'preflop', p, 1, { k: 'call' }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.next).toEqual({ p: 'Nat', r: 1 });
    expect(rp.cells.Nat[1].toCall).toBe(4);
    expect(rp.waiting.map((w) => w.p)).toEqual(['Nat', 'Nic']); // both straddlers have a later turn, UTG first
    log = setAct(g, log, 'preflop', 'Nat', 1, { k: 'call' }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.next).toEqual({ p: 'Nic', r: 1 });
    expect(rp.cells.Nic[1].toCall).toBe(0);
    // a sleeper straddle with no straddle before it: UTG folds, UTG+1 straddles
    let l2 = newBoxLog(g, six, 'Bel', stacks);
    l2 = setAct(g, l2, 'preflop', 'Nat', 0, { k: 'fold' }, stacks);
    l2 = setAct(g, l2, 'preflop', 'Ev', 0, { k: 'bet', to: 4, dark: true }, stacks);
    expect(replayStreet(g, l2, 'preflop', stacks).straddles).toEqual(['Ev']);
  });

  it('a call before CO ends the straddles: a dark raise from CO is a plain raise', () => {
    const g = g6();
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 4, dark: true }, stacks);
    log = setAct(g, log, 'preflop', 'Ev', 0, { k: 'call' }, stacks);
    let rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Nic[0].canStraddle).toBe(false);
    log = setAct(g, log, 'preflop', 'Nic', 0, { k: 'bet', to: 8, dark: true }, stacks);
    rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.straddles).toEqual(['Nat']);
    expect(rp.street.raisers).toEqual(['Nic']);
    // a raise before CO does the same
    let l2 = newBoxLog(g, six, 'Bel', stacks);
    l2 = setAct(g, l2, 'preflop', 'Nat', 0, { k: 'fold' }, stacks);
    l2 = setAct(g, l2, 'preflop', 'Ev', 0, { k: 'bet', to: 6 }, stacks);
    expect(replayStreet(g, l2, 'preflop', stacks).cells.Nic[0].canStraddle).toBe(false);
  });

  it('the last live player cannot reopen the action against nobody', () => {
    const g = g6();
    // everyone folds to the straddler: no turn left for them
    let log = newBoxLog(g, six, 'Bel', stacks);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'bet', to: 4, dark: true }, stacks);
    for (const p of ['Ev', 'Nic', 'Bel']) log = setAct(g, log, 'preflop', p, 0, { k: 'fold' }, stacks);
    for (const p of ['Gab', 'Clar']) log = setAct(g, log, 'preflop', p, 1, { k: 'fold' }, stacks);
    let rp = replayStreet(g, log, 'preflop', stacks);
    expect(rp.cells.Nat[1]?.needed ?? false).toBe(false);
    expect(rp.next).toBeNull();
    // everyone else all-in: the last player can call but not raise
    const st = { ...stacks, Nat: 10 };
    log = newBoxLog(g, six, 'Bel', st);
    log = setAct(g, log, 'preflop', 'Nat', 0, { k: 'allin' }, st);
    for (const p of ['Ev', 'Nic', 'Bel']) log = setAct(g, log, 'preflop', p, 0, { k: 'fold' }, st);
    log = setAct(g, log, 'preflop', 'Gab', 1, { k: 'fold' }, st);
    rp = replayStreet(g, log, 'preflop', st);
    expect(rp.cells.Clar[1]).toMatchObject({ needed: true, canRaise: false, toCall: 8 });
    log = setAct(g, log, 'preflop', 'Clar', 1, { k: 'bet', to: 50 }, st);
    rp = replayStreet(g, log, 'preflop', st);
    expect(rp.street.bets.Clar).toBe(10); // the raise counts as a call
    expect(rp.cells.Clar[1].act?.k).toBe('call');
  });
});

describe('2-7 bounty', () => {
  it('reads 2-7 offsuit, and suited only when allowed', () => {
    expect(is27(['7d', '2c'], false)).toBe(true);
    expect(is27(['2c', '7d'], false)).toBe(true);
    expect(is27(['7c', '2c'], false)).toBe(false);
    expect(is27(['7c', '2c'], true)).toBe(true);
    expect(is27(['7c', '3d'], true)).toBe(false);
    expect(is27(['7c'], true)).toBe(false);
  });

  const pot = (amount: number, eligible: string[], runs: string[][]) => ({ amount, eligible, winners: [], runs: runs.map((w) => ({ winners: w })), manual: false });

  it('revealed cards: a shown 2-7 that lost still wins it; winning hand and exclusive win do not', () => {
    const res = { pots: [pot(100, ['CY', 'Edwin'], [['Edwin']])], winners: [{ playerId: 'Edwin', amount: 100 }], missing: false };
    const shown = { CY: ['7d', '2c'], Edwin: ['As', 'Ah'] };
    expect(bountyWinner(res, ['CY', 'Edwin'], shown, { win: 'shown', suited: false })).toBe('CY');
    expect(bountyWinner(res, ['CY', 'Edwin'], shown, { win: 'won', suited: false })).toBeNull();
    expect(bountyWinner(res, ['CY', 'Edwin'], shown, { win: 'sole', suited: false })).toBeNull();
  });

  it('a chopped pot is a winning hand but not an exclusive win', () => {
    const res = { pots: [pot(100, ['CY', 'Edwin'], [['CY', 'Edwin']])], winners: [{ playerId: 'CY', amount: 50 }, { playerId: 'Edwin', amount: 50 }], missing: false };
    expect(bountyQualifiers(res, ['CY', 'Edwin'], 'won')).toEqual(['CY', 'Edwin']);
    expect(bountyQualifiers(res, ['CY', 'Edwin'], 'sole')).toEqual([]);
  });

  it('exclusive win: the main pot alone with a side pot lost to others counts; winning one run of two does not', () => {
    const side = { pots: [pot(90, ['CY', 'Edwin', 'Mike'], [['CY']]), pot(40, ['Edwin', 'Mike'], [['Mike']])], winners: [{ playerId: 'CY', amount: 90 }, { playerId: 'Mike', amount: 40 }], missing: false };
    expect(bountyQualifiers(side, ['CY', 'Edwin', 'Mike'], 'sole')).toEqual(['CY']); // Mike won only the side pot: not the best hand on the table
    const twice = { pots: [pot(100, ['CY', 'Edwin'], [['CY'], ['Edwin']])], winners: [{ playerId: 'CY', amount: 50 }, { playerId: 'Edwin', amount: 50 }], missing: false };
    expect(bountyQualifiers(twice, ['CY', 'Edwin'], 'sole')).toEqual([]);
  });

  it('winning uncontested and showing 2-7 counts under every rule', () => {
    const res = { pots: [pot(30, ['CY'], [['CY']])], winners: [{ playerId: 'CY', amount: 30 }], missing: false };
    for (const win of ['shown', 'won', 'sole'] as const) expect(bountyWinner(res, ['CY'], { CY: ['2h', '7s'] }, { win, suited: false })).toBe('CY');
  });
});

describe('run-out needs no further action', () => {
  const log3 = (allInAt: Record<string, 'preflop' | 'flop' | 'turn' | 'river'>) => ({ v: 1, mode: 'bets', dealt: ['A', 'B', 'C'], streets: { preflop: { bets: {}, prev: {}, typed: {}, folded: [], raisers: [] }, flop: { bets: {}, prev: {}, typed: {}, folded: [], raisers: [] }, turn: { bets: {}, prev: {}, typed: {}, folded: [], raisers: [] } }, allInAt, runs: 1, runCards: [], shown: {}, mucked: [], startedAt: 1 }) as unknown as HandLog;
  it('one all-in with 2 still able to bet stays open', () => {
    expect(actionClosed(log3({ A: 'preflop' }), 'preflop')).toBe(false);
  });
  it('a second all-in on the turn closes the turn, not an earlier street', () => {
    const l = log3({ A: 'preflop', B: 'turn' });
    expect(actionClosed(l, 'preflop')).toBe(false);
    expect(actionClosed(l, 'flop')).toBe(false);
    expect(actionClosed(l, 'turn')).toBe(true);
  });
});

describe('Not shown and takedowns', () => {
  const three = ['CY', 'Edwin', 'Mike'];
  const g3 = () => ({ ...game(), playerIds: three, seats: { CY: 1, Edwin: 2, Mike: 3 } }) as unknown as Game;
  const board = ['Qd', '7s', '6h', 'Th', '5c'];
  const base = (over: Partial<HandLog>): HandLog => ({ ...newLog(g3(), three, 'bets', 'CY'), ...over });

  it('everyone else Not shown: the one player left wins without a showdown', () => {
    const log = base({ mucked: ['Edwin', 'Mike'] });
    const res = resolve(g3(), log, board, 'CY', {});
    expect(res.missing).toBe(false);
    expect(res.winners).toEqual([{ playerId: 'CY', amount: 6 }]);
    expect(wentToShowdown(log)).toBe(false);
    expect(takedown({ log })).toBe(true);
  });

  it('a hand where everyone folded is a takedown too', () => {
    let log = newLog(g3(), three, 'bets', 'CY');
    log = tapPlayer(log, 'preflop', 'Edwin');
    log = tapPlayer(log, 'preflop', 'Mike');
    expect(wentToShowdown(log)).toBe(false);
    expect(takedown({ log })).toBe(true);
  });

  it('everyone Not shown: the last to muck in showdown order wins, not the last one tapped', () => {
    const g = g3();
    // showdown order from the small blind (Edwin), button CY: Edwin, Mike, CY
    for (const mucked of [['CY', 'Edwin', 'Mike'], ['Mike', 'CY', 'Edwin'], ['Edwin', 'Mike', 'CY']]) {
      const res = resolve(g, base({ mucked }), board, 'CY', {});
      expect(res.winners.map((w) => w.playerId)).toEqual(['CY']);
      expect(res.missing).toBe(false);
    }
  });

  it('a Not shown player still waiting beside a shown hand leaves the pot undecided', () => {
    const log = base({ shown: { CY: ['As', 'Ad'] }, mucked: ['Mike'] });
    const res = resolve(g3(), log, board, 'CY', {});
    expect(res.missing).toBe(true);
  });

  it('two hands compared is a showdown; the Not shown player cannot win it', () => {
    const log = base({ shown: { CY: ['As', 'Ad'], Edwin: ['Kh', '2d'] }, mucked: ['Mike'] });
    const res = resolve(g3(), log, board, 'CY', {});
    expect(wentToShowdown(log)).toBe(true);
    expect(takedown({ log })).toBe(false);
    expect(res.winners.map((w) => w.playerId)).toEqual(['CY']);
  });

  it('winner shows and the loser taps Not shown: a real showdown, not a takedown', () => {
    const log = base({ shown: { CY: ['As', 'Ad'] }, mucked: ['Edwin', 'Mike'] });
    expect(wentToShowdown(log)).toBe(true);
    expect(takedown({ log })).toBe(false);
    expect(isTakedown(log)).toBe(false);
    const res = resolve(g3(), log, board, 'CY', {});
    expect(res.winners.map((w) => w.playerId)).toEqual(['CY']);
    // the viewer lists the losers as Not shown
    const h = { id: "h", tags: [], n: 1, pot: 6, winners: res.winners, board, shown: [{ playerId: 'CY', cards: ['As', 'Ad'] }], log } as unknown as Hand;
    const gm = { ...g3(), name: 'T', type: 'cash', status: 'live', startedAt: 0, buyIns: [], hands: [h] } as unknown as Game;
    expect(handStats(gm).showdowns).toBe(1);
  });

  it('everyone Not shown is a takedown by the last in showdown order; a 2-7 reveal in a takedown is no showdown', () => {
    const log = base({ mucked: ['CY', 'Edwin', 'Mike'] });
    expect(isTakedown(log)).toBe(true);
    expect(wentToShowdown(log)).toBe(false);
    let folded = newLog(g3(), three, 'bets', 'CY');
    folded = tapPlayer(folded, 'preflop', 'Edwin');
    folded = tapPlayer(folded, 'preflop', 'Mike');
    folded = { ...folded, shown: { Edwin: ['2c', '7d'] } };
    const h = { id: "h", tags: [], n: 1, pot: 3, winners: [{ playerId: 'CY', amount: 3 }], board: [], shown: [{ playerId: 'Edwin', cards: ['2c', '7d'] }], log: folded } as unknown as Hand;
    const gm = { ...g3(), name: 'T', type: 'cash', status: 'live', startedAt: 0, buyIns: [], hands: [h] } as unknown as Game;
    expect(isTakedown(folded)).toBe(true);
    expect(handStats(gm).showdowns).toBe(0);
  });

  it('takedown needs the pot to have a log and a saved hand', () => {
    expect(takedown({})).toBe(false);
    expect(takedown({ log: newLog(g3(), three, 'bets', 'CY'), missed: true })).toBe(false);
  });
});

describe('run count switch', () => {
  // all-in on the flop: from = 3, board has flop + turn + river entered for the single run
  const board = ['As', 'Kd', '2c', '7h', '9s'] as const;
  const b = [...board] as (string | null)[] as never[];
  it('1 to 2 runs: run 1 holds turn and river, run 2 is empty, the board keeps the flop', () => {
    const r = switchRuns(b, [], 3, 1, 2);
    expect(r.board).toEqual(['As', 'Kd', '2c', null, null]);
    expect(r.runSlots).toEqual([['7h', '9s'], [null, null]]);
  });
  it('run 1 cards are not on the board, so they do not block run 1 slots', () => {
    const r = switchRuns(b, [], 3, 1, 3);
    const onBoard = r.board.filter(Boolean);
    expect(onBoard).not.toContain('7h');
    expect(onBoard).not.toContain('9s');
    expect(r.runSlots).toHaveLength(3);
  });
  it('back to 1 run restores the same single board', () => {
    const two = switchRuns(b, [], 3, 1, 2);
    const one = switchRuns(two.board, two.runSlots, 3, 2, 1);
    expect(one.board).toEqual([...board]);
    expect(one.runSlots).toEqual([]);
  });
  it('2 to 3 to 2 keeps runs 1 and 2', () => {
    const two = { board: ['As', 'Kd', '2c', null, null], runSlots: [['7h', '9s'], ['Qd', 'Jc']] } as never as { board: (string | null)[]; runSlots: (string | null)[][] };
    const three = switchRuns(two.board as never, two.runSlots as never, 3, 2, 3);
    expect(three.runSlots).toEqual([['7h', '9s'], ['Qd', 'Jc'], [null, null]]);
    const back = switchRuns(three.board, three.runSlots, 3, 3, 2);
    expect(back.runSlots).toEqual([['7h', '9s'], ['Qd', 'Jc']]);
  });
  it('cards only in runs 2 and 3 are dropped when going back to 1 run', () => {
    const r = switchRuns(['As', 'Kd', '2c', null, null], [['7h', null], ['Qd', 'Jc'], [null, null]], 3, 3, 1);
    expect(r.board).toEqual(['As', 'Kd', '2c', '7h', null]);
  });
});

describe('the preview of skipped boxes', () => {
  it('fillBefore works out the defaults on a copy, so a preview logs nothing', () => {
    const six = ['a', 'b', 'c', 'd', 'e', 'f'];
    const g = { sb: 1, bb: 2, bbAnte: 0, playerIds: six, seats: Object.fromEntries(six.map((p, i) => [p, i + 1])) } as unknown as Game;
    const log = newBoxLog(g, six, 'a');
    const before = JSON.stringify(log);
    const after = fillBefore(g, log, 'preflop', 'a', 0);
    expect(after).not.toBe(log);
    expect(JSON.stringify(log)).toBe(before);
    expect(replayStreet(g, after, 'preflop').next).toEqual({ p: 'a', r: 0 });
  });
});
