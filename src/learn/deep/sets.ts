import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'sets', part: 'Your hand and the board', since: '1.32.0', title: 'Three of a kind from a pair',
  idea: 'When your pair hits the board and gives you a set, start betting on the flop, because a big pot takes several bets to build. Slow down when the board is very safe or when it has become very dangerous.',
  points: [
    'With 13 chips in the pot and 194 behind, even three bets the size of the pot only put 169 of your chips in, so a street without a bet costs you a lot.',
    'Bet right away when many players see the flop, or when the board is wet, which means that many draws are possible.',
    'On a very dry board against one player, you can check once, because they often have little to call you with.',
    'When the board shows four cards of one suit, or four cards close to a straight, one card in another hand can beat your set.',
  ],
  example: { hole: ['7s', '7d'], board: ['Qh', '9h', '7c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] }, text: 'Bet 18, which is three quarters of the pot. If one player calls, you can bet 45 on the turn and then your last 131 chips on the river, as long as the board stays safe.' },
  spots: [
    { kind: 'hand', ask: 'You have three 4s and the blinds check to you. What do you do?', pos: 'CO', hole: ['4s', '4c'], board: ['Td', '8d', '4h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']], options: [
      { do: 'checks', g: 'blue', why: 'Three players could see a free card that completes a straight or a flush, and you also miss the chips that a 10 or a draw would have paid.' },
      { do: 'bets 18', g: 'green', why: 'A 10, an 8 and the draws can all call this, and the pot is now big enough for large bets on the turn and the river.' },
      { do: 'bets 6', g: 'blue', why: 'A bet this small lets the draws stay in at a very good price, and the pot hardly grows.' },
    ] },
    { kind: 'choice', ask: 'One player checks to you on a very dry flop. What is a good plan?', hole: ['Ks', 'Kd'], board: ['Kh', '7c', '2d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Check, then bet the turn', right: true, why: 'Only one king is left, so the BB seldom has much yet. One free card lets them make a pair or try a bluff, and it can hardly hurt you.' },
      { label: 'Bet 39, three times the pot', why: 'They probably have nothing on this flop, so a bet this big mostly makes them fold.' },
      { label: 'Check now and on every later street', why: 'You would often win only the 13 chips in the middle, although a pair made on the turn or river might have paid you.' },
    ] },
    { kind: 'choice', ask: 'About how many of your 194 chips can still go in?', steps: ['The pot is 13 on the flop and nobody bets.', 'You bet the whole pot on the turn and get called.', 'You do the same on the river.'], sum: [['Turn bet', 13], ['River bet', 39]], options: [
      { label: '26', why: 'That counts two bets of 13, but the pot has grown to 39 by the river, so the second bet is bigger.' },
      { label: '169', why: 'You would get this far with a pot bet on the flop as well, and here the flop went by without one.' },
      { label: '52', right: true, why: 'You bet 13 and then 39. Even with two very big bets, most of your stack stays behind when the flop is checked.' },
    ] },
    { kind: 'choice', ask: 'The river is a fourth heart and the BB bets the size of the pot. What do you do?', hole: ['Ts', 'Td'], board: ['Tc', '6h', '2h', 'Kh', '4h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO checks'], ['BB bets 31']] }, steps: ['The BB is a careful player who seldom bets big.'], options: [
      { label: 'Call 31', why: 'Your set was very strong on the flop, but now any single heart beats it, and a careful player who bets this much tends to have one.' },
      { label: 'Fold', right: true, why: 'Any one heart makes a flush and the board never paired, so believe the big bet from this player.' },
      { label: 'Raise to 100', why: 'Hands without a heart would fold and flushes would call, so the raise only gets paid by hands that beat you.' },
    ] },
  ],
  tryIt: 'The next time you flop a set, count how many bets it takes to get your stack in, and then look at what the board can do to you.',
};

export const MORE: More[] = [
  { head: 'Room for the whole stack', sum: [['Flop bet', 18], ['Turn bet', 45], ['River all-in', 131]],
    text: 'Four of you see the flop, so the pot is 24 and you have 194 chips left.',
    points: ['Bet three quarters of the pot twice, and the last 131 is less than the pot of 150 on the river.', 'One caller on each street is enough for this, so you do not need the whole table to stay.'],
    key: 'Bet the flop, so that your last bet on the river is no bigger than the pot.' },
  { head: 'The dry board check', hole: ['Ac', 'Ad'], board: ['Ah', '8c', '3d'],
    text: 'You hold two aces and see the third, so only one ace is left for anybody else.',
    points: ['They will seldom have much to call with, so one check gives them time to catch something.', 'With 8-8 on this flop you would bet, because three aces are left and an ace will often call you.'],
    key: 'Slow down on a dry board only against one player.' },
  { head: 'Four hearts on the board', hole: ['9s', '9d'], board: ['9h', '6h', '2h', 'Kh'],
    text: 'Now one heart in another hand makes a flush, and your three 9s are behind it.',
    points: ['Against a flush, 10 of the 46 unseen cards give you a full house or four 9s, about 1 time in 5.', 'So a bet of a third of the pot is worth a call, while a bet the size of the pot costs too much.'],
    key: 'With four to a flush or straight, keep the pot small.' },
];
