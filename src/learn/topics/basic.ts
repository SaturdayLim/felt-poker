/* Basic strategy: the mistakes of new players and of players who play for fun, and the plain meaning of each action. */
import type { Lesson } from '../lessons';

export const BASIC: Lesson[] = [
  {
    id: 'mistakes', title: 'Five common mistakes', idea: 'Most chips are lost through small habits. Fix these five first.',
    points: [
      'Too many hands. Fold most of them before the flop.',
      'Calls to "see it". Curiosity costs as much as a bad call, because it is one.',
      'Calls where a raise is right. A raise can win at once. A call cannot.',
      'Bluffs against a player who never folds.',
      'Too much love for one pair. When a quiet player raises, one pair is often behind.',
    ],
    spots: [
      { kind: 'choice', ask: 'You folded three hands in a row and you are bored. You get 9-4 of two suits. What do you do?', options: [
        { label: 'Fold again', right: true, why: 'The cards do not know that you waited. A weak hand stays weak.' },
        { label: 'Play it, to join in', why: 'This is the most common mistake at a home table. It costs a little each time, and a lot over a night.' },
        { label: 'Raise, to surprise them', why: 'One surprise can work. As a habit it loses chips.' },
      ] },
      { kind: 'choice', ask: 'It is the river, and you are sure that you are beaten. The call is 10 chips. What do you do?', options: [
        { label: 'Call, to see the cards', why: 'You pay 10 chips for a look. Keep them for a hand that can win.' },
        { label: 'Call, because the pot is big', why: 'A big pot helps only when you win it often enough. You are sure that you do not.' },
        { label: 'Fold', right: true, why: 'You save 10 chips. Folds like this one decide a night.' },
      ] },
    ],
    tryIt: 'Pick the mistake that you make most. Watch for that one only, for one night.',
  },
  {
    id: 'position', title: 'Act last', idea: 'The later you act, the more you know. Play more hands from the late seats.',
    points: [
      'The button (BTN) acts last on the flop, the turn and the river.',
      'UTG acts first before the flop, with the whole table still to come. Play only strong hands there.',
      'The SB acts first after the flop. It is the hardest seat.',
    ],
    figure: 'seats',
    spots: [
      { kind: 'choice', ask: 'Which seat acts last on the river?', seats: ['BTN'], options: [
        { label: 'UTG', why: 'UTG acts third after the flop, after the SB and the BB.' },
        { label: 'BB', why: 'The BB acts last before the flop. After the flop it acts second.' },
        { label: 'BTN', right: true, why: 'The button sees what every other player does before it acts.' },
      ] },
      { kind: 'hand', ask: 'You are first to act. What do you do?', pos: 'UTG', hole: ['Ad', '9c'], acts: [[]], options: [
        { do: 'raises to 6', g: 'red', why: 'Five players act after you. When one of them calls or raises, an A with a small kicker is often behind.' },
        { do: 'calls', g: 'blue', why: 'A call costs little, but you act early for the whole hand with a weak kicker.' },
        { do: 'folds', g: 'green', why: 'A-9 is too weak with five players still to act.' },
      ] },
      { kind: 'hand', ask: 'Same cards, new seat. What do you do?', pos: 'BTN', hole: ['Ad', '9c'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
        { do: 'raises to 6', g: 'green', why: 'Only the SB and the BB are left, and you act after them on every later street. A-9 is ahead of most hands they hold.' },
        { do: 'calls', g: 'blue', why: 'A call lets the BB see the flop for free. A raise can win the blinds at once.' },
        { do: 'folds', g: 'blue', why: 'Too careful. With two players left, A-9 is a good hand.' },
      ] },
    ],
    tryIt: 'Before you look at your cards, count the players who act after you.',
  },
  {
    id: 'starting', title: 'Hands to play', idea: 'Most hands are folds. Your seat decides how many you can play.',
    points: [
      'Pairs from 7-7 up, A-K and A-Q are good in all seats. From UTG, a fold with 7-7, 8-8 or 9-9 is fine too.',
      'Suited cards (one suit) can make a flush. Connected cards (8-7) can make a straight.',
      'One high card with a low card of another suit, such as K-7, looks good and loses chips.',
    ],
    figure: 'opens',
    spots: [
      { kind: 'hand', ask: 'One player folds. What do you do?', pos: 'HJ', hole: ['8s', '8d'], acts: [['UTG folds']], options: [
        { do: 'folds', g: 'blue', why: 'Too careful. A pair of 8s is ahead of most hands behind you.' },
        { do: 'raises to 6', g: 'green', why: 'A middle pair is good enough to raise from the middle. You can win the blinds, or hit a third 8.' },
        { do: 'calls', g: 'blue', why: 'A call invites the players behind you to join, and more players make a pair of 8s weaker.' },
      ] },
      { kind: 'hand', ask: 'You are first to act. What do you do?', pos: 'UTG', hole: ['Qh', 'Jc'], acts: [[]], options: [
        { do: 'raises to 6', g: 'red', why: 'Q-J looks strong, but A-Q, K-Q and A-J call you and are ahead. Raise it from a later seat.' },
        { do: 'folds', g: 'green', why: 'From the first seat, Q-J of two suits meets too many better hands.' },
      ] },
      { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'CO', hole: ['Kd', '7c'], acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'calls', g: 'blue', why: 'The price is small, but you make a pair of kings with a weak kicker and pay off a better king.' },
        { do: 'folds', g: 'green', why: 'One high card is not enough. The 7 gives no straight, no flush and a weak kicker.' },
        { do: 'raises to 6', g: 'red', why: 'K-7 of two suits is too weak, even from a late seat.' },
      ] },
    ],
    tryIt: 'Count your hands for one round of the table. Two or three hands out of ten is a good start.',
  },
  {
    id: 'open', title: 'Raise first', idea: 'First to enter the pot? Raise to 3 BB (6 chips), or fold.',
    points: [
      'A raise can win the blinds at once. A call never can.',
      'A call of only the BB is a limp. It tells the table that your hand is not strong.',
      'Limpers before you? Add 1 BB for each one. With two limpers, raise to 10.',
      'Use the same size with all your hands, so the size tells nothing.',
    ],
    example: { hole: ['As', 'Tc'], text: 'You are in the CO and all players before you fold. Raise to 6. If the BTN and the blinds fold, you win 3 chips with no flop.' },
    spots: [
      { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'CO', hole: ['Ah', 'Th'], acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'calls', g: 'blue', why: 'A limp cannot win the blinds, and it lets weak hands in for a small price.' },
        { do: 'raises to 20', g: 'blue', why: 'A raise is right, but 20 chips risk a lot to win 3. Only very strong hands call.' },
        { do: 'raises to 6', g: 'green', why: '3 BB is enough to make weak hands fold, and it risks little.' },
      ] },
      { kind: 'hand', ask: 'Two players limp. What do you do?', pos: 'BTN', hole: ['Ac', 'Qd'], acts: [['UTG calls', 'HJ calls', 'CO folds']], options: [
        { do: 'raises to 10', g: 'green', why: '3 BB plus 1 BB for each limper. Your hand is ahead of theirs, so make them pay to see the flop.' },
        { do: 'raises to 4', g: 'blue', why: 'Too small. Both limpers call 2 more chips with all their hands.' },
        { do: 'calls', g: 'blue', why: 'Too passive. You are ahead now, and up to five players would see the flop.' },
      ] },
    ],
    tryIt: 'For one whole game, do not limp when you are first to enter. Raise or fold.',
  },
  {
    id: 'facing', title: 'Facing a raise', idea: 'A raise says "I am strong". You need a better hand to call it than to make it.',
    points: [
      'Raise back (3-bet) with your best hands: Q-Q, K-K, A-A and A-K. About 3 times the raise is a good size.',
      'Call with pairs when you can win a big pot later. You hit a third card on about 1 flop in 8.',
      'Fold hands such as K-10 and A-9 of two suits. The raiser often holds the same high card with a better kicker.',
      'In the BB you have 2 chips in already, so you can call a small raise with more hands.',
    ],
    spots: [
      { kind: 'hand', ask: 'The CO raises. What do you do?', pos: 'BTN', hole: ['Kh', 'Kc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], options: [
        { do: 'calls', g: 'green', why: 'A call is fine and hides your hand. A raise is better: weaker hands pay more, and fewer players see the flop.' },
        { do: 'folds', g: 'blue', why: 'Only A-A is ahead of you before the flop.' },
        { do: 'raises to 18', g: 'green', why: 'The best play. You are ahead, so make the pot bigger now. 18 is 3 times the raise.' },
      ] },
      { kind: 'hand', ask: 'The first player raises. What do you do?', pos: 'BTN', hole: ['Kd', 'Ts'], acts: [['UTG raises to 6', 'HJ folds', 'CO folds']], options: [
        { do: 'folds', g: 'green', why: 'A raise from the first seat shows a strong hand. Against A-K or K-Q your king does not help you.' },
        { do: 'calls', g: 'red', why: 'You pay 6 chips to be behind most of the hands that raise from the first seat.' },
      ] },
      { kind: 'hand', ask: 'The CO raises. What do you do?', pos: 'BTN', hole: ['6s', '6h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], options: [
        { do: 'folds', g: 'blue', why: 'Too careful at this price. A third 6 on the flop can win a big pot.' },
        { do: 'calls', g: 'green', why: 'You act last and the price is fair. No third 6 and a high flop? Let the hand go.' },
      ] },
      { kind: 'hand', ask: 'The BTN makes a small raise. What do you do?', pos: 'BB', hole: ['Td', '8d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 5', 'SB folds']], options: [
        { do: 'calls', g: 'green', why: 'You pay 3 for a pot of 11 after your call: 27%. A raise from the button is often a medium hand, and yours can make a straight or a flush.' },
        { do: 'folds', g: 'blue', why: 'Too careful. Your 2 chips are in already, so the price is low.' },
      ] },
    ],
    tryIt: 'When a player raises, ask which seat it came from. Trust a raise from UTG more than one from the BTN.',
  },
  {
    id: 'blinds', title: 'Play the blinds', idea: 'The BB gets a good price to call. The SB pays more and acts first, so it folds more.',
    points: [
      'In the BB, your 2 chips count. A raise to 6 costs you 4 more.',
      'In the SB, the same raise costs 5 more, and the BB can still raise behind you.',
      'After the flop, both blinds act before all the other players. That makes medium hands hard to play.',
      'No raise, and you are in the BB? You can check for free, or raise a strong hand.',
    ],
    example: { hole: ['9s', '7s'], text: 'You are in the SB and two players limp. One more chip lets you see a flop in a pot of 8. At this price, call.' },
    spots: [
      { kind: 'hand', ask: 'You are in the SB and the CO raises. What do you do?', pos: 'SB', hole: ['Kd', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds']], options: [
        { do: 'calls', g: 'red', why: 'You pay 5 for a pot of 14 after your call: 36%. You also act first on every later street.' },
        { do: 'folds', g: 'green', why: 'A-J, A-K and K-Q are all ahead of you, and the seat is bad. Lose 1 chip and wait.' },
      ] },
      { kind: 'hand', ask: 'The same cards and the same raise, but now you are in the BB. What do you do?', pos: 'BB', hole: ['Kd', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds']], options: [
        { do: 'folds', g: 'blue', why: 'Too careful. You are the last to act, so your call buys the flop for sure.' },
        { do: 'calls', g: 'green', why: 'You pay 4 for a pot of 13 after your call: 31%. The price is lower, and no player can raise behind you.' },
      ] },
      { kind: 'hand', ask: 'Two players limp and the SB folds. What do you do?', pos: 'BB', hole: ['As', 'Qd'], acts: [['UTG calls', 'HJ calls', 'CO folds', 'BTN folds', 'SB folds']], options: [
        { do: 'raises to 10', g: 'green', why: 'The best play. A-Q is ahead of hands that limp, so make them pay. 3 BB plus 1 BB for each limper is 10.' },
        { do: 'checks', g: 'green', why: 'A free flop is fine and hides your hand. A raise wins more, because you are ahead now.' },
        { do: 'raises to 4', g: 'blue', why: 'Too small. Both limpers call 2 more chips with all their hands.' },
      ] },
    ],
    tryIt: 'In each blind, say how many more chips the call costs you. Then look at your cards.',
  },
  {
    id: 'actions', title: 'What an action says', idea: 'Each action tells a story. Start with its plain meaning, then look for a reason to doubt it.',
    points: [
      'A check: most often a weak or medium hand.',
      'A call: a hand with some value, or a draw. Very strong hands often raise.',
      'A raise: strength. A raise on the turn or the river: much strength.',
      'A big bet at a friendly table is a good hand more often than a bluff.',
      'A player who checks two streets in a row often folds to a bet.',
    ],
    spots: [
      { kind: 'choice', ask: 'A quiet player calls on the flop, then raises on the turn. What is the plain meaning?', options: [
        { label: 'A draw', why: 'A quiet player mostly calls with a draw, to see the next card for less.' },
        { label: 'A very strong hand', right: true, why: 'Quiet players do not raise late without a reason. One pair is seldom good here.' },
        { label: 'A bored player', why: 'It can be, but do not pay to find out.' },
      ] },
      { kind: 'choice', ask: 'A player checks the flop and checks the turn. What is the plain meaning?', options: [
        { label: 'A weak or medium hand', right: true, why: 'A strong hand wants chips in the pot. Two checks put in none.' },
        { label: 'A very strong hand', why: 'It happens, but not often. A trap for two streets wins few chips.' },
        { label: 'It says nothing', why: 'Each action rules out some hands. Two checks rule out most strong ones.' },
      ] },
    ],
    tryIt: 'For one round, say the plain meaning of each action to yourself.',
  },
  {
    id: 'board', title: 'Read the board', idea: 'Look at what the board gives the other players, not only you.',
    points: [
      'A dry board has few draws, for example K-7-2 of three suits. The best hand now is often the best hand later.',
      'A wet board has two or three cards of one suit, or cards close together, for example J-10-6 with two hearts.',
      'On a wet board, bet more. Players with draws must pay to see the next card.',
      'Read the board again after the turn and the river. One card can change it.',
    ],
    example: { board: ['Jh', 'Th', '6c'], text: 'Two hearts: a flush can come. J and 10 together: Q-9, K-Q and 9-8 can make a straight. This board is wet.' },
    spots: [
      { kind: 'choice', ask: 'Is this board wet or dry?', board: ['Kc', '7d', '2s'], options: [
        { label: 'Wet', why: 'Three suits, and the cards are far apart. No player has four cards to a flush or a straight.' },
        { label: 'Dry', right: true, why: 'Three suits and three cards far apart. Few hands can improve much.' },
      ] },
      { kind: 'choice', ask: 'You have A-A. Which turn card helps the other players the most?', board: ['9h', '8h', '3c'], options: [
        { label: 'Jh', right: true, why: 'It completes the flush. It also gives Q-10 and 10-7 a straight.' },
        { label: '2d', why: 'This card changes very little. Bet again.' },
        { label: 'Kc', why: 'It can give a player a pair of kings. Your aces still beat that.' },
      ] },
      { kind: 'choice', ask: 'The board shows a pair. Which strong hand is now possible?', board: ['Qd', 'Qs', '6h'], options: [
        { label: 'A straight', why: 'A straight needs three cards close together on the board. Q and 6 are too far apart.' },
        { label: 'A flush', why: 'A flush needs three cards of one suit on the board.' },
        { label: 'A full house', right: true, why: 'With a pair on the board, 6-6 or Q-6 makes a full house. Take care when a quiet player raises.' },
      ] },
    ],
    tryIt: 'Before you look at your cards again, name one hand that loves the flop.',
  },
  {
    id: 'value', title: 'Bet your good hands', idea: 'When worse hands can call, bet. Most of your winnings come from this.',
    points: [
      'This is a value bet. Ask: which worse hands call?',
      'Dry board: bet about a third of the pot. Few cards can hurt you.',
      'Wet board: bet a half to three quarters. Draws must pay.',
      'Only better hands would call? Then check.',
    ],
    example: { hole: ['Ac', 'Js'], board: ['Jd', '9d', '4c'], text: 'The pot is 13. Bet 8. A worse jack, a 9 and a flush draw can all call, and each one is behind you.' },
    spots: [
      { kind: 'hand', ask: 'The BB checks to you. What do you do?', pos: 'CO', hole: ['Ah', 'Kd'], board: ['Kc', '7d', '2s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'Too passive. A worse king or a pair of 7s calls a bet now.' },
        { do: 'bets 5', g: 'green', why: 'About a third of the pot. The board is dry, so a small bet gets calls from worse hands.' },
        { do: 'bets 26', g: 'blue', why: 'Twice the pot makes all worse hands fold. Only a better hand calls.' },
      ] },
      { kind: 'hand', ask: 'The BB checks to you. What do you do?', pos: 'CO', hole: ['As', 'Qd'], board: ['Qh', 'Jh', '5c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
        { do: 'bets 8', g: 'green', why: 'About 60% of the pot. Two hearts and Q-J give many draws, and this size makes them pay.' },
        { do: 'bets 2', g: 'blue', why: 'Too small. A flush draw pays 2 chips for a chance at a pot of 17.' },
        { do: 'checks', g: 'blue', why: 'A check gives a free card to the draws, and you are ahead now.' },
      ] },
      { kind: 'hand', ask: 'It is the river. The BB checks to you. What do you do?', pos: 'BTN', hole: ['9s', '8s'], board: ['Kd', '9c', '4h', '2d', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'bets 8', g: 'blue', why: 'A king or a jack calls and beats you. Hands worse than a pair of 9s fold.' },
        { do: 'checks', g: 'green', why: 'A pair of 9s can win the showdown for free. A bet gets calls only from better hands.' },
      ] },
    ],
    tryIt: 'Before each bet, name one worse hand that calls. No answer? Check.',
  },
  {
    id: 'letgo', title: 'Let it go', idea: 'A fold saves chips. The chips in the pot are not yours any more.',
    points: [
      'A weak pair against a big bet: fold. It beats only bluffs.',
      'A-K that misses the flop is only a high card. Fold it to a bet from a crowd.',
      'Do not call because you have put chips in. Look only at the price now and your chance now.',
    ],
    example: { hole: ['9c', '9s'], board: ['Ah', 'Kd', '4s'], text: 'Before the flop, 9-9 was good. Now every A and every K beats it, and only the two other 9s can help you. The hand changed, so the plan changes.' },
    spots: [
      { kind: 'hand', ask: 'The CO bets 10 into a pot of 15. What do you do?', pos: 'BTN', hole: ['8s', '8d'], board: ['Kc', 'Qh', '5d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10']], options: [
        { do: 'folds', g: 'green', why: 'The board fits the hands that raise: A-K, A-Q, K-Q. Only the two other 8s can help you. Save the 10 chips.' },
        { do: 'calls', g: 'red', why: 'You beat only a bluff, and a second bet may come on the turn.' },
        { do: 'raises to 30', g: 'blue', why: 'A raise makes the bluffs fold and gets calls from the hands that beat you.' },
      ] },
      { kind: 'hand', ask: 'Four players see the flop and the HJ bets. What do you do?', pos: 'CO', hole: ['Ah', 'Kc'], board: ['9d', '8s', '6d'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ bets 25']], options: [
        { do: 'calls', g: 'red', why: 'You have no pair and no draw. The board fits the hands that called you: pairs, straights and draws.' },
        { do: 'folds', g: 'green', why: 'A-K missed, and three players are in. A strong start does not mean a strong hand now.' },
      ] },
    ],
    tryIt: 'Make one good fold at your next game, and be happy with it.',
  },
];
