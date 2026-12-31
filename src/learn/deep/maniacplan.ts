import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'maniacplan', part: 'Know your players', since: '1.31.0', title: 'The player who always bets',
  idea: 'When a player bets and raises with almost anything, call them with more of your pairs and let them put the chips in. You seldom need to bluff them, because they do the betting for you.',
  points: [
    'Call them with pairs that you would fold to a quiet player, such as a middle pair, because so many of their bets have nothing behind them.',
    'With a strong hand on a board with few draws, check or just call, so that the weak hands they are betting do not run away.',
    'Sit with them on your right if you can, so that you usually see what they do before you decide.',
    'The pots get much bigger this way and you will lose some large ones, so play only for chips that you can lose calmly.',
    'A raise from anybody else still means what it always meant, so give up your weaker pairs when a quiet player wakes up.',
  ],
  example: { hole: ['Jh', 'Th'], board: ['Jc', '7d', '2s', '4h', '9c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN folds', 'SB folds', 'BB folds'], ['HJ bets 10', 'CO calls'], ['HJ bets 24', 'CO calls'], ['HJ bets 60']] }, text: 'Three times tonight the HJ has bet like this and then shown nothing, so you call again and put in 100 chips. If you had raised earlier, their weak hands would have folded and stopped paying you.' },
  spots: [
    { kind: 'choice', ask: 'This player bets almost every flop. What do you do?', hole: ['Ad', '8d'], board: ['Kc', '8s', '3h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10']] }, options: [
      { label: 'Fold, because there is a king', why: 'Against a quiet player this can be fine, but this one bets with or without a king, so you would be giving up the best hand far too often.' },
      { label: 'Call 10', right: true, why: 'Your pair of 8s beats all the hands with nothing, and for this bet alone you only need to win about 29 times in 100. Look again if they bet the turn.' },
      { label: 'Raise to 35', why: 'Their weak hands mostly fold to a raise, and the ones that stay are often a king, so you lose more when you are behind and win less when you are ahead.' },
    ] },
    { kind: 'choice', ask: 'You have three 7s and they bet. What is best?', hole: ['7h', '7s'], board: ['Kd', '7c', '2h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 12']] }, steps: ['The CO often keeps betting with nothing on later streets.', 'They usually give up when somebody raises them.'], options: [
      { label: 'Raise to 45 now', why: 'A raise tells a player with nothing to stop, and those chips they would have bet on the turn and river never arrive.' },
      { label: 'Call 12', right: true, why: 'Your hand is very strong and the board has few draws, so you can let them bet again and raise later.' },
      { label: 'Fold', why: 'Three 7s are far ahead of nearly everything here, so this would throw away a very good hand.' },
    ] },
    { kind: 'choice', ask: 'You missed the flop completely. What do you do?', hole: ['6h', '5h'], board: ['Qs', '9d', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10']] }, steps: ['The CO bets with almost anything.', 'Tonight they have called or raised again nearly every time that somebody raised them.'], options: [
      { label: 'Raise to 35 as a bluff', why: 'You would risk 35 to win 25, so they must fold about 58 times in 100, and this one has hardly folded to a raise all night.' },
      { label: 'Call 10 and bluff later', why: 'They tend to keep betting, so the chance to bluff may never come, and you have no pair or draw to fall back on.' },
      { label: 'Fold', right: true, why: 'You have nothing and no real draw, so wait for a pair and let their bluffs pay you then.' },
    ] },
    { kind: 'choice', ask: 'The quiet CO raises the bet. What now?', hole: ['Ac', 'Tc'], board: ['Th', '8s', '4d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB folds'], ['HJ bets 14', 'CO raises to 45']] }, steps: ['The HJ bets with almost anything.', 'The CO has not raised all night.'], options: [
      { label: 'Call 45, because the wild player bet first', why: 'The wild player explains the first bet, but the raise comes from somebody who seldom raises, and that is the hand you have to beat.' },
      { label: 'Raise to 130', why: 'The CO is unlikely to fold a hand they raised with, so you would mostly be putting chips in while behind.' },
      { label: 'Fold the pair of 10s', right: true, why: 'A quiet player raising usually has two pair or better, and your good side card does not help against that.' },
    ] },
  ],
  tryIt: 'Pick the player who bets most, and each time they show their cards, note whether they had a pair or nothing.',
};

export const MORE: More[] = [
  { head: 'Why a middle pair can call', pay: [25, 10],
    text: 'They bet 10 into a pot of 15, and you hold a middle pair.',
    points: ['You call 10 to play for a pot of 35, so for this bet alone you need to win about 29 times in 100.', 'Somebody who bets with almost anything has a worse hand more often than that, but look again at each new bet.'],
    key: 'Count what they can have, and call with more of your pairs.' },
  { head: 'Let them bet for you', hole: ['Ad', 'Ts'], board: ['Ah', '9c', '4d', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 8', 'BB calls'], ['BB checks', 'BTN bets 20']] },
    text: 'You have a pair of aces and you act first, so you check and then call.',
    points: ['If you bet or raise, the hands with nothing mostly fold, and you win only what is already there.', 'When you call, they can bet again with the same weak cards, so call the 20 as well.'],
    key: 'With a strong hand, give them room to keep betting.' },
  { head: 'Know who you are calling', steps: ['A quiet player raises: give up your weaker pairs.', 'They call your raises too: raise your strong hands at once.', 'You have not seen them bet with nothing yet: play as usual.'],
    text: 'Wide calls are meant for a player you have watched, and only for their bets.',
    points: ['Some players raise a lot before the flop and then slow down, so their later bets can be real.', 'A second player in the pot changes things too, because now two hands have to be worse than yours.'],
    key: 'Call wide against the bettor you know, and stay careful with the rest.' },
];
