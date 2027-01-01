/* The picture beside the meaning of a poker word (owner, 30 Dec 2026): a hand of five cards for each word that is about
   cards. A word about a seat shows the seats, and a word about an amount shows chips, because five cards would not explain it. */
import type { Card } from '../types';
import type { Move } from './more';

/** Cards with a label. `down`: face-down cards. */
export interface WordSet { label: string; cards: Card[]; down?: number }
export interface WordPicture { sets?: WordSet[]; seats?: string[]; sum?: [string, number][]; acts?: Move[]; /** Out of a board of five: the cards the word means. */ street?: [number, number] }

const c = (s: string) => s.split(' ') as Card[];
/** Your two cards and the flop: five cards together. */
const hand = (hole: string, board: string, label = 'You'): WordPicture => ({ sets: [{ label, cards: c(hole) }, { label: 'Board', cards: c(board) }] });
const five = (s: string): WordPicture => ({ sets: [{ label: '', cards: c(s) }] });
const chips = (...sum: [string, number][]): WordPicture => ({ sum });
const moves = (...acts: Move[]): WordPicture => ({ acts });
const two = (a: string, ca: string, b: string, cb: string, board?: string): WordPicture => ({ sets: [{ label: a, cards: c(ca) }, { label: b, cards: c(cb) }, ...(board ? [{ label: 'Board', cards: c(board) }] : [])] });

