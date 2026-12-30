/* The picture at the top of a lesson's first card (owner, 30 Dec 2026): a table, cards or chips on the felt, never a plain
   icon. A lesson with an example or a picture in its explanation uses that one; the others have theirs here. Pure data. */
import type { Card } from '../types';
import type { Lesson } from './lessons';
import { MORE } from './more';
import type { Scene } from './spots';

export interface Picture {
  hand?: Scene; hole?: Card[]; board?: Card[];
  /** Hands side by side, each with its label. No cards means face down. */
  sets?: [string, Card[]][];
  sum?: [string, number][];
}
/** One moment of an ending. `show` turns the cards of that seat face up, and `win` sends the pot to you. */
export interface Beat { hand: Scene; board: Card[]; show?: { pos: string; cards: Card[] }; win?: true; say: string }
export interface Ending { tab: string; beats: Beat[] }
/** A picture with two tabs, for a lesson about two ways to win. The other players have names, because the first lesson comes before the seats. */
export interface TwoWays { hole: Card[]; names: Record<string, string>; ways: [Ending, Ending] }

const at = (...acts: string[][]): Scene => ({ pos: 'BTN', seats: 4, acts });
const NAMES = { SB: 'Ann', BB: 'Ben', UTG: 'Cat' };
const PRE = ['UTG folds', 'BTN raises to 6', 'SB folds', 'BB calls'];
const F1 = ['BB checks', 'BTN bets 5'], F2 = ['BB checks', 'BTN bets 10'], T1 = ['BB checks', 'BTN bets 12', 'BB calls'], CHECKS = ['BB checks', 'BTN checks'];
const B1: Card[] = ['Kc', '7d', '2s', '9h', '4c'], B2: Card[] = ['Ah', '7h', '2c', '4h', '9c'];
const BEN1: Beat['show'] = { pos: 'BB', cards: ['Kh', 'Ts'] }, BEN2: Beat['show'] = { pos: 'BB', cards: ['Ac', 'Td'] };

export const TWO_WAYS: Record<string, TwoWays> = {
  // the hand of the next card (Walk), so the two tell one story
  play: { hole: ['Ah', 'Kd'], names: NAMES, ways: [
    { tab: 'Showdown win', beats: [
      { hand: at(PRE, [...F1, 'BB calls'], T1), board: B1.slice(0, 4), say: 'You and Ben are still in.' },
      { hand: at(PRE, [...F1, 'BB calls'], T1, CHECKS), board: B1, say: 'The last card comes.' },
      { hand: at(PRE, [...F1, 'BB calls'], T1, CHECKS), board: B1, show: BEN1, say: 'You both have a pair of kings.' },
      { hand: at(PRE, [...F1, 'BB calls'], T1, CHECKS), board: B1, show: BEN1, win: true, say: 'Your ace beats the 10. You win 47.' },
    ] },
    { tab: 'Everyone folds', beats: [
      { hand: at(PRE, []), board: B1.slice(0, 3), say: 'Only Ben is still in.' },
      { hand: at(PRE, F1), board: B1.slice(0, 3), say: 'You bet 5.' },
      { hand: at(PRE, [...F1, 'BB folds']), board: B1.slice(0, 3), say: 'Ben gives up.' },
      { hand: at(PRE, [...F1, 'BB folds']), board: B1.slice(0, 3), win: true, say: 'You win 18 and show nothing.' },
    ] },
  ] },
  semibluff: { hole: ['Kh', 'Qh'], names: NAMES, ways: [
    { tab: 'They fold', beats: [
      { hand: at(PRE, []), board: B2.slice(0, 3), say: 'You need one more heart.' },
      { hand: at(PRE, F2), board: B2.slice(0, 3), say: 'You bet 10.' },
      { hand: at(PRE, [...F2, 'BB folds']), board: B2.slice(0, 3), say: 'Ben folds a better hand.' },
      { hand: at(PRE, [...F2, 'BB folds']), board: B2.slice(0, 3), win: true, say: 'You win 23 right away.' },
    ] },
    { tab: 'You hit', beats: [
      { hand: at(PRE, [...F2, 'BB calls']), board: B2.slice(0, 3), say: 'You bet 10 and Ben calls.' },
      { hand: at(PRE, [...F2, 'BB calls'], CHECKS), board: B2.slice(0, 4), say: 'The heart comes.' },
      { hand: at(PRE, [...F2, 'BB calls'], CHECKS, CHECKS), board: B2, show: BEN2, say: 'Ben shows a pair of aces.' },
      { hand: at(PRE, [...F2, 'BB calls'], CHECKS, CHECKS), board: B2, show: BEN2, win: true, say: 'Your flush wins 33.' },
    ] },
  ] },
};

