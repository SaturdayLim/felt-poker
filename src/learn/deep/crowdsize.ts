import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'crowdsize', part: 'Your table', since: '1.30.0', title: 'How big to bet into a crowd',
  idea: 'Against two or three players, choose your size by the price that the last caller gets, and bluff much less. Each call adds chips to the pot, so the next player pays less for what they can win.',
  points: [
    'With 24 in the pot and a bet of 12, the first caller needs to win 25% of the time, the second 20% and the third only 17%.',
    'When you have two pair or a set and the board has draws, bet about three quarters of the pot, so that even the later callers pay a fair amount.',
    'With one good pair on a board with few draws, about half of the pot is enough, because there is little to charge and a big bet mostly gets called by better hands.',
    'When you have missed, check most of the time, since every player has to fold before your bluff wins.',
  ],
  example: { hole: ['9s', '9c'], board: ['Kh', '9h', '4d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] },
    text: 'You have three 9s and there are two hearts on the board, so bet 18 into 24. The BTN has to win 30% of the time to call, and even if the SB calls too, the BB still needs about 19%.' },
  spots: [
    { kind: 'hand', ask: 'Three players called your raise, and the two who have acted check. What do you do?', pos: 'CO', hole: ['Jc', 'Tc'], board: ['Jh', 'Th', '5s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']], options: [
      { do: 'bets 5', g: 'blue', why: 'A small bet feels safe, but the first caller pays 5 into a pot that becomes 34 and the later ones get an even better price, so every draw comes along cheaply.' },
      { do: 'bets 18', g: 'green', why: 'You have two pair and there are many draws here, so make them pay. A player with a jack or two hearts will often call, and you are ahead of them now.' },
      { do: 'checks', g: 'blue', why: 'Waiting to trap is tempting, but if everybody checks, three players see the next card for free and some of those cards can beat you.' },
    ] },
    { kind: 'hand', ask: 'You raised and three players called. You missed the flop, and two of them check to you. What do you do?', pos: 'CO', hole: ['Ad', '5d'], board: ['Kc', 'Ts', '7h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']], options: [
      { do: 'checks', g: 'green', why: 'You keep your chips and you may get a free card. Your raise before the flop does not make anybody drop a pair.' },
      { do: 'bets 12', g: 'red', why: 'All three players have to fold, and on a board with a king and a 10 one of them will often have a pair and stay.' },
      { do: 'bets 6', g: 'red', why: 'It costs less, but it is still a bluff into three players, and a small bet gives each of them a very good price to call.' },
    ] },
    { kind: 'choice', ask: 'The CO bets and two players call before you. Only a 7 gives you a straight. What do you do?', hole: ['6c', '5c'], board: ['9h', '8h', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks', 'CO bets 12', 'BTN calls', 'SB calls']] }, options: [
      { label: 'Raise to 60', why: 'Three players are still in and two of them have just called, so somebody will usually stay, and then you have put in 60 chips without even a pair.' },
      { label: 'Call 12', why: 'The calls before you have made this price very good, but a low price still costs too much when so few cards help you.' },
      { label: 'Fold', right: true, why: 'You pay 12 into a pot that becomes 72, so you need to win 17% of the time, while one of the four 7s comes on the next card only about 9% of the time. Even then, a player with J-10 has a higher straight.' },
    ] },
    { kind: 'choice', ask: 'This time only the BB called your raise, and they check. You missed. What do you do?', hole: ['Ac', '5c'], board: ['Kd', '8s', '3h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, steps: ['The BB folds to a flop bet about half of the time, whatever the size is.'], options: [
      { label: 'Bet 4', right: true, why: 'You have only one player to get past. The bet needs a fold about 1 time in 4, and this player folds much more often than that.' },
      { label: 'Check', why: 'This is the right habit in a crowd, but against one player who folds half of the time you give up a pot that a small bet often wins.' },
      { label: 'Bet 13', why: 'A bet the size of the pot needs a fold half of the time, so it only breaks even here, while the small bet makes chips.' },
    ] },
  ],
  tryIt: 'Before your next flop bet into two or more players, work out the price that the last caller would get.',
};

export const MORE: More[] = [
  { head: 'The price gets better', sum: [['The pot', 24], ['Your bet', 12], ['First call', 12], ['Second call', 12], ['Third call', 12]],
    text: 'You bet 12 into 24, and three players call one after the other.',
    points: ['The first caller pays 12 when the pot becomes 48, so they need to win 1 time in 4.', 'The third caller pays the same 12 for a pot of 72, which is only 1 time in 6.'],
    key: 'Each caller makes the next call cheaper.' },
  { head: 'Size for the last one', bars: [{ label: 'Third caller, bet of 12', v: 1 / 6 }, { label: 'Third caller, bet of 18', v: 18 / 96 }, { label: 'Third caller, bet of 24', v: 0.2 }],
    text: 'A flush draw hits the next card about 19% of the time, and the pot is 24.',
    points: ['A bet of 12 lets the third caller in with a small profit, and 18 brings them to about even.', 'A bet of 24 makes them pay a little too much.'],
    key: 'The stronger your hand and the wetter the board, the bigger the bet.' },
  { head: 'Why the bluff stops working', bars: [{ label: 'One player folds', v: 0.5 }, { label: 'Two players both fold', v: 0.25 }, { label: 'All three fold', v: 0.125 }],
    text: 'Say that each player folds half of the time and decides on their own.',
    points: ['A bet of half the pot has to work 1 time in 3, which is fine against one player.', 'Against two players it works only 1 time in 4, so you lose chips with it.'],
    key: 'In a crowd, bluff only with a big draw that can still win.' },
];
