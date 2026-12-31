import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'rangeadv', part: 'Balance', since: '1.31.0', title: 'Who has more strong hands',
  idea: 'Before you pick a bet size, ask who can have more sets, two pairs and straights on this flop. When it is you by a lot you can bet bigger, and when it is them, check more often and stay away from very big bets.',
  points: [
    'Your range is all the hands you could have here, and you have a range advantage when yours is stronger on average than theirs.',
    'The size of your bet depends more on the very best hands, because a player who seldom has one can hardly raise you when you bet big.',
    'A pair can make a set with a board card in 3 ways, and two different board cards can give you two pair in 9 ways.',
    'A small bet is still fine with most of your hands on such a flop, so save the big bet for your best ones and for a few that missed.',
    'The counts here fit a BB who raises back with A-A, K-K and A-K before the flop, so count again when yours only calls with them.',
  ],
  example: { hole: ['9s', '9h'], board: ['Ah', 'Kd', '9c'], hand: { pos: 'HJ', acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet 10 into the 13, which is about three quarters of the pot. You have a set, an ace in their hand will often call, and they have very few hands that can beat you.' },
  spots: [
    { kind: 'choice', ask: 'The flop is Q-8-3 in three suits. In how many ways can you have a set?', board: ['Qh', '8d', '3c'], options: [
      { label: '3', why: 'That is the count for one pair, such as Q-Q, but 8-8 and 3-3 make a set here as well.' },
      { label: '9', right: true, why: 'Q-Q, 8-8 and 3-3 can each be held in 3 ways, because one card of that number is on the board and 3 are left.' },
      { label: '18', why: 'A pair can be held in 6 ways before the flop, but the card on the board takes away half of them.' },
    ] },
    { kind: 'choice', ask: 'You raised from the HJ and the BB called. On which flop can you bet biggest?', steps: ['This BB raises back with A-A, K-K and A-K before the flop.'], options: [
      { label: 'A-K-3', right: true, why: 'You can have A-A, K-K and A-K, and this BB would have raised with those, so the very best hands are nearly all yours.' },
      { label: '8-7-6', why: 'The BB calls with many more hands such as 10-9 and 5-4 of one suit, so more of the straights and two pairs are on their side.' },
      { label: '6-5-3', why: 'This flop is low and close together, which gives the BB more straights and two pairs than you have.' },
    ] },
    { kind: 'choice', ask: 'This BB never raises back, even with A-A, and they check to you. What do you do?', hole: ['As', 'Qs'], board: ['Ah', 'Kd', '9c'], hand: { pos: 'HJ', acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Bet 26, twice the pot', why: 'The hands that call a bet this big are mostly two pair and sets, and this player can have all of them.' },
      { label: 'Bet 13, because an ace flop is always yours', why: 'It is yours when they have raised their best hands away, but this player keeps A-A, K-K and A-K in their calls.' },
      { label: 'Bet 4 into the 13', right: true, why: 'They now have about as many strong hands as you, so bet small and let weaker aces and kings call you.' },
    ] },
    { kind: 'choice', ask: 'This BB calls before the flop with any 8-7. In how many ways can they have a straight with it?', board: ['9h', '6d', '5c'], options: [
      { label: '4', why: 'That counts only 8-7 of one suit, which is all that you would raise, but this player calls with the two suits mixed as well.' },
      { label: '9', why: 'This is the count for two pair, where the board takes one card of each number, and here it takes no 8 and no 7.' },
      { label: '16', right: true, why: 'All four 8s and all four 7s are left, and each 8 can go with each 7, so straights add up fast for the caller.' },
    ] },
  ],
  tryIt: 'The next time you raise and one player calls, say who can have more sets and two pairs on the flop before you pick a size.',
};

export const MORE: More[] = [
  { head: 'Count A-K-9', steps: ['You: 9 sets and 11 two pairs, so 20 ways.', 'BB: 3 sets and 4 two pairs, so 7 ways.'],
    text: 'You raised from the HJ, and in three suits your strong hands are A-A, K-K, 9-9, A-K and suited A-9.',
    points: ['The BB would have raised A-A, K-K and A-K, so they have only 9-9, and A-9 or K-9 of one suit.', 'You have almost three times as many strong hands, so a big bet puts them in a hard spot.'],
    key: 'When the very best hands are mostly yours, you can bet big.' },
  { head: 'Count 6-5-4', steps: ['You: 9 sets, 2 two pairs and 4 straights, so 15 ways.', 'BB: 9 sets, 6 two pairs and 16 straights, so 31.'],
    text: 'In three suits, you raise 8-7 and 6-5 only suited. This BB also calls 8-7 offsuit, and suited 6-4 and 5-4.',
    points: ['Both sides have the same small pairs, so the gap comes from the straights and two pairs that the BB calls with.', 'You still have A-A and K-K, but they are only one pair against twice as many strong hands.'],
    key: 'When they have more of the best hands, check more and skip the very big bets.' },
  { head: 'Other players, other counts', board: ['Ah', 'Kd', '9c'],
    text: 'A count is only as good as your idea of what the other player would do before the flop.',
    points: ['If the BB only calls with A-A, K-K and A-K, they have 22 ways here and you have 20.', 'On a later street a new card can finish a straight or pair the board, so count again.'],
    key: 'Count for the player in front of you, on the board in front of you.' },
];