const table = (pos: string, ...acts: string[]): Picture => ({ hand: { pos, acts: [acts] } });
const PICTURES: Record<string, Picture> = {
  hands: { sets: [['Flush', ['Ad', 'Jd', '8d', '5d', '3d']], ['Straight', ['9s', '8c', '7c', '6h', '5s']]] },
  raises: table('BTN', 'UTG folds', 'HJ raises to 6', 'CO raises to 10'),
  showdown: { board: ['Kc', '7d', '2s', '9h', '4c'], sets: [['You', ['Ah', 'Kd']], ['Ben', ['Kh', 'Ts']]] },
  tablerules: { sum: [['Ann', 120], ['You', 200], ['Ben', 60]] },
  house: { hole: ['7s', '2h'] },
  manners: table('CO', 'UTG folds', 'HJ calls'),
  mistakes: { hole: ['Qc', '4d'] },
  starting: { sets: [['Play', ['As', 'Kd']], ['Fold', ['Kc', '7d']]] },
  actions: table('BTN', 'UTG folds', 'HJ raises to 6', 'CO calls'),
  chance: { hole: ['Ah', '7h'], board: ['Kh', '4h', '2s'] },
  often: { hole: ['As', 'Ac'] },
  twofour: { hole: ['9h', '8h'], board: ['Ah', '5h', '2c'] },
  matchups: { sets: [['A pair', ['8s', '8d']], ['Two high cards', ['Ah', 'Kc']]] },
  implied: { hole: ['6s', '5s'], board: ['8d', '7c', 'Kh'] },
  allin: { sets: [['You', ['As', 'Kd']], ['Ben', ['Qs', 'Qh']]] },
  foldmath: { sum: [['In the pot', 20], ['Your bet', 10]] },
  average: { sum: [['In the pot', 30], ['Your call', 10]] },
  combos: { sets: [['A-A', ['As', 'Ah']], ['A-K', ['Ad', 'Ks']]] },
  ranges: { sets: [['This', ['As', 'Ad']], ['Or this', ['Kh', 'Ks']], ['Or this', ['Ac', 'Qc']]] },
  narrow: { board: ['Kc', '8d', '3s'], sets: [['Still fits', ['As', 'Kh']], ['Does not fit', ['7c', '2d']]] },
  stats: { sum: [['Hands played', 24], ['Hands raised', 18]] },
  luck: { board: ['8h', 'Kc', '4s'], sets: [['Ahead before', ['As', 'Ad']], ['Ahead now', ['8s', '8d']]] },
  level: { sets: [['You know', ['Ah', 'Kd']], ['You guess', []]] },
  blockers: { hole: ['As', 'Kd'], board: ['Qs', '9s', '4d'] },
  mind: { sets: [['You see', ['Qh', 'Qd']], ['They see', []]] },
  players: table('BTN', 'UTG calls', 'HJ folds', 'CO raises to 8'),
  tells: table('BTN', 'UTG raises to 6', 'HJ folds', 'CO folds'),
  head: { board: ['7h', '6d', '2c'], sets: [['You', ['As', 'Ad']], ['Ben', ['7s', '6s']]] },
  tilt: { board: ['Ah', '8d', '3s'], sets: [['You', ['Kh', 'Kd']], ['Ben', ['Ac', '9c']]] },
  limits: { sum: [['Buy-in', 200], ['Your limit', 400]] },
  mental: table('CO', 'UTG raises to 6', 'HJ folds', 'CO folds'),
};

/** The picture of a lesson. An example hand shows the start only: the walkthrough plays the rest. */
export function pictureOf(l: Lesson): Picture | undefined {
  if (PICTURES[l.id]) return PICTURES[l.id];
  const more = MORE[l.id], hand = l.example ?? more?.find((m) => m.hand);
  if (hand?.hand) return { hand: { ...hand.hand, acts: [[]] }, hole: hand.hole };
  const c = l.example ?? more?.find((m) => m.hole || m.board);
  if (c) return { hole: c.hole, board: c.board };
  const sum = more?.find((m) => m.sum)?.sum;
  return sum && { sum };
}

const TAGS: Record<string, string> = { rules: 'The rule', basic: 'The play', math: 'The math', advanced: 'The edge', people: 'The read', exercises: 'The habit' };
/** The short tag above the headline. */
export const tagOf = (lesson: string, topic: string) => (lesson === 'play' ? 'The goal' : TAGS[topic]);
