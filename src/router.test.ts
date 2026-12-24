import { afterEach, describe, expect, it, vi } from 'vitest';
import { backWay, goTab, learnFrom, parentOf, schoolIsTab, tabPos } from './router';

describe('back', () => {
  it('goes to the logical parent when this session has no trail (reload, cold load)', () => {
    expect(backWay(0)).toBe('parent');
  });
  it('steps the history back when this session opened the screen', () => {
    expect(backWay(1)).toBe('history');
  });
});

describe('parentOf', () => {
  const closed = (id: string) => id === 'c';
  it('maps each sub page to its parent', () => {
    expect(parentOf('#/game/l', closed)).toBe('');
    expect(parentOf('#/game/c', closed)).toBe('games');
    expect(parentOf('#/game/c/hands', closed)).toBe('games');
    expect(parentOf('#/game/l/hand/3', closed)).toBe('game/l');
    expect(parentOf('#/game/c/hand/3', closed)).toBe('game/c/hands');
    expect(parentOf('#/game/l/count')).toBe('game/l');
    expect(parentOf('#/game/l/close')).toBe('game/l');
    expect(parentOf('#/game/l/report')).toBe('game/l/close');
    expect(parentOf('#/group/g')).toBe('players');
    expect(parentOf('#/new/cash')).toBe('');
    expect(parentOf('#/learn')).toBe('');
    expect(parentOf('#/learn/price')).toBe('learn');
    expect(parentOf('#/learn/practice/open')).toBe('learn');
  });
  it('has none for a main tab', () => {
    expect(parentOf('#/games/stats')).toBeUndefined();
    expect(parentOf('')).toBeUndefined();
  });
});

describe('School', () => {
  const box = (init: Record<string, string>) => {
    const m = new Map(Object.entries(init));
    vi.stubGlobal('sessionStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => m.set(k, v), removeItem: (k: string) => m.delete(k) });
  };
  afterEach(() => vi.unstubAllGlobals());
  it('is a main tab between Players and Settings once a role is chosen', () => {
    box({ 'felt-role': 'host' });
    expect(schoolIsTab()).toBe(true);
    expect(tabPos('learn')).toBe(tabPos('players') + 1);
    expect(tabPos('settings')).toBe(tabPos('learn') + 1);
  });
  it('gives a lesson no place in the slide, so no tab swipe or cut reaches it', () => {
    box({ 'felt-role': 'host' });
    expect(tabPos('learn', 'price')).toBe(-1);
  });
  it('is a page with a way back from Start and from a game', () => {
    box({});
    expect(schoolIsTab()).toBe(false);
    expect(parentOf('#/learn')).toBe('');
    for (const from of ['game/a/hand/new', 'join/room/key']) {
      box({ 'felt-role': 'host', 'felt-learn-from': from });
      expect(schoolIsTab()).toBe(false);
      expect(tabPos('learn')).toBe(-1);
      expect(parentOf('#/learn')).toBe(from);
    }
  });
  it('forgets the game when it is opened from the tab bar', () => {
    box({ 'felt-role': 'host', 'felt-learn-from': 'game/a' });
    vi.stubGlobal('window', { location: { hash: '#/', replace: () => undefined }, scrollY: 0 });
    goTab('learn');
    expect(learnFrom()).toBe('');
    expect(schoolIsTab()).toBe(true);
  });
});
