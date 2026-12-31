import { describe, expect, it } from 'vitest';
import type { Card } from '../types';
import { critiqueOf, type HandSpot } from '../learn/spots';

const fold = (pos: string) => { const pre = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB']; return pre.slice(0, pre.indexOf(pos)).map((p) => `${p} folds`); };
const spot = (pos: string, hole: string, acts: string[][], board = '', stacks?: Record<string, number>): HandSpot =>
  ({ kind: 'hand', ask: '', pos, hole: hole.split(' ') as [Card, Card], board: board ? board.split(' ') as Card[] : [], acts, options: [], ...(stacks ? { stacks } : {}) });
const g = (s: HandSpot, ...does: string[]) => does.map((d) => critiqueOf(s, d).g);

describe('short and deep stacks', () => {
  const open = (pos: string, hole: string, chips: number) => spot(pos, hole, [fold(pos)], '', { [pos]: chips });
  it('goes all-in or folds with 20 chips when nobody has entered', () => {
    expect(g(open('BTN', 'Ad 7c', 20), 'is all-in for 20', 'raises to 6', 'folds')).toEqual(['green', 'blue', 'blue']);
    expect(g(open('BTN', 'Ks 9s', 20), 'is all-in for 20')).toEqual(['green']);
    expect(g(open('UTG', '5s 5h', 20), 'is all-in for 20')).toEqual(['green']);
    expect(g(open('UTG', 'Qh Jc', 20), 'is all-in for 20', 'folds')).toEqual(['red', 'green']);
    // aces may raise small: a call is welcome
    expect(g(open('CO', 'As Ah', 20), 'is all-in for 20', 'raises to 6')).toEqual(['green', 'green']);
  });
  it('goes all-in with more hands at 5 BB, and accepts a raise or an all-in at 15 BB', () => {
    expect(g(open('UTG', 'Ad 7c', 10), 'is all-in for 10', 'folds')).toEqual(['green', 'blue']);
    expect(g(open('UTG', 'Kd 7c', 10), 'is all-in for 10', 'folds')).toEqual(['red', 'green']);
    expect(g(open('BTN', '4d 4c', 30), 'is all-in for 30', 'raises to 6', 'folds')).toEqual(['green', 'green', 'blue']);
    expect(g(open('UTG', 'Ad 9c', 30), 'is all-in for 30', 'folds')).toEqual(['red', 'green']);
  });
  it('leaves an open with 200 chips as it was', () => {
    expect(g(open('BTN', 'Ad 7c', 200), 'raises to 6', 'is all-in for 200')).toEqual(['green', 'blue']);
  });
  it('calls for a set only with enough chips behind', () => {
    const face = (chips: number) => spot('BTN', '2h 2c', [['UTG folds', 'HJ folds', 'CO raises to 6']], '', { CO: chips, BTN: 200, SB: 200, BB: 200 });
    expect(g(face(200), 'calls', 'folds')).toEqual(['green', 'blue']);
    expect(g(face(84), 'calls', 'folds')).toEqual(['green', 'green']);
    expect(g(face(40), 'calls', 'folds')).toEqual(['red', 'green']);
  });
  it('lets a small pair go all-in over a raise with few chips', () => {
    const s = (hole: string, n: number) => spot('SB', hole, [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6']], '', { SB: n, BTN: 200, BB: 200 });
    expect(g(s('7s 7d', 20), 'is all-in for 20', 'folds')).toEqual(['green', 'green']);
    expect(g(s('7s 7d', 40), 'is all-in for 40', 'folds')).toEqual(['green', 'green']);
    expect(g(s('2s 2d', 40), 'is all-in for 40', 'folds')).toEqual(['red', 'green']);
  });
  it('goes all-in with about half of all hands from the SB, and accepts only the all-in with a close hand', () => {
    for (const h of ['Qh 6d', 'Jh 8d', 'Th 7d']) expect(g(open('SB', h, 20), 'is all-in for 20', 'folds'), h).toEqual(['green', 'green']);
    expect(g(open('SB', '9h 2d', 20), 'is all-in for 20', 'folds')).toEqual(['red', 'green']);
    for (const [p, h] of [['CO', 'Ks Ts'], ['BTN', 'Ks 9d']]) expect(g(open(p, h, 20), 'is all-in for 20', 'folds', 'raises to 6'), h).toEqual(['green', 'green', 'blue']);
  });
  it('accepts a fold of one pair to a late raise only when the stacks are very deep', () => {
    const turn = (n: number) => spot('CO', 'As Ah', [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO bets 24', 'BB raises to 90']], 'Jd 7s 3c 6d', { CO: n, BB: n });
    expect(g(turn(500), 'folds', 'calls', 'is all-in for 485')).toEqual(['green', 'green', 'blue']);
    expect(g(turn(200), 'folds', 'calls')).toEqual(['blue', 'green']);
  });
  it('accepts an all-in with a strong hand and few chips behind', () => {
    const s = spot('BB', '5d 4d', [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 8']], 'Kh 5c 4s', { BB: 40, BTN: 40 });
    expect(g(s, 'is all-in for 34', 'folds')).toEqual(['green', 'blue']);
  });
});

describe('four cards of one suit or to a straight on the board', () => {
  const pre = ['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'];
  const river = (hole: string, board: string, bet: number) => spot('CO', hole, [pre, ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO checks'], [`BB bets ${bet}`]], board);
  it('may fold a set, a low flush, two pair or a low straight to a big bet, and does not raise', () => {
    for (const [h, b] of [['Ts Td', 'Tc 6h 2h Kh 4h'], ['5h 4c', 'Tc 6h 2h Kh Qh'], ['Qs Jd', 'Qc Jh 9d Ts 3c'], ['8s 7d', 'Qc Jh 9d Ts 3c']])
      expect(g(river(h, b, 31), 'folds', 'calls', 'raises to 100'), h).toEqual(['green', 'green', 'red']);
  });
  it('folds one pair to a big bet', () => { expect(g(river('Ks Qd', 'Tc 6h 2h Kh 4h', 31), 'folds', 'calls')).toEqual(['green', 'red']); });
  it('may call with one pair when only one rank makes the straight', () => {
    const s = (bet: number) => spot('CO', 'As Ah', [pre, ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO checks'], [`BB bets ${bet}`]], '9c 8h 6d 5s 2c');
    expect(g(s(20), 'calls', 'folds')).toEqual(['green', 'green']);
  });
  it('checks one pair on such a board', () => {
    const last = (hole: string) => spot('CO', hole, [pre, ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks']], 'Tc 6h 2h Kh 4h');
    expect(g(last('7s 7d'), 'checks', 'bets 10')).toEqual(['green', 'blue']);
    expect(g(last('Ks Qd'), 'checks', 'bets 10', 'bets 60')).toEqual(['green', 'green', 'blue']);
  });
  it('calls a small bet and does not raise it', () => { expect(g(river('Ts Td', 'Tc 6h 2h Kh 4h', 8), 'calls', 'folds', 'raises to 40')).toEqual(['green', 'blue', 'blue']); });
  it('still raises with the best flush, the best straight and a full house', () => {
    for (const [h, b] of [['Ah Tc', 'Qc 6h 2h Kh 4h'], ['Ks Ad', 'Qc Jh 9d Ts 3c'], ['Ts Td', 'Tc 6h 2h 6d 4h']])
      expect(g(river(h, b, 31), 'raises to 100', 'folds'), h).toEqual(['green', 'blue']);
  });
  it('checks or bets small when it is checked to', () => {
    const s = spot('CO', 'Ts Td', [pre, ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks']], 'Th 6h 2h Kh');
    expect(g(s, 'checks', 'bets 10', 'bets 60')).toEqual(['green', 'green', 'blue']);
  });
});
