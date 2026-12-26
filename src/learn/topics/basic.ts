/* Basic strategy: the mistakes of new players and of players who play for fun, and the plain meaning of each action. */
import type { Lesson } from '../lessons';

export const BASIC: Lesson[] = [
  {
    id: 'mistakes', title: 'Five common mistakes', idea: 'Most players lose their chips a few at a time through the same five habits, so fix those first.',
    points: [
      'You play too many hands. Most of them should be folds before the flop.',
      'You call just to see what the other player has, and that costs as much as any other bad call.',
      'You call with a hand that is good enough to raise. A raise can win the pot at once, while a call never does.',
      'You bluff a player who never folds.',
      'You fall in love with one pair. When a quiet player raises, that pair is often behind.',
    ],
    spots: [
      { kind: 'choice', ask: 'You folded three hands in a row and you are bored. You get 9-4 of two suits. What do you do?', options: [
        { label: 'Fold again', right: true, why: 'Your cards are as weak as they were in the last three hands, and waiting has not made them better.' },
        { label: 'Play it, to join in', why: 'This is the most common mistake at a home table. It costs you a little each time, which adds up to a lot over a night.' },
        { label: 'Raise, to surprise them', why: 'It may work once, but if you do it often you will lose chips.' },
      ] },
      { kind: 'choice', ask: 'It is the river, and you are sure that you are beaten. The call is 10 chips. What do you do?', options: [
        { label: 'Call, to see the cards', why: 'You would pay 10 chips for a look at their cards. Keep them for a hand that can win.' },
        { label: 'Call, because the pot is big', why: 'A big pot is a good reason to call only if you win it often enough, and you are sure that you do not.' },
        { label: 'Fold', right: true, why: 'You keep 10 chips that you would have lost, and over a night a few folds like this make a real difference.' },
      ] },
    ],
    tryIt: 'Pick the one that you do most, and watch only for that for a whole night.',
  },
  {
    id: 'position', title: 'Act last', idea: 'The later you act, the more you know about the other hands, so play more of yours from the late seats.',
    points: [
      'The button (BTN) acts last on the flop, the turn and the river, which makes it the best seat.',
      'UTG acts first before the flop, while the whole table is still to come. Play only strong hands there.',
      'The SB acts first on each street after the flop, so it is the hardest seat to play.',
    ],
    figure: 'seats',
    spots: [
      { kind: 'choice', ask: 'Which seat acts last on the river?', seats: ['BTN'], options: [
        { label: 'UTG', why: 'After the flop, UTG acts third, behind the SB and the BB.' },
        { label: 'BB', why: 'The BB is last before the flop, but after it only the SB acts sooner.' },
        { label: 'BTN', right: true, why: 'By the time the button acts, it has seen what every other player did.' },
      ] },
      { kind: 'hand', ask: 'You are first to act. What do you do?', pos: 'UTG', hole: ['Ad', '9c'], acts: [[]], options: [
        { do: 'raises to 6', g: 'red', why: 'Five players still act after you, and the ones who call or raise often have an ace with a better kicker.' },
        { do: 'calls', g: 'blue', why: 'It costs little now, but you will act early for the whole hand with a weak kicker.' },
        { do: 'folds', g: 'green', why: 'With five players still to act, A-9 is too likely to run into something better.' },
      ] },
      { kind: 'hand', ask: 'Same cards, new seat. What do you do?', pos: 'BTN', hole: ['Ad', '9c'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
        { do: 'raises to 6', g: 'green', why: 'Only the SB and the BB are left, and you act after them for the rest of the hand. A-9 is ahead of most of what they hold.' },
        { do: 'calls', g: 'blue', why: 'If you only call, the BB sees the flop for free. A raise can win the blinds right away.' },
        { do: 'folds', g: 'blue', why: 'You are giving up a good hand. There are only two players left, and A-9 is ahead of most of what they hold.' },
      ] },
    ],
    tryIt: 'Before you look at your cards, count the players who still act after you.',
  },
  {
    id: 'starting', title: 'Hands to play', idea: 'You will fold most of the hands you get, and your seat decides how many of the others you can play.',
    points: [
      'Pairs from 7-7 up, A-K and A-Q are good in all seats, although you can also fold 7-7, 8-8 or 9-9 from UTG.',
      'Two cards of one suit can become a flush, and two cards next to each other, such as 8-7, can become a straight.',
      'One high card with a low card of another suit, such as K-7, looks better than it is. Players lose a lot of chips with hands like that.',
    ],
    figure: 'opens',
    spots: [
      { kind: 'hand', ask: 'One player folds. What do you do?', pos: 'HJ', hole: ['8s', '8d'], acts: [['UTG folds']], options: [
        { do: 'folds', g: 'blue', why: 'A pair of 8s is ahead of most hands that the players behind you will have, so a fold gives up too much.' },
        { do: 'raises to 6', g: 'green', why: 'A middle pair is good enough to raise from here. You may win the blinds at once, and if you do not, a third 8 can still come.' },
        { do: 'calls', g: 'blue', why: 'A call invites the players behind you to join in, and your pair gets weaker with each one who does.' },
      ] },
      { kind: 'hand', ask: 'You are first to act. What do you do?', pos: 'UTG', hole: ['Qh', 'Jc'], acts: [[]], options: [
        { do: 'raises to 6', g: 'red', why: 'It looks strong, but the hands that call you are often A-Q, K-Q or A-J, and all of those are ahead of you. Save this raise for a later seat.' },
        { do: 'folds', g: 'green', why: 'You act first, so there are five players who can have something better than Q-J of two suits.' },
      ] },
      { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'CO', hole: ['Kd', '7c'], acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'calls', g: 'blue', why: 'The price is low, but the hand gets you into trouble. You pair the king, somebody has a better one, and you pay them.' },
        { do: 'folds', g: 'green', why: 'You have one high card and nothing to go with it. The 7 gives you no straight, no flush and a weak kicker.' },
        { do: 'raises to 6', g: 'red', why: 'Even from a late seat, K-7 of two suits is too weak to raise.' },
      ] },
    ],
    tryIt: 'Count how many hands you play in one round of the table. Two or three out of ten is a good place to start.',
  },
  {
    id: 'open', title: 'Raise first', idea: 'If you are the first to enter the pot, raise to 3 BB (6 chips). If your hand is not worth that, fold it.',
    points: [
      'A raise can win the blinds at once, which a call cannot do.',
      'If you call only the BB, players call it a limp, and it tells the table that your hand is not strong.',
      'When players limp before you, add 1 BB to your raise for each of them. With two limpers you raise to 10.',
      'Raise the same amount with all your hands, so that nobody can read your cards from the size.',
    ],
    example: { hole: ['As', 'Tc'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds']] }, text: 'You are first to enter, so you raise to 6. If the BTN and the blinds fold, you win 3 chips without seeing a flop, and if one of them calls, you still have a good hand.' },
    spots: [
      { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'CO', hole: ['Ah', 'Th'], acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'calls', g: 'blue', why: 'You cannot win the blinds with a limp, and you let weak hands see the flop for a low price.' },
        { do: 'raises to 20', g: 'blue', why: 'You are right to raise, but 20 chips is a lot to risk for the 3 in the pot. Only very strong hands will call you.' },
        { do: 'raises to 6', g: 'green', why: 'Weak hands fold to 3 BB, and you risk little if one of the others has something good.' },
      ] },
      { kind: 'hand', ask: 'Two players limp. What do you do?', pos: 'BTN', hole: ['Ac', 'Qd'], acts: [['UTG calls', 'HJ calls', 'CO folds']], options: [
        { do: 'raises to 10', g: 'green', why: 'This is 3 BB plus 1 BB for each limper. You are ahead of the hands that limp, so make them pay to see the flop.' },
        { do: 'raises to 4', g: 'blue', why: 'It costs the limpers only 2 more chips, so they will call with everything they have.' },
        { do: 'calls', g: 'blue', why: 'You are ahead now, but if you only call, up to five players see the flop with you.' },
      ] },
    ],
    tryIt: 'For one whole game, do not limp when you are the first to enter. Either raise or fold.',
  },
  {
    id: 'facing', title: 'Facing a raise', idea: 'When a player raises, you need a better hand to call than you would need to raise yourself, because they have already told you that they like their cards.',
    points: [
      'With Q-Q, K-K, A-A and A-K, raise back. Players call this a 3-bet, and about 3 times the raise is a good size.',
      'Call with a pair if you could win a big pot later. You hit a third card on about 1 flop in 8.',
      'Fold hands such as K-10 and A-9 of two suits, since the raiser often has the same high card with a better kicker.',
      'In the BB you already have 2 chips in, so you can call a small raise with more hands.',
    ],
    spots: [
      { kind: 'hand', ask: 'The CO raises. What do you do?', pos: 'BTN', hole: ['Kh', 'Kc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], options: [
        { do: 'calls', g: 'green', why: 'You keep your strong hand hidden, which is fine. A raise is better, though, because weaker hands pay more and fewer players see the flop.' },
        { do: 'folds', g: 'blue', why: 'You are throwing away a hand that only A-A beats before the flop.' },
        { do: 'raises to 18', g: 'green', why: 'You are almost certainly ahead, so make the pot bigger while you are. 18 is 3 times the raise.' },
      ] },
      { kind: 'hand', ask: 'The first player raises. What do you do?', pos: 'BTN', hole: ['Kd', 'Ts'], acts: [['UTG raises to 6', 'HJ folds', 'CO folds']], options: [
        { do: 'folds', g: 'green', why: 'Somebody who raises from the first seat usually has a strong hand. If that is A-K or K-Q, your king does not help you.' },
        { do: 'calls', g: 'red', why: 'You pay 6 chips and start behind most of the hands that raise from the first seat.' },
      ] },
      { kind: 'hand', ask: 'The CO raises. What do you do?', pos: 'BTN', hole: ['6s', '6h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], options: [
        { do: 'folds', g: 'blue', why: 'At this price you can afford to see a flop, because a third 6 can win a big pot.' },
        { do: 'calls', g: 'green', why: 'You act last and the price is fair. If no third 6 comes and the flop is high, let the hand go.' },
      ] },
      { kind: 'hand', ask: 'The BTN makes a small raise. What do you do?', pos: 'BB', hole: ['Td', '8d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 5', 'SB folds']], options: [
        { do: 'calls', g: 'green', why: 'You pay 3 into a pot that becomes 11, so you need to win about 27% of the time. A raise from the button is often a medium hand, and yours can still make a straight or a flush.' },
        { do: 'folds', g: 'blue', why: 'Your 2 chips are already in, and the price for the rest is low enough to see a flop.' },
      ] },
    ],
    tryIt: 'When a player raises, look at the seat first. Trust a raise from UTG more than one from the BTN.',
  },
  {
    id: 'blinds', title: 'Play the blinds', idea: 'The BB gets a good price to call a raise. The SB pays more and also acts first, so it has to fold more often.',
    points: [
      'In the BB your 2 chips count, so a raise to 6 costs you only 4 more.',
      'In the SB the same raise costs 5, and the BB can still raise behind you.',
      'After the flop both blinds act before everybody else, and that makes medium hands hard to play.',
      'When nobody raises and you are in the BB, you can check for free, or raise if your hand is strong.',
    ],
    example: { hole: ['9s', '7s'], hand: { pos: 'SB', acts: [['UTG calls', 'HJ calls', 'CO folds', 'BTN folds']] }, text: 'It costs you 1 more chip to see a flop, and the pot is 8 after you call. That is cheap enough for a hand that can become a straight or a flush.' },
    spots: [
      { kind: 'hand', ask: 'You are in the SB and the CO raises. What do you do?', pos: 'SB', hole: ['Kd', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds']], options: [
        { do: 'calls', g: 'red', why: 'You pay 5 into a pot that becomes 14, so you need to win about 36% of the time, and you have to act first on each street that follows.' },
        { do: 'folds', g: 'green', why: 'A-J, A-K and K-Q are all ahead of you, and you are in a bad seat. Give up the 1 chip and wait for the next hand.' },
      ] },
      { kind: 'hand', ask: 'The same cards and the same raise, but now you are in the BB. What do you do?', pos: 'BB', hole: ['Kd', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds']], options: [
        { do: 'folds', g: 'blue', why: 'You are the last to act, so your call is sure to buy you a flop, and the price is good.' },
        { do: 'calls', g: 'green', why: 'You pay 4 into a pot that becomes 13, so you need to win about 31% of the time. That is less than the SB pays, and nobody can raise behind you.' },
      ] },
      { kind: 'hand', ask: 'Two players limp and the SB folds. What do you do?', pos: 'BB', hole: ['As', 'Qd'], acts: [['UTG calls', 'HJ calls', 'CO folds', 'BTN folds', 'SB folds']], options: [
        { do: 'raises to 10', g: 'green', why: 'A-Q is ahead of most hands that limp, so make them pay for the flop. 3 BB plus 1 BB for each limper gives you 10.' },
        { do: 'checks', g: 'green', why: 'You can take the free flop and hide your hand. You win more with a raise, because you are ahead right now.' },
        { do: 'raises to 4', g: 'blue', why: 'Both limpers will pay 2 more chips with everything they have, so this raise does not do much.' },
      ] },
    ],
    tryIt: 'In each blind, work out how much more a call costs you before you look at your cards.',
  },
  {
    id: 'actions', title: 'What an action says', idea: 'You can learn something from every action. Start with what it usually means, and change your mind only when you have a reason.',
    points: [
      'A check is most often a weak or medium hand.',
      'A call shows a hand with some value or a draw, since most players raise when they are very strong.',
      'A raise shows strength, and the later it comes, the more you should believe it.',
      'At a friendly table, a big bet is a good hand more often than a bluff.',
      'A player who checks two streets in a row will often fold if you bet.',
    ],
    spots: [
      { kind: 'choice', ask: 'What does this usually mean?', steps: ['A quiet player calls your bet on the flop.', 'On the turn, the same player raises.'], options: [
        { label: 'A draw', why: 'Quiet players tend to call with a draw, because they want to see the next card for less.' },
        { label: 'A very strong hand', right: true, why: 'A quiet player seldom raises this late without a very good hand, so your one pair is probably behind.' },
        { label: 'A bored player', why: 'That is possible, but it is an expensive thing to find out.' },
      ] },
      { kind: 'choice', ask: 'What does this usually mean?', steps: ['A player checks the flop.', 'The same player checks the turn.'], options: [
        { label: 'A weak or medium hand', right: true, why: 'With a strong hand you want chips in the pot, and this player has put in none on two streets.' },
        { label: 'A very strong hand', why: 'It happens, but not often, because a player who hides a strong hand for two streets wins very little with it.' },
        { label: 'It says nothing', why: 'You do learn something, because most strong hands would have bet by now.' },
      ] },
    ],
    tryIt: 'For one round of the table, tell yourself what each action usually means.',
  },
  {
    id: 'board', title: 'Read the board', idea: 'When the flop comes, look at what it does for the other players as well as for you.',
    points: [
      'A dry board has few draws. K-7-2 of three suits is a good example, and the best hand on it now is often still the best on the river.',
      'A wet board has two or three cards of one suit, or cards that are close together, such as J-10-6 with two hearts.',
      'Bet more on a wet board, so that players with a draw have to pay for the next card.',
      'Look again after the turn and the river, since one card can change everything.',
    ],
    example: { board: ['Jh', 'Th', '6c'], text: 'This board is wet. Anybody with two hearts can make a flush, and Q-9, K-Q and 9-8 can all make a straight because the J and the 10 are next to each other.' },
    spots: [
      { kind: 'choice', ask: 'Is this board wet or dry?', board: ['Kc', '7d', '2s'], options: [
        { label: 'Wet', why: 'There are three suits and the cards are far apart, so nobody is one card away from a flush or a straight.' },
        { label: 'Dry', right: true, why: 'With three suits and three cards far apart, few hands can get much better.' },
      ] },
      { kind: 'choice', ask: 'You have A-A. Which turn card helps the other players the most?', board: ['9h', '8h', '3c'], options: [
        { label: 'Jh', right: true, why: 'Anybody with two hearts now has a flush, and Q-10 and 10-7 have a straight.' },
        { label: '2d', why: 'Almost nobody is helped by this card, so you can bet again.' },
        { label: 'Kc', why: 'Somebody may have paired the king, but your aces still beat that.' },
      ] },
      { kind: 'choice', ask: 'The board shows a pair. Which strong hand is now possible?', board: ['Qd', 'Qs', '6h'], options: [
        { label: 'A straight', why: 'A straight needs three board cards that are close together, and Q and 6 are too far apart.' },
        { label: 'A flush', why: 'A flush needs three cards of one suit on the board.' },
        { label: 'A full house', right: true, why: 'Once the board has a pair, 6-6 or Q-6 makes a full house. If a quiet player raises here, be careful.' },
      ] },
    ],
    tryIt: 'Before you look at your own cards again, name one hand that is happy with the flop.',
  },
  {
    id: 'value', title: 'Bet your good hands', idea: 'When worse hands will call you, bet. This is where most of your winnings come from.',
    points: [
      'Players call this a value bet, and you find it by asking which worse hands would call.',
      'On a dry board, bet about a third of the pot, because few cards can hurt you.',
      'On a wet board, bet a half to three quarters, so that the draws have to pay.',
      'If only better hands would call, check.',
    ],
    example: { hole: ['Ac', 'Js'], board: ['Jd', '9d', '4c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet 8 into the 13. A worse jack, a 9 and a flush draw can all call you, and you are ahead of each of them.' },
    spots: [
      { kind: 'hand', ask: 'The BB checks to you. What do you do?', pos: 'CO', hole: ['Ah', 'Kd'], board: ['Kc', '7d', '2s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'You miss a bet here, because a worse king or a pair of 7s would call you now.' },
        { do: 'bets 5', g: 'green', why: 'This is about a third of the pot. The board is dry, so worse hands will call a bet of this size.' },
        { do: 'bets 26', g: 'blue', why: 'You bet twice the pot, so all the worse hands fold and only a better one calls.' },
      ] },
      { kind: 'hand', ask: 'The BB checks to you. What do you do?', pos: 'CO', hole: ['As', 'Qd'], board: ['Qh', 'Jh', '5c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
        { do: 'bets 8', g: 'green', why: 'This is about 60% of the pot. The two hearts and the Q-J give the BB many draws, and at this size they have to pay.' },
        { do: 'bets 2', g: 'blue', why: 'With a flush draw, the BB would happily pay 2 chips for a chance at a pot of 17.' },
        { do: 'checks', g: 'blue', why: 'You are ahead now, but a check lets the draws see the next card for free.' },
      ] },
      { kind: 'hand', ask: 'It is the river. The BB checks to you. What do you do?', pos: 'BTN', hole: ['9s', '8s'], board: ['Kd', '9c', '4h', '2d', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'bets 8', g: 'blue', why: 'A king or a jack will call and beat you, while anything worse than your 9s will fold.' },
        { do: 'checks', g: 'green', why: 'Your 9s may win the showdown without another chip. If you bet, you hear only from hands that beat you.' },
      ] },
    ],
    tryIt: 'Before you bet, name one worse hand that would call. If you cannot think of one, check.',
  },
  {
    id: 'letgo', title: 'Let it go', idea: 'The chips that you put in the pot are not yours any more, so do not pay extra to protect them.',
    points: [
      'With a weak pair, fold to a big bet, because you only beat a bluff.',
      'If you have A-K and the flop misses you, all you have is a high card. Fold when somebody bets into a crowd.',
      'You may feel that you should call because you have already put chips in. Look only at what the call costs now and how often you will win.',
    ],
    example: { hole: ['9c', '9s'], board: ['Ah', 'Kd', '4s'], text: 'Your 9-9 was a good hand before this flop. Now anybody with an ace or a king is ahead of you, and only the two other 9s can help, so fold if somebody bets.' },
    spots: [
      { kind: 'hand', ask: 'The CO bets 10 into a pot of 15. What do you do?', pos: 'BTN', hole: ['8s', '8d'], board: ['Kc', 'Qh', '5d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10']], options: [
        { do: 'folds', g: 'green', why: 'The players who raise before the flop often have A-K, A-Q or K-Q, and this board fits all of them. Only two cards in the deck can help you, so keep the 10 chips.' },
        { do: 'calls', g: 'red', why: 'You beat nothing except a bluff, and another bet may come on the turn.' },
        { do: 'raises to 30', g: 'blue', why: 'The bluffs will fold and the hands that beat you will call.' },
      ] },
      { kind: 'hand', ask: 'Four players see the flop and the HJ bets. What do you do?', pos: 'CO', hole: ['Ah', 'Kc'], board: ['9d', '8s', '6d'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ bets 25']], options: [
        { do: 'calls', g: 'red', why: 'You have no pair and no draw, while the players who called you have the pairs, straights and draws that fit this board.' },
        { do: 'folds', g: 'green', why: 'You started with a strong hand, but it missed, and there are three players against you.' },
      ] },
    ],
    tryIt: 'Make one good fold in your next game, and be happy with it.',
  },
];
