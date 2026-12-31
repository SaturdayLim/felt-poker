import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'fourup', part: 'Your hand and the board', since: '1.31.0', title: 'Four to a flush or straight',
  idea: 'When the board has four cards to a flush or a straight, a player needs only one more to make it. Without that card, try to see the cards cheaply, and with the best one, bet big.',
  points: [
    'With four cards of one suit on the board, one card of that suit makes a flush, and the higher card wins.',
    'Four cards to a straight work in the same way, because one card in a hand can be enough to finish it.',
    'A set or two pair loses to any flush or straight, so check it when you can, and fold to a big bet from a careful player.',
    'With a set and a card still to come, the board can pair and give you a full house, so a small bet is worth a call.',
    'With the ace of the suit and no pair on the board you hold the best flush, so bet and expect worse hands to call.',
  ],
  example: { hole: ['As', 'Jd'], board: ['Ks', '9s', '4s', '2s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4', 'BB calls'], ['BB checks']] }, text: 'The fourth spade gives you the best flush because you hold the ace. Bet 15 into the pot of 21, since a player with a smaller spade will often call to find out.' },
  spots: [
    { kind: 'choice', ask: 'The BB is all-in on the turn. What do you do?', hole: ['Jd', 'Jc'], board: ['Kh', 'Jh', '6h', '3h'], hand: { pos: 'HJ', stacks: { BB: 74 }, acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 8', 'BB calls'], ['BB is all-in for 60']] }, steps: ['The BB started this hand with 74 chips, and they only go all-in here with a flush.'], options: [
      { label: 'Call, a set is strong', why: 'A set was very strong on the flop, but any one heart now beats it, and this player has one.' },
      { label: 'Call and hope for a pair', why: 'The board pairs or the last jack comes about 22 times in 100, and this call needs to win about 40 times in 100.' },
      { label: 'Fold', right: true, why: 'You are behind the flush, and 60 chips into this pot is too high a price for the chance of a full house.' },
    ] },
    { kind: 'hand', ask: 'The river is a fourth heart and the BB checks. What do you do?', hole: ['Ah', 'Tc'], board: ['Qh', '8h', '3c', '5h', '2h'], pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
      { do: 'checks', g: 'blue', why: 'You hold the best flush, so a check only gives up the chips that a smaller heart would have paid you.' },
      { do: 'bets 5', g: 'blue', why: 'You will get called, but this is very little for the best flush, and many smaller hearts would pay much more.' },
      { do: 'bets 20', g: 'green', why: 'No other flush can beat your ace, so ask for a real price, because a smaller heart often finds it hard to fold.' },
    ] },
    { kind: 'choice', ask: 'Now the turn bet is small. What do you do?', hole: ['6c', '6d'], board: ['As', 'Ts', '6s', '3s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO bets 6']] }, options: [
      { label: 'Fold', why: 'Folding a set here gives up too much, because you pay only 6 and the board can still pair.' },
      { label: 'Call 6', right: true, why: 'You need to win only about 16 times in 100, and even against a flush the river gives you a full house or better more often.' },
      { label: 'Raise to 30', why: 'Most hands that you beat will fold to this and a flush will not, so you mostly put in more chips when you are behind.' },
    ] },
    { kind: 'choice', ask: 'The BB bets big on the river. What do you do?', hole: ['Qs', 'Jd'], board: ['Qc', 'Jh', '9d', 'Ts', '3c'], hand: { pos: 'HJ', acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 8', 'BB calls'], ['BB checks', 'HJ checks'], ['BB bets 30']] }, steps: ['This player seldom bluffs.'], options: [
      { label: 'Call 30', why: 'Your two pair loses to any king and any 8, and a player who seldom bluffs has one of them far too often.' },
      { label: 'Fold', right: true, why: 'One card finishes the straight, and a careful player who bets this much usually has that card.' },
      { label: 'Raise to 90', why: 'A straight will not fold to this and worse hands will not call it, so the raise can only cost you more.' },
    ] },
  ],
  tryIt: 'The next time a fourth card of one suit comes, look at your own cards for that suit before you touch your chips.',
};

export const MORE: More[] = [
  { head: 'One card is now enough', bars: [{ label: 'Three hearts on the board', v: 0.04 }, { label: 'Four hearts on the board', v: 0.36 }],
    text: 'You hold no heart on the turn. How often does one random hand already have a flush?',
    points: ['It is about 4 times in 100 with three hearts out, because a player needs two of them.', 'With four out it is about 36, and more in a real game, because people stay in with one high heart.'],
    key: 'After the fourth card, ask what one card can do to your hand.' },
  { head: 'The top end or the bottom end', sets: [['With a 9', ['9c', 'Th', 'Jc', 'Qd', 'Ks']], ['With an ace', ['Th', 'Jc', 'Qd', 'Ks', 'Ad']]],
    text: 'On a board of 10, J, Q and K, both a 9 and an ace make a straight.',
    points: ['The ace makes the highest straight, so you can bet big and a player with a 9 may well pay you.', 'The 9 loses to any ace, so with it you would rather check, or call a small bet.'],
    key: 'Bet big with the top end and go carefully with the bottom end.' },
  { head: 'A set can still fill up', pay: [31, 6],
    text: 'On the turn, 10 of the 46 cards you cannot see give your set a full house or four of a kind.',
    points: ['That is about 22 times in 100, and a call of 6 to win 31 needs only 16, so it is a good call.', 'On the river no card is left to help you, so let a set go when a careful player makes a big bet.'],
    key: 'Call a small bet with a set, and fold it to a very big one.' },
];
