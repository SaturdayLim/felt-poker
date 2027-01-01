import { describe, expect, it } from 'vitest';
import type { Game } from '../types';
import { playerStatus, timePlayed } from './calc';
import { clockValue, firstFinish, finishLabel, leftLabel, nextAt, onBreak, toggleBreak } from './night';
import { buildPub } from '../live/snapshot';

const MIN = 60000;
const t = (h: number, m = 0, day = 2) => new Date(2027, 0, day, h, m).getTime();
const game = (): Game => ({
  id: 'g', name: 'Friday', type: 'cash', status: 'live', createdAt: 0, startedAt: t(20), currency: 'S$', unitValue: 0.1, sb: 1, bb: 2, defaultBuyIn: 200,
  playerIds: ['a', 'b', 'c', 'd'], seats: { a: 1, b: 2, c: 3, d: 4 }, buyIns: ['a', 'b', 'c', 'd'].map((p) => ({ id: p, playerId: p, amount: 200, at: t(20) })), cashOuts: [], hands: [], expenses: [], transfers: [],
  // c is away on their own, d has left
  statusEvents: [...['a', 'b', 'c', 'd'].map((playerId) => ({ playerId, status: 'playing' as const, at: t(20) })), { playerId: 'c', status: 'away', at: t(21) }, { playerId: 'd', status: 'out', at: t(21) }],
});

describe('finish time', () => {
  it('reads a time as the next one on the clock, so 1 AM typed in the evening is tomorrow', () => {
    expect(nextAt('01:00', t(21))).toBe(t(1, 0, 3));
    expect(nextAt('23:30', t(21))).toBe(t(23, 30));
    expect(nextAt('01:00', t(0, 30))).toBe(t(1));
    expect(nextAt('', t(21))).toBeNull();
    expect(nextAt('25:00', t(21))).toBeNull();
    expect(clockValue(t(1))).toBe('01:00');
  });
  it('starts from a full hour at least two hours away', () => {
    expect(firstFinish(t(21, 10))).toBe(t(0, 0, 3));
    expect(firstFinish(t(21))).toBe(t(23));
  });
  it('counts down, then over', () => {
    expect(leftLabel(t(23), t(21, 15))).toBe('1h 45m left');
    expect(leftLabel(t(23), t(23) - 20000)).toBe('1m left');
    expect(leftLabel(t(23), t(23) + 20 * MIN)).toBe('20m over');
    expect(finishLabel(t(23), t(22))).toMatch(/^11:00.*, 1h 0m left$/i);
  });
});

describe('break', () => {
  it('pauses the clocks of everyone playing, and brings back only those players', () => {
    const g = game();
    toggleBreak(g, t(22));
    expect(onBreak(g)).toEqual(['a', 'b']);
    expect(['a', 'b', 'c', 'd'].map((p) => playerStatus(g, p))).toEqual(['away', 'away', 'away', 'out']);
    toggleBreak(g, t(22, 15));
    expect(onBreak(g)).toEqual([]);
    expect(['a', 'b', 'c', 'd'].map((p) => playerStatus(g, p))).toEqual(['playing', 'playing', 'away', 'out']);
    // 2 hours before the break and 45 minutes after it
    expect(timePlayed(g, 'a', t(23))).toBe(165 * MIN);
  });
  it('is over once every paused player is back by hand, and a later away is not a break', () => {
    const g = game();
    toggleBreak(g, t(22));
    g.statusEvents.push({ playerId: 'a', status: 'playing', at: t(22, 5) });
    expect(onBreak(g)).toEqual(['b']);
    g.statusEvents.push({ playerId: 'b', status: 'playing', at: t(22, 6) }, { playerId: 'a', status: 'away', at: t(22, 30) });
    expect(onBreak(g)).toEqual([]);
    // the next press is a new break, for b alone
    toggleBreak(g, t(22, 40));
    expect(onBreak(g)).toEqual(['b']);
  });
  it('does nothing when nobody plays, and there is no break in a closed game', () => {
    const g = game();
    g.statusEvents.push({ playerId: 'a', status: 'away', at: t(21) }, { playerId: 'b', status: 'away', at: t(21) });
    const n = g.statusEvents.length;
    toggleBreak(g, t(22));
    expect(g.statusEvents.length).toBe(n);
    expect(g.breakAt).toBeUndefined();
    const closed = game();
    toggleBreak(closed, t(22));
    expect(onBreak({ ...closed, status: 'closed' })).toEqual([]);
  });
  it('reaches the phones of the players, and only while it is set', () => {
    const g = game(), people = g.playerIds.map((id) => ({ id, name: id, createdAt: 0 }));
    expect(buildPub(g, people).game).not.toHaveProperty('endBy');
    expect(buildPub(g, people).game).not.toHaveProperty('breakAt');
    g.endBy = t(1, 0, 3);
    toggleBreak(g, t(22));
    expect(buildPub(g, people).game).toMatchObject({ endBy: t(1, 0, 3), breakAt: t(22) });
    toggleBreak(g, t(22, 10));
    expect(buildPub(g, people).game).not.toHaveProperty('breakAt');
  });
});
