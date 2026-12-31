import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'pairedboards', part: 'Your hand and the board', since: '1.31.0', title: 'When the board has a pair',
  idea: 'A pair on the board makes the flop harder to hit, so a small bet often wins the pot. When a quiet player raises on a board like this, though, you should mostly believe them.',
  points: [
    'When the board shows two cards of one rank, such as two 7s, only two more are left, so three of a kind is not common.',
    'Most hands miss a flop like K-7-7, so a small bet of about a third of the pot often wins it right away.',
    'The pair on the board belongs to everybody, so when you pair one of your cards, you only have one pair of your own.',
    'A flush usually still wins, but it can lose to a full house now, so slow down when a quiet player raises big.',
    'A low pair on the board, as in 5-5-9, suits the blinds and callers, because they see flops with more low cards.',
  ],
  example: { hole: ['Ah', 'Qd'], board: ['Ks', '7d', '7c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet 4 into the pot of 13, although you only have an ace, because two random cards have no king and no 7 about 80 times in 100. The bet only has to win the pot 24 times in 100 to pay for itself.' },
  spots: [
    { kind: 'choice', ask: 'Your flush was good on the turn, then the river brought a second 8. Which hand passed you?', hole: ['Ah', '5h'], board: ['Kh', '8h', '3c', '2h', '8d'], options: [
      { label: 'A pair of 3s in the hand', right: true, why: 'This player had three 3s, which your flush beat, and the second 8 gave them a full house.' },
      { label: 'An 8 with a 7', why: 'This player now has three 8s, which is a good hand, but a flush still beats it.' },
      { label: 'A king with a queen', why: 'This player has kings and 8s, and two pair stays below a flush.' },
    ] },
    { kind: 'choice', ask: 'You bet, and a quiet BB raises. What do you do?', hole: ['Th', 'Tc'], board: ['Ks', '7d', '7c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4', 'BB raises to 16']] }, steps: ['This player has hardly raised all night.'], options: [
      { label: 'Call 12', why: 'The price looks fair, but a player like this mostly has a 7 or a king here, and then only two cards in the deck can save you.' },
      { label: 'Raise to 48', why: 'Hands that you beat will fold, and a 7 will be very happy, so you only add chips when you are behind.' },
      { label: 'Fold', right: true, why: 'A player who seldom raises is telling you that they have a 7 or a good king, and both of those beat your 10s.' },
    ] },
    { kind: 'choice', ask: 'This time the BB raises very often. What do you do?', hole: ['Jh', 'Jd'], board: ['9s', '6c', '6h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4', 'BB raises to 16']] }, steps: ['This player raises many small bets, often with nothing.'], options: [
      { label: 'Fold', why: 'Against a quiet player this could be right, but this one raises with so many weak hands that your jacks are usually ahead.' },
      { label: 'Call 12', right: true, why: 'Your jacks beat their 9s and their bluffs, and a call lets them go on bluffing while the pot stays at a size you can handle.' },
      { label: 'Raise to 48', why: 'Their bluffs fold to this and a 6 does not, so you win less from the bad hands and lose more to the good ones.' },
    ] },
    { kind: 'choice', ask: 'The flop is 5-5-9. In which of these cases is a 5 most likely?', board: ['5s', '5d', '9h'], options: [
      { label: 'The UTG player was the first to raise', why: 'An early raise is mostly high cards and pairs, so there are few hands with a 5 in it.' },
      { label: 'The BB saw the flop without paying extra', right: true, why: 'This player did not choose their cards, so they can hold any 5 with any other card.' },
      { label: 'A player raised again after a raise', why: 'A second raise before the flop is mostly very high cards and big pairs, which seldom include a 5.' },
    ] },
  ],
  tryIt: 'When you raise before the flop, one player calls and the flop has a pair, try a bet of a third of the pot and see what happens.',
};

export const MORE: More[] = [
  { head: 'Fewer hands hit this flop', bars: [{ label: 'K-8-7', v: 0.34 }, { label: 'K-7-7', v: 0.2 }],
    text: 'The bars show how often two random cards have a card that matches one on the flop.',
    points: ['Nine cards in the deck match K-8-7, but only five match K-7-7, and just two of those are 7s.', 'So the other player has often missed, and a bet of 4 into 13 only has to win the pot 24 times in 100.'],
    key: 'On a flop with a pair, a small bet does the job of a big one.' },
  { head: 'Your two pair can shrink', hole: ['9h', '8h'], board: ['9c', '8d', '3s', '3h'],
    text: 'You had 9s and 8s on the flop, and then the turn brought a second 3.',
    points: ['A pair of 10s was behind you, but now it makes 10s and 3s, which beats your 9s and 8s.', 'A player with one 3 now has three of a kind, so stop building the pot and be ready to fold to a big bet.'],
    key: 'A new pair on the board can turn a strong hand into a medium one.' },
  { head: 'When somebody raises', hole: ['8s', '8c'], board: ['5s', '5d', '9h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4', 'BB raises to 16']] },
    text: 'You bet 4 with a pair of 8s on 5-5-9, and a quiet BB makes it 16.',
    points: ['Any 9 or any 5 beats your 8s, and a quiet player seldom raises here with less, so you can fold.', 'If they raise all the time, call instead, because many of those raises are bluffs.'],
    key: 'A quiet player who raises a paired board usually has it.' },
];
