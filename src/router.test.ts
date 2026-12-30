import { afterEach, describe, expect, it, vi } from 'vitest';
import { backWay, goTab, inSchoolPage, learnFrom, leftSchool, parentOf, schoolIsTab, tabPos } from './router';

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
  it('opens the lesson that was left with the tab bar again, once', () => {
    box({ 'felt-role': 'host' });
    const location = { hash: '#/learn/price', replace: (h: string) => { location.hash = h; } };
    vi.stubGlobal('window', { location, scrollY: 0 });
    goTab('players');
    expect(location.hash).toBe('#/players'); expect(leftSchool()).toBe(true);
    goTab('learn');
    expect(location.hash).toBe('#/learn/price'); expect(leftSchool()).toBe(false);
    // the School tab in a lesson opens the list
    goTab('learn');
    expect(location.hash).toBe('#/learn');
    goTab('players'); goTab('learn');
    expect(location.hash).toBe('#/learn');
  });
  it('knows a page inside School', () => { for (const h of ['#/learn/price', 'learn/quiz/rules']) expect(inSchoolPage(h)).toBe(true); for (const h of ['#/learn', '', 'game/a']) expect(inSchoolPage(h)).toBe(false); }); 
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
