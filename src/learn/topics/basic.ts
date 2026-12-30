/* Basic strategy: the mistakes of new players and of players who play for fun, and the plain meaning of each action. */
import type { Lesson } from '../lessons';

export const BASIC: Lesson[] = [
  {
    id: 'mistakes', part: 'Before the flop', title: 'Five common mistakes', idea: 'Most players lose their chips a few at a time through the same five habits, so fix those first.',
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
    id: 'position', part: 'Before the flop', title: 'Act last', idea: 'The later you act, the more you know about the other hands, so play more of yours from the late seats.',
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
    id: 'starting', part: 'Before the flop', title: 'Hands to play', idea: 'You will fold most of the hands you get, and your seat decides how many of the others you can play.',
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
    id: 'open', part: 'Before the flop', title: 'Raise first', idea: 'If you are the first to enter the pot, raise to 3 BB (6 chips). If your hand is not worth that, fold it.',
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
    id: 'facing', part: 'Before the flop', title: 'Facing a raise', idea: 'When a player raises, you need a better hand to call than you would need to raise yourself, because they have already told you that they like their cards.',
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
    id: 'blinds', part: 'Before the flop', title: 'Play the blinds', idea: 'The BB gets a good price to call a raise. The SB pays more and also acts first, so it has to fold more often.',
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
    id: 'kicker', part: 'Before the flop', since: '1.29.0', title: 'Kicker trouble', idea: 'A-7 or Q-9 of two suits tends to win small pots and lose big ones, because in a big pot your side card is often beaten.',
    points: [
      'If you pair your ace, weaker hands often fold, while a player who keeps putting chips in tends to have a better kicker.',
      'Next to an ace, the 8, 9, 10, J, Q and K all beat your 7. A hand that is behind like this is called dominated.',
      'Fold A-7 early and against most raises. It is better late when nobody has come in, or in the BB at a low price.',
      'If you pair the top board card with a weak kicker, call one normal bet but do not raise, and fold if a quiet player raises.',
    ],
    example: { hole: ['Ad', '6c'], board: ['As', 'Jh', '4s', '9d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 4', 'BB calls'], ['BB checks']] }, text: 'You should check too, because most weaker hands would fold to a second bet while a better ace would call it. The pot stays small this way, and your pair can still win when the cards are shown.' },
    spots: [
      { kind: 'hand', ask: 'The CO raises. What do you do?', pos: 'BTN', hole: ['Ah', '7d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], options: [
        { do: 'folds', g: 'green', why: 'When somebody raises with an ace, their kicker is often better than your 7, so you give up nothing now and stay out of a pot that could cost a lot.' },
        { do: 'calls', g: 'red', why: 'It is tempting because you have an ace and you act last, but if an ace comes you will find it hard to fold and the better ace gets paid.' },
        { do: 'raises to 18', g: 'red', why: 'Weak hands fold to this, while A-K, A-Q and the big pairs carry on, and those are the hands you least want to play against.' },
      ] },
      { kind: 'choice', ask: 'You pair the king with a weak kicker and the BTN bets. What do you do?', hole: ['Kd', '8c'], board: ['Ks', '7h', '2d'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 5', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5']] }, options: [
        { label: 'Fold to the bet', why: 'One bet does not tell you much, because many players bet here with nothing, so folding gives up a hand that is often ahead.' },
        { label: 'Raise to 18', why: 'Many of the hands that you beat will fold, while a king with a better kicker calls, so you tend to build the pot when you are behind.' },
        { label: 'Call the bet', right: true, why: 'You stay in against their weaker hands and bluffs, and the pot stays small in case they have a better king.' },
      ] },
      { kind: 'choice', ask: 'A quiet player who seldom raises now raises you. What do you do?', hole: ['Ac', '8d'], board: ['Ah', 'Qs', '5d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB raises to 24']] }, options: [
        { label: 'Fold the pair of aces', right: true, why: 'A quiet player who raises here usually has two pair or better, or at least a bigger kicker, so your 8 is rarely good.' },
        { label: 'Call and see the turn', why: 'You pay 18 now and they will often bet again, so this usually ends up costing far more than you planned.' },
        { label: 'Raise them back', why: 'You would build a very big pot with one pair and an 8 beside it, against somebody who hardly ever raises.' },
      ] },
    ],
    tryIt: 'Each time you pick up an ace or a king, look at the other card too and ask who could have the same high card with a better one.',
  },
  {
    id: 'actions', part: 'After the flop', title: 'What an action says', idea: 'You can learn something from every action. Start with what it usually means, and change your mind only when you have a reason.',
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
    id: 'board', part: 'After the flop', title: 'Read the board', idea: 'When the flop comes, look at what it does for the other players as well as for you.',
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
    id: 'value', part: 'After the flop', title: 'Bet your good hands', idea: 'When worse hands will call you, bet. This is where most of your winnings come from.',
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
    id: 'betsize', part: 'After the flop', since: '1.29.0', title: 'Pick your bet size', idea: 'Before you bet, count the pot and pick a share of it that does a job, so that worse hands can call and draws have to pay.',
    points: [
      'Think in shares of the pot, because 6 chips is a full pot bet when the pot is 6 and a very small one when it is 40.',
      'The pot grows when somebody calls, and many casual players keep betting the same chips, which gets too small.',
      'Bet about a third of the pot when the board is dry and a half to three quarters when it is wet, with very strong hands too.',
      'On the river no draw is left to pay you, so ask which worse hands would call and pick a size they can still pay.',
    ],
    example: { hole: ['Kd', 'Qc'], board: ['Kh', 'Th', '5c', '3s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 8', 'BB calls'], ['BB checks']] }, text: 'The pot is now 29, so bet about 18. Another 8 chips would look like the same bet, but it is little more than a quarter of the pot, and somebody with two hearts could call it at a fair price while waiting for a third one.' },
    spots: [
      { kind: 'choice', ask: 'What do you do on the turn?', hole: ['Kc', 'Jd'], board: ['Jh', '8h', '3c', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB calls', 'BB calls'], ['SB checks', 'BB checks', 'BTN bets 12', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
        { label: 'Bet 12 chips again', why: 'It was a good size on the flop, but it is little more than a quarter of the pot now, so two hearts can call at a fair price.' },
        { label: 'Bet about 27 chips', right: true, why: 'This is about two thirds of the pot. A weaker jack or an 8 can still call, while somebody with two hearts now pays a high price to see the last card.' },
        { label: 'Check and keep it small', why: 'You probably have the best hand, and a check gives every heart draw the last card for free.' },
      ] },
      { kind: 'hand', ask: 'It is the river and the draws have missed. The BB checks. What do you do?', pos: 'CO', hole: ['As', 'Th'], board: ['Td', '7d', '4s', '2c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 8', 'BB calls'], ['BB checks', 'CO bets 18', 'BB calls'], ['BB checks']], options: [
        { do: 'bets 6', g: 'blue', why: 'Worse hands will call this, but many of them would also have paid much more, so you leave chips behind.' },
        { do: 'bets 32', g: 'green', why: 'This is about half the pot, which a weaker 10 or a pair of 7s can still pay when they think you might be bluffing.' },
        { do: 'bets 130', g: 'blue', why: 'A bet of twice the pot makes most weaker pairs fold, and the hands that still call are often better than yours.' },
      ] },
      { kind: 'choice', ask: 'Which bet fits your three 6s?', hole: ['6h', '6c'], board: ['Qs', '6d', '2c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, steps: ['On a flop this dry you bet about a third when you miss.'], options: [
        { label: 'Bet 26, because your hand is huge', why: 'Twice the pot folds out nearly all the worse hands, and a player who watches you learns what your big bets mean.' },
        { label: 'Check, so that they suspect nothing', why: 'A check can work, but the pot stays at 13, and a queen that would have paid you now gets the next card for free.' },
        { label: 'Bet 4, as you would when you miss', right: true, why: 'A queen or a smaller pair can call this, and the size says nothing about your hand because it is the one you always use here.' },
      ] },
    ],
    tryIt: 'Each time you bet after the flop, count the pot first and say to yourself which share of it you are betting.',
  },
  {
    id: 'letgo', part: 'After the flop', title: 'Let it go', idea: 'The chips that you put in the pot are not yours any more, so do not pay extra to protect them.',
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
  {
    id: 'plan', part: 'After the flop', since: '1.29.0', title: 'Plan the whole hand', idea: 'Before you bet the flop, decide what you will do if they call, what you will do if they raise, and which next cards will make you stop.',
    points: [
      'When they call, a top pair with a strong side card can often bet once more on a low card, while a weak pair mostly stops at one bet.',
      'Decide about a raise while your chips are still in front of you. With one pair against a quiet player, mostly fold.',
      'Name your stop cards, such as a high card that beats your pair or a third card of one suit, and slow down when one comes.',
      'You only need a plan for the likely replies, so think again if something unusual happens.',
    ],
    example: { hole: ['Kd', 'Jh'], board: ['Js', '7c', '3d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet about 4 into the 13, and settle the rest before the chips leave your hand. If they raise and they seldom do that, you fold, but against a player who raises a lot you can call once and think again if a big bet follows. If they call and a small card comes, you can bet again, while an ace or a queen means that you check, since it could have given them a better pair.' },
    spots: [
      { kind: 'choice', ask: 'You want to bet this flop. Which plan is the best one?', hole: ['Qs', 'Js'], board: ['Qd', '8c', '4h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks']] }, steps: ['The BB is a quiet player.'], options: [
        { label: 'Bet, fold to a raise, and check if an ace or a king comes', right: true, why: 'Weaker queens and pairs of 8s can call you, and you already know which raise and which cards mean that your pair is probably no longer the best.' },
        { label: 'Bet, and decide the rest when you see what they do', why: 'A raise then catches you without an answer, and many players call it because they do not want to give up the chips they have just bet.' },
        { label: 'Check, so that nobody has the chance to raise you', why: 'You are likely ahead and worse hands would pay a bet, so fear of a raise costs you chips here.' },
      ] },
      { kind: 'hand', ask: 'You bet 5 and a quiet BB raises to 20. What do you do?', pos: 'BTN', hole: ['Tc', '9d'], board: ['Kd', '9c', '4h'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5', 'BB raises to 20']], options: [
        { do: 'folds', g: 'green', why: 'A raise usually means a king or better, which leaves your 9s with very little, and if you settled this before betting you can let the 5 chips go without a long think.' },
        { do: 'calls', g: 'red', why: 'You pay 15 more and will probably face another bet on the turn, and only five cards in the deck turn your pair into something better.' },
        { do: 'raises to 50', g: 'blue', why: 'A player who raised with a king seldom folds it, so you put many more chips in while you are behind.' },
      ] },
      { kind: 'choice', ask: 'You are about to bet. Which turn cards should make you stop?', hole: ['Jc', 'Jd'], board: ['9s', '5h', '2c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
        { label: 'An ace, a king or a queen', right: true, why: 'Somebody who calls your bet may be holding one of these cards and waiting to pair it, and when that happens your jacks are beaten.' },
        { label: 'A 9, a 5 or a 2', why: 'A second 9 or 5 can give them three of a kind, but fewer of those cards are left than aces, kings and queens, and a second 2 rarely helps anybody.' },
        { label: 'None, because jacks are strong', why: 'Jacks are strong on this flop, but any ace, king or queen that they hold turns into a better pair when it arrives.' },
      ] },
    ],
    tryIt: 'The next time you want to bet a flop, first name to yourself two turn cards that would make you stop.',
  },
];