export const WORD_BOARD = c('Kc 7d 2s 9h 4c');
export const WORD_PICS: Record<string, WordPicture> = {
  Pot: chips(['In the pot', 20]), Board: { street: [0, 5] }, Flop: { street: [0, 3] }, Turn: { street: [3, 4] }, River: { street: [4, 5] }, Street: { street: [0, 5] },
  Showdown: two('You', 'Ah Kd', 'Ben', 'Kh Ts', 'Kc 7d 2s 9h 4c'),
  Muck: { sets: [{ label: 'Given back', cards: [], down: 2 }, { label: 'Board', cards: c('Kc 7d 2s') }] },
  'Burn card': { sets: [{ label: 'Burned', cards: [], down: 1 }, { label: 'Flop', cards: c('Kc 7d 2s') }] },
  'Side pot': chips(['Main pot', 60], ['Side pot', 40]),
  Blinds: { seats: ['SB', 'BB'] }, SB: { seats: ['SB'] }, BB: { seats: ['BB'] }, BTN: { seats: ['BTN'] }, UTG: { seats: ['UTG'] }, HJ: { seats: ['HJ'] }, CO: { seats: ['CO'] }, 'In position': { seats: ['BTN'] },

  /* a word about a move or its size shows the chips, never a board (owner, 31 Dec 2026) */
  Check: moves(['Ann', 'checks', 0], ['You', 'check', 0]), Bet: moves(['Ann', 'checks', 0], ['You', 'bet 10', 10]), Call: moves(['Ann', 'bets 10', 10], ['You', 'call 10', 10]),
  Raise: moves(['Ann', 'bets 10', 10], ['You', 'raise to 30', 30, 20]), Fold: moves(['Ann', 'bets 10', 10], ['You', 'fold']), 'All-in': moves(['Ann', 'bets 10', 10], ['You', 'put in all you have', 60]),
  'Short all-in': moves(['Ann', 'bets 10', 10], ['Ben', 'all-in for 15', 15, 5]), 'Slow roll': two('Ben shows', 'Kh Ts', 'You wait', 'Ah Kd', 'Kc 7d 2s 9h 4c'),
  Limp: chips(['The BB', 2], ['The limp', 2]), Steal: chips(['The blinds', 3], ['The raise', 6]), Straddle: chips(['SB', 1], ['BB', 2], ['Straddle', 4]),
  '3-bet': chips(['The raise', 6], ['The 3-bet', 18]), Squeeze: chips(['The raise', 6], ['The call', 6], ['The squeeze', 28]), Isolate: chips(['The limp', 2], ['Your raise', 10]),
  'C-bet': moves(['You', 'raise before the flop', 6], ['BB', 'calls', 6], ['You', 'bet the flop', 5]), Barrel: chips(['Flop bet', 8], ['Turn bet', 20], ['River bet', 45]), Stab: moves(['Ann', 'checks', 0], ['Ben', 'checks', 0], ['You', 'bet 5', 5]),
  Float: hand('Qs Js', '9s 6d 2c', 'A hand to float'), 'Check-raise': moves(['You', 'check', 0], ['Ann', 'bets 10', 10], ['You', 'raise to 30', 30, 20]), 'Value bet': hand('Ad Ks', 'Kh 7c 3d', 'A hand to value bet'),
  'Thin value': hand('Ks Td', 'Kh 8c 4d', 'A hand for thin value'), Overbet: chips(['In the pot', 20], ['The bet', 30]),
  Polarised: two('Very strong', 'As Ah', 'A bluff', '6s 5s', 'Ad 9c 3h'), Bluff: hand('6h 5h', 'Kc Qd 9s', 'A hand to bluff'), 'Semi-bluff': hand('Ah 7h', 'Kh 4h 2s', 'A hand to semi-bluff'),
  'Pot control': hand('9h 9c', 'Kd 7s 2h', 'A medium hand'), 'String raise': chips(['First, the call', 6], ['Then, more chips', 12]),

  'Pocket pair': hand('8s 8d', 'Kc 6h 2s'), Set: hand('8s 8d', '8h Kc 4s'), Trips: hand('8s Ad', '8h 8d Kc'), Straight: five('5s 6d 7c 8h 9s'), Flush: five('Ad Jd 8d 5d 3d'), 'Full house': five('Ts Th Td 6c 6s'),
  Kicker: hand('Ah Kd', 'As 9c 4d'), Dominated: two('Weaker', 'Ac 7d', 'Better', 'As Qh', 'Ah 9c 4d'), 'Top pair': hand('Kh Td', 'Kc 8d 3s'), Overpair: hand('Qs Qh', '9c 6d 2s'),
  Draw: hand('Ah 7h', 'Kh 4h 2s'), 'Suited, offsuit': two('Suited', 'Ah 7h', 'Offsuit', 'As 7c'), Gutshot: hand('7s 6d', 'Th 8c 2s'), Overcard: hand('9s 9d', 'Kc 6h 2d'), 'The nuts': hand('As 4s', 'Ks 9s 2s'),
  Outs: hand('9h 8h', 'Ah 5h 2c'), 'Dirty outs': hand('9h 8c', '7s 6s Kd'), Blocker: hand('As Kd', 'Qs 9s 4d'),
  Range: { sets: [{ label: 'This', cards: c('As Ad') }, { label: 'Or this', cards: c('Kh Ks') }, { label: 'Or this', cards: c('Ac Qc') }] },

  'Dry, wet': two('Dry', 'Kc 7d 2s', 'Wet', 'Jh Th 8c'), Price: chips(['In the pot', 30], ['Your call', 10]), 'Calling station': hand('5s 4d', 'Kc 9d 5h', 'They still call'),
  'Effective stack': chips(['Your stack', 200], ['Their stack', 60]), SPR: chips(['Smaller stack', 60], ['In the pot', 20]), EV: chips(['You can win', 30], ['You can lose', 10]), MDF: chips(['In the pot', 20], ['Their bet', 10]),
  VPIP: chips(['Hands dealt', 100], ['Hands played', 24]), PFR: chips(['Hands dealt', 100], ['Hands raised', 18]),
  Ante: chips(['Blinds', 3], ['Ante', 2]), Bubble: chips(['1st prize', 50], ['2nd prize', 30], ['3rd prize', 20], ['4th place', 0]),
  'Heads-up': { sets: [{ label: 'You', cards: c('As Kd') }, { label: 'Ben', cards: [], down: 2 }, { label: 'Board', cards: c('Kc 8d 3s') }] },
  'Bad beat': two('You', 'As Ad', 'Ben', '8s 8d', 'Kc 5h 2d 9s 8h'), Cooler: two('You', 'Ks Kd', 'Ben', 'As Ad', 'Kc 9h 4d Ac 2s'),
  Tilt: hand('Jc 4d', 'Kh 9s 5c', 'A call on tilt'), Leak: hand('Kc 7d', 'Ks Qh 9h', 'A call you repeat'),
  '4-bet': chips(['The raise', 6], ['The 3-bet', 18], ['The 4-bet', 42]), 'Delayed bet': chips(['Flop bet', 0], ['Turn bet', 8]), 'Probe bet': { seats: ['BB'] }, Lead: { seats: ['BB'] }, 'Block bet': chips(['In the pot', 40], ['The bet', 10]),
  'Open-ended': hand('9s 8d', '7h 6c 2s'), Equity: chips(['In the pot', 100], ['Your share at 35%', 35]), 'Range advantage': two('The raiser', 'As Ad', 'The caller', '7s 6s', 'Ah Kd 4c'),
  'Reverse implied odds': two('You', '6h 5h', 'Ben', 'Ah Jh', 'Kh 9h 2h'), 'Run it twice': two('First board', 'Kc 7d 2s 9h 4c', 'Second board', 'Qd 8s 3h Js 5c'), Solver: chips(['In the pot', 20], ['Bet here 6 times in 10', 10]),
};
