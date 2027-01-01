import { describe, expect, it } from 'vitest';
import type { Game } from '../types';
import { backupDue, gamesSince } from './backupDue';
import { lastTable } from './lastTable';

const closed = (endedAt: number): Game => ({ status: 'closed', startedAt: endedAt - 5, endedAt }) as Game;
const live = { status: 'live', startedAt: 99 } as Game;

describe('backup reminder', () => {
  it('comes after the first closed game with no backup on record, then after three', () => {
    expect(backupDue([], 0, 0)).toBe(false);
    expect(backupDue([closed(10)], 0, 0)).toBe(true);
    expect(backupDue([closed(10), closed(20), closed(30)], 15, 0)).toBe(false);
    expect(backupDue([closed(10), closed(20), closed(30), closed(40)], 15, 0)).toBe(true);
    expect(gamesSince([closed(10), closed(20), live], 15)).toBe(1);
  });
  it('waits during a live game, and after Later until another game closes', () => {
    expect(backupDue([closed(10), live], 0, 0)).toBe(false);
    expect(backupDue([closed(10)], 0, 12)).toBe(false);
    expect(backupDue([closed(10), closed(20)], 0, 12)).toBe(true);
  });
});

describe('same players as the last game', () => {
  const p = (id: string, archived = false) => ({ id, archived });
  const game = (startedAt: number, playerIds: string[]) => ({ startedAt, playerIds, seats: Object.fromEntries(playerIds.map((x, i) => [x, playerIds.length - i])) }) as unknown as Game;
  it('takes the latest game, in seat order, without hidden or deleted players', () => {
    const games = [game(1, ['a', 'b']), game(5, ['a', 'b', 'c', 'gone']), game(3, ['b', 'c'])];
    expect(lastTable(games, [p('a'), p('b'), p('c', true)])?.ids).toEqual(['b', 'a']);
    expect(lastTable(games, [p('a'), p('b', true), p('c', true)])).toBeNull();
    expect(lastTable([], [p('a')])).toBeNull();
  });
});
