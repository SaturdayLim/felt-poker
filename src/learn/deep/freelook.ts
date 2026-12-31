import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'freelook', part: 'Your table', since: '1.31.0', title: 'A free flop in the BB',
  idea: 'When players only limp to your BB, raise your big hands to a large size and check the rest. After a free flop, bet your strong hands and be careful with one weak pair, because you have to act early.',
  points: [
    'Raise a pair from 10-10 up, A-K and A-Q to 8 chips plus 2 for each limper, so that one limper makes it 10 and two make it 12.',
    'Raise A-J, K-Q and 9-9 when one weak player limped, but check them against several, and check everything else because the flop is free.',
    'When the flop gives you two pair or better, bet it yourself, since the others can hardly guess what you have.',
    'When you pair the highest card on the board and your other card is good, bet a medium size once, and slow down when you are raised or two players stay in.',
    'With nothing or one weak pair, check and be ready to fold, but with a strong draw you can call when the price is good.',
  ],
  example: {
    hole: ['Ks', 'Jd'], board: ['Kd', '8c', '3s'],
    hand: { pos: 'BB', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB checks'], []] },
    text: 'You checked K-J because two players had limped and you act before them for the rest of the hand, and now you have a pair of kings. Bet 4 into the 7, because a weaker king or a pair of 8s can call, and slow down if you are raised or if both of them stay in.',
  },
  spots: [
    { kind: 'choice', ask: 'Two players limped and you have A-K. What do you do?', hole: ['As', 'Kh'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds']] }, options: [
      { label: 'Raise to 4', why: 'They have already put in 2, so 2 more is an easy call for both of them and you still have to play the flop against two players.' },
      { label: 'Check', why: 'A check is safe, but you let two weaker hands see the flop for free while your A-K is very likely the best hand now.' },
      { label: 'Raise to 12', right: true, why: 'Your hand is strong and they have shown nothing, so make them pay to go on, and be happy with the 7 chips if they both leave.' },
    ] },
    { kind: 'choice', ask: 'One player limped and you have 9-4. What do you do?', hole: ['9d', '4c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN folds', 'SB folds']] }, options: [
      { label: 'Check', right: true, why: 'You see three cards without paying, and if the flop misses you can give up having lost only your BB.' },
      { label: 'Raise to 10', why: 'Many limpers call a raise, and then you are in a bigger pot with a weak hand while you act first.' },
      { label: 'Fold', why: 'There is nothing to call, so folding throws away a flop that was free.' },
    ] },
    { kind: 'hand', ask: 'You got a free flop and missed it. What do you do?', pos: 'BB', hole: ['8s', '3h'], board: ['Ad', 'Kc', '6d'], acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB checks'], []], options: [
      { do: 'bets 5', g: 'red', why: 'With two players to get through, somebody will often have an ace, a king or two diamonds, and you have nothing to fall back on when they call.' },
      { do: 'checks', g: 'green', why: 'You have no pair and no draw, so check, and fold if somebody bets. The hand cost you only your BB.' },
      { do: 'folds', g: 'blue', why: 'Nobody has bet, so you can stay in for nothing. Folding now gives up even the small chance that the next card helps you.' },
    ] },
    { kind: 'choice', ask: 'You paired your queen. A player bets 7 and another calls. What do you do?', hole: ['Qd', '5s'], board: ['Qh', 'Jc', '9s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB checks'], ['BB checks', 'HJ bets 7', 'BTN calls']] }, options: [
      { label: 'Raise to 30', why: 'Hands that are worse than yours will mostly fold, while two pair and straights are happy that you made the pot bigger.' },
      { label: 'Fold', right: true, why: 'Your 5 is a very low side card and the board is close together. When one player bets and another calls, somebody often has a better queen, two pair or a straight.' },
      { label: 'Call 7', why: 'It is the top pair, so it feels good, but you would have to act first again on the turn and on the river, and the next bet will usually be bigger.' },
    ] },
  ],
  tryIt: 'The next time your BB gets a free flop, say to yourself how strong your hand is before you touch any chips.',
};

export const MORE: More[] = [
  { head: 'Why the raise is so big', sum: [['Start', 8], ['First limper', 2], ['Second limper', 2]],
    text: 'On the BTN you might make it 10 over two limpers, but in the BB you make it 12.',
    points: ['You will usually act first on the flop, the turn and the river, so you want fewer callers.', 'That is also why you raise fewer hands here than on the BTN.'],
    key: 'When you have to act first later, raise bigger and with better hands.' },
  { head: 'Your raise gets a call', hole: ['Ad', 'Qs'], board: ['Ac', '8d', '3s'],
    hand: { pos: 'BB', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB raises to 12', 'HJ calls', 'BTN folds'], []] },
    text: 'You raised to 12, one player called, and the flop gave you a pair of aces.',
    points: ['Bet about 15 into the 27, because a worse ace can call and pay you.', 'If you had missed on a flop like this, a small bet of 9 would still be fine against one player.'],
    key: 'Check a miss when the flop is low and close together, or when two called.' },
  { head: 'What a free flop hides', hole: ['7c', '4h'], board: ['7s', '4d', 'Kc'],
    text: 'Nobody expects 7-4 from a player who raises, but the BB can have any two cards after a check.',
    points: ['A player with a king will often think that they are ahead and keep calling.', 'So bet most of the pot now, and bet again unless an easy straight or flush gets there.'],
    key: 'Bet a well hidden hand, because nobody will believe it.' },
];
