import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'sandwich', part: 'Your table', since: '1.32.0', title: 'Caught in the middle',
  idea: 'When a player bets and others still act after you, you need a better hand than the price alone suggests. When nobody can raise after your call, you can trust the price.',
  points: [
    'You are in the middle when the bet comes from a player before you and at least one player still has to act behind you.',
    'The price you see is not final, because a player behind can raise and then you have to pay more or give up the chips of your call.',
    'Each player behind is one more chance that somebody has a better hand than yours, so fold more of your middle hands, such as a low pair.',
    'With a very strong hand on a board with draws, a raise is often better than a call, because the players behind then have to pay much more to go on.',
    'You close the action when your call ends the round of betting, and then you can call with more hands.',
  ],
  example: { hole: ['Th', '9h'], board: ['Kd', '9c', '4s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 16']] }, text: 'Fold your pair of 9s, although the price says that you only need to win 28% of the time. The BTN and the BB can still raise or call with a king, and your pair will seldom get better.' },
  spots: [
    { kind: 'hand', ask: 'The HJ bets and two players wait behind you. What do you do?', pos: 'CO', hole: ['Jc', 'Th'], board: ['Ac', 'Td', '5s'], acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 16']], options: [
      { do: 'calls', g: 'red', why: 'The HJ often has an ace here, and even when they do not, the BTN or the BB may have one and raise you before you see another card.' },
      { do: 'folds', g: 'green', why: 'A pair of 10s under an ace is a middle hand, and with two players behind it is too easy for somebody to have better.' },
      { do: 'raises to 48', g: 'blue', why: 'Hands that are worse than yours will mostly fold and hands with an ace will stay, so you put in many chips and mostly get action from the hands that beat you.' },
    ] },
    { kind: 'choice', ask: 'You have three 7s and there are two diamonds on the board. What is best?', hole: ['7s', '7c'], board: ['Qd', '7d', '4s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 16']] }, options: [
      { label: 'Raise to 48', right: true, why: 'The HJ can easily pay with a queen, and a BTN with two diamonds now has to pay 48 instead of 16 to see the next card. With no draws on the board, a call that keeps them in would be fine too.' },
      { label: 'Call 16', why: 'A call lets the BTN and the BB see the next card at a much lower price, and if it is a third diamond you will not know if your three 7s are still ahead.' },
      { label: 'Fold', why: 'Three 7s is one of the best hands you can have here, so a fold throws away a pot that you will usually win.' },
    ] },
    { kind: 'choice', ask: 'You checked, and then one bet and two calls came back to you. What now?', hole: ['Ah', '5h'], board: ['Kh', '9h', '3c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 16', 'CO calls', 'BTN calls']] }, options: [
      { label: 'Fold', why: 'You only have an ace so far, but any heart gives you the highest flush and the pot is already big enough to pay for that chance.' },
      { label: 'Raise to 32', why: 'So small a raise makes almost nobody fold, and it lets the HJ raise again and make your draw much more expensive.' },
      { label: 'Call 16', right: true, why: 'You need to win 18% of the time and the next card is a heart about 19% of the time, and nobody can raise after you.' },
    ] },
    { kind: 'hand', ask: 'The others have folded and you are last to act. What do you do?', pos: 'BTN', hole: ['9d', '8d'], board: ['Qs', '9c', '4h'], acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], ['HJ bets 6']], options: [
      { do: 'calls', g: 'green', why: 'Nobody can raise behind you, the price is low, and many players bet this flop without a queen, for example with A-K, and your pair of 9s still beats that.' },
      { do: 'folds', g: 'blue', why: 'You would fold this pair with players behind, but here there is only one player to beat and you need to win just 22% of the time.' },
      { do: 'raises to 18', g: 'blue', why: 'A queen will not fold to this raise and most weaker hands will, so a call gets you more from their bluffs.' },
    ] },
  ],
  tryIt: 'Before your next call, look to your left and count how many players can still act after you.',
};

export const MORE: More[] = [
  { head: 'The price can still change', sum: [['Your call', 16], ['More to stay in after a raise to 48', 32]],
    text: 'There are 25 chips on the flop and somebody bets 16, so a call looks like it costs 16.',
    points: ['If a player behind you raises to 48, you have to add 32 more or leave your 16 behind.', 'That is why a middle hand often costs more than it seemed to.'],
    key: 'If you would fold to a raise behind you, the call costs more than it shows.' },
  { head: 'Each player behind adds risk', bars: [{ label: '1 player behind', v: 0.12, tone: 'bad' }, { label: '2 players behind', v: 0.24, tone: 'bad' }, { label: '3 players behind', v: 0.34, tone: 'bad' }],
    text: 'You have a pair of 9s on a flop of K-9-4, so 3 kings are left among the 47 cards you cannot see.',
    points: ['With random cards, somebody behind you holds a king 1 time in 8 with one player, and 1 in 3 with three.', 'Real players have one more often than that, because people like to keep kings.'],
    key: 'With two or more players behind you, fold most middle pairs.' },
  { head: 'A flush draw with callers', hole: ['Ad', '4d'], board: ['Jd', '7d', '2s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 16']] },
    text: 'The HJ bets 16, you draw to the best flush, and two players behind you still have to act.',
    points: ['A diamond comes next about 19% of the time, and you only need 18% if the BTN and the BB call too.', 'If nobody else calls you need 28%, and later bets have to make up the difference.'],
    key: 'Call here with the best flush draw, but not with a low one, which can lose to it.' },
];
