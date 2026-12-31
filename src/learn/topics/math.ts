/* Math: odds, bets, ranges and stats, as complete as a home player can use. The exact figures are held by lessons.test.ts. */
import type { Lesson } from '../lessons';

export const MATH: Lesson[] = [
  {
    id: 'chance', part: 'Odds', title: 'Percent and odds', idea: 'Odds and percent are two ways to say the same thing, and it helps to be able to switch between them.',
    points: [
      'If the odds are 4 to 1 against you, you miss 4 times for each time you hit. That makes 1 in 5, or 20%.',
      'To turn odds into percent, add the two numbers and divide 1 by the total. For 3 to 1 that is 1 / 4 = 25%.',
      'It works the other way too: 33% is 1 in 3, so the odds are 2 to 1 against you.',
      'Learn these four by heart: 1 to 1 is 50%, 2 to 1 is 33%, 3 to 1 is 25% and 4 to 1 is 20%.',
    ],
    spots: [
      { kind: 'choice', ask: 'The odds are 3 to 1 against you. How often do you win?', bars: [{ label: 'You win', v: 0.25, tone: 'good' }, { label: 'You lose', v: 0.75 }], options: [
        { label: '25%', right: true, why: 'You lose 3 times and win once, which makes 4 in total. 1 / 4 = 25%.' },
        { label: '33%', why: 'That would be 1 in 3. You have to add both numbers first, and 3 + 1 = 4.' },
        { label: '75%', why: 'This is how often you lose.' },
      ] },
      { kind: 'choice', ask: 'You win 20% of the time. What are the odds against you?', bars: [{ label: 'You win', v: 0.2, tone: 'good' }, { label: 'You lose', v: 0.8 }], options: [
        { label: '5 to 1', why: '5 to 1 is 1 in 6, which is about 17%.' },
        { label: '4 to 1', right: true, why: '20% is 1 in 5, so you miss 4 times for each hit.' },
        { label: '2 to 1', why: '2 to 1 is 1 in 3, or 33%.' },
      ] },
    ],
    tryIt: 'Each time you hear a chance, say it both ways, for example "25%, so 3 to 1".',
  },
  {
    id: 'often', part: 'Odds', title: 'How often it happens', idea: 'Good hands come less often than most players think. Once you know the figures, you stop waiting for a miracle.',
    points: [
      'You get a pocket pair 1 time in 17, and A-A only 1 time in 221.',
      'With two different cards, you pair at least one of them on about 1 flop in 3.',
      'With a pocket pair, a third one comes on about 1 flop in 8.',
      'With two cards of one suit, you get a flush draw on 1 flop in 9.',
    ],
    figure: 'often',
    spots: [
      { kind: 'choice', ask: 'You hold A-K. How often does the flop bring an ace or a king?', bars: [{ label: 'An ace or a king comes', v: 0.32, tone: 'good' }, { label: 'It misses', v: 0.68 }], options: [
        { label: 'About 1 time in 2', why: 'It feels like that, but the flop misses you more often than it helps.' },
        { label: 'About 1 time in 3', right: true, why: 'You hit 32% of the time. A-K therefore misses 2 flops in 3, and you need a plan for those.' },
        { label: 'About 1 time in 10', why: 'You are guessing too low, because six cards in the deck help you and three of them get a chance to come.' },
      ] },
      { kind: 'choice', ask: 'You hold 6-6. How often does a third 6 come on the flop?', bars: [{ label: 'A third 6 comes', v: 0.12, tone: 'good' }, { label: 'It does not', v: 0.88 }], options: [
        { label: 'About 1 time in 8', right: true, why: 'You hit 12% of the time. When you do not, you are left with a small pair that you often have to fold.' },
        { label: 'About 1 time in 3', why: 'That is how often you pair one of two different cards.' },
        { label: 'About 1 time in 20', why: 'Two 6s are left and three cards come, so you hit more often than this.' },
      ] },
    ],
    tryIt: 'When a flop misses you, remember that this happens 2 times out of 3.',
  },
  {
    id: 'price', part: 'Odds', title: 'Count your outs', idea: 'To decide on a call with a draw, compare how often you will hit with what the call costs.',
    points: [
      'Your outs are the cards that complete your hand. A flush draw has 9, and a straight draw that is open on both ends has 8.',
      'Multiply your outs by 2 to get your chance on the next card as a percentage. For a flush draw, 9 x 2 = 18%.',
      'The price is your call divided by the pot after your call. If you call 5 to win 25, that is 5 / 30 = 17%.',
      'Call when your chance is about as high as the price, or higher, and fold when it is much lower.',
    ],
    example: { hole: ['6s', '5s'], board: ['Ks', '9s', '3d'], text: 'There are 13 spades in the deck and you can see 4 of them, so 9 are left. With 9 outs you hit about 18% of the time on the next card.' },
    spots: [
      { kind: 'choice', ask: 'Which cards complete your straight?', hole: ['Jc', 'Ts'], board: ['9d', '8h', '2c'], options: [
        { label: 'Four queens: 4 outs', why: 'The queens do work, but a 7 gives you 7-8-9-10-J as well.' },
        { label: 'Four queens and four 7s: 8 outs', right: true, why: 'A queen gives you 8 to Q and a 7 gives you 7 to J. That makes 8 outs, so you have about 16% on the next card.' },
        { label: 'All J, 10, Q and 7: 14 outs', why: 'A jack or a 10 gives you a pair, which does not complete the straight.' },
      ] },
      { kind: 'hand', ask: 'The CO bets 5. What do you do?', pos: 'BTN', hole: ['8h', '7h'], board: ['Kh', '2h', '4c'], acts: [['UTG folds', 'HJ calls', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds', 'HJ calls'], ['HJ checks', 'CO bets 5']], options: [
        { do: 'folds', g: 'blue', why: 'Your 9 outs give you about 18%, and that is more than the price.' },
        { do: 'calls', g: 'green', why: 'You pay 5 into a pot that becomes 31, so you need to win 16% of the time. Your 9 outs give you about 18%, which is enough.' },
      ] },
      { kind: 'hand', ask: 'It is the turn. The CO bets the size of the pot. What do you do?', pos: 'BTN', hole: ['8h', '7h'], board: ['Kh', '2h', '4c', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN checks'], ['CO bets 15']], options: [
        { do: 'calls', g: 'red', why: 'You pay 15 into a pot that becomes 45, so you need to win 33% of the time. You only hit about 18%.' },
        { do: 'folds', g: 'green', why: 'You would need 33% and you have about 18%, so this draw is too expensive at this price.' },
      ] },
    ],
    tryIt: 'When you have a draw, count the outs and double them before you call.',
  },
  {
    id: 'twofour', part: 'Odds', title: 'Two cards to come', idea: 'On the flop there are two cards still to come, so outs x 4 tells you how often you will hit by the river.',
    points: [
      'Use outs x 2 when one card is still to come, and outs x 4 when there are two.',
      'A flush draw gives 9 x 4 = 36%, and the exact figure is 35%.',
      'A straight draw that is open on both ends gives 8 x 4 = 32%, while one with a gap in the middle gives 4 x 4 = 16%.',
      'Outs x 4 is only right when one call shows you both cards, as with an all-in. If you may have to pay again on the turn, use x 2.',
      'With 12 outs or more, x 4 says too much. For example, 15 outs hit 54% of the time and not 60%.',
    ],
    spots: [
      { kind: 'choice', ask: 'You have a flush draw on the flop and call an all-in. How often do you hit by the river?', bars: [{ label: 'You hit', v: 0.35, tone: 'good' }, { label: 'You miss', v: 0.65 }], options: [
        { label: 'About 18%', why: 'This is your chance for one card, but you will see two.' },
        { label: 'About 35%', right: true, why: '9 outs x 4 = 36%, and the exact figure is 35%.' },
        { label: 'About 50%', why: 'You would need about 14 outs for that.' },
      ] },
      { kind: 'choice', ask: 'You have 8 outs on the flop. A player bets and has many chips left. Which rule fits?', bars: [{ label: 'The next card (x 2)', v: 0.17, tone: 'good' }, { label: 'Both cards (x 4)', v: 0.315 }], options: [
        { label: 'Outs x 2', right: true, why: 'You may have to pay again on the turn, so this call buys you only the next card.' },
        { label: 'Outs x 4', why: 'You could use this if one call bought you both cards, but here a second bet can still come.' },
      ] },
    ],
    tryIt: 'When you have a draw on the flop, work out both figures, outs x 2 and outs x 4.',
  },
  {
    id: 'dirty', part: 'Odds', since: '1.29.0', title: 'Outs that do not count', idea: 'Some outs are dirty, which means the card helps you but can give another player a better hand, so count them for half or not at all.',
    points: [
      'A card for your straight that is also the third of a suit on the board may give somebody a flush, so take it off when several players are in.',
      'A low flush draw can lose to a higher flush, although against one player you can mostly still count all 9 outs.',
      'An ace with a small kicker can lose when it pairs, so count those 3 outs as about 2 against one player and 1 against two.',
      'Take off the dirty outs before you multiply, since 6 outs give 12% on the next card while 8 give 16%.',
    ],
    example: { hole: ['Ad', '4d'], board: ['Jd', '8s', '3d'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 8', 'BTN calls']] }, text: 'Your 9 diamonds are good, since no other flush can have the ace. The 3 other aces are dirty because somebody may hold an ace with a bigger kicker, so with two players in you count them as 1. That gives you 10 outs, or about 20%, and you need 19% to call.' },
    spots: [
      { kind: 'choice', ask: 'The BB bets 10 and the HJ calls. What do you do?', hole: ['Kd', 'Js'], board: ['Tc', '9h', '4s', '2d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ checks', 'BTN checks'], ['BB bets 10', 'HJ calls']] }, options: [
        { label: 'Call with 10 outs', why: 'The 4 queens are fine, but a king or a jack only gives you one pair, and on this board two players who put chips in can often beat that.' },
        { label: 'Fold', right: true, why: 'You pay 10 into a pot that becomes 49, so you need 20%. Count the 4 queens in full and the 6 kings and jacks for half, which makes 7 outs or about 14%.' },
        { label: 'Raise', why: 'You have no pair yet, and two players have just shown that they like their cards.' },
      ] },
      { kind: 'choice', ask: 'How many outs do you count for your straight?', hole: ['9s', '8d'], board: ['7h', '6h', 'Kc', '2d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ checks', 'CO checks', 'BTN checks'], ['BB bets 12', 'HJ calls', 'CO calls']] }, options: [
        { label: '8 outs: each 10 and 5', why: 'The 10 of hearts and the 5 of hearts put a third heart on the board, and with three other players betting or calling somebody may well have two hearts.' },
        { label: '14 outs: add each 9 and 8', why: 'A 9 or an 8 only gives you one pair, which is very unlikely to win against three players on this board.' },
        { label: '6 outs: no hearts', right: true, why: 'Take off the two hearts, which leaves 6 outs or about 12% on the river. Against only one player you could mostly count all 8.' },
      ] },
      { kind: 'hand', ask: 'The BB bets 3. What do you do?', pos: 'BTN', hole: ['5h', '4h'], board: ['Kh', '9h', '2c', 'Js'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB bets 3']], options: [
        { do: 'folds', g: 'blue', why: 'A higher flush is possible, but one player seldom has it, so throwing away all 9 outs is far too careful.' },
        { do: 'calls', g: 'green', why: 'You pay 3 into a pot that becomes 19, so you need 16%, and your 9 outs give about 18%. Against one player and a small bet you can count all of them, although you should slow down if a big raise comes after you hit.' },
      ] },
    ],
    tryIt: 'When you count your outs, ask for each card what it could give the other players.',
  },
  {
    id: 'matchups', part: 'Odds', title: 'Hand against hand', idea: 'Before the flop, hardly any hand is safe and hardly any is hopeless. Four match-ups cover most of what you will see.',
    points: [
      'A big pair against a small one, such as K-K against 8-8, wins about 80 to 20.',
      'A pair against two higher cards, such as 8-8 against A-K, is close: about 55 to 45.',
      'When both hands have the same high card, such as A-K against A-Q, the better kicker wins about 75 to 25.',
      'Two higher cards against two lower ones, such as A-K against J-10, win about 60 to 40.',
    ],
    spots: [
      { kind: 'choice', ask: '8-8 against A-K, and both are all-in before the flop. Which hand wins more often?', bars: [{ label: '8-8 wins', v: 0.55, tone: 'good' }, { label: 'A-K wins', v: 0.45 }], options: [
        { label: '8-8, by a little', right: true, why: 'You win about 55% of the time, because A-K has to pair and does so a little less than half of the time.' },
        { label: 'A-K, by a lot', why: 'A-K looks better, but for now it is only a high card.' },
        { label: '8-8, by a lot', why: 'Six cards help A-K and five cards are still to come, so it is closer than it looks.' },
      ] },
      { kind: 'choice', ask: 'You hold A-Q. Which hand do you want to meet least?', bars: [{ label: 'Against J-J', v: 0.45 }, { label: 'Against K-J', v: 0.6 }, { label: 'Against A-K', v: 0.26, tone: 'bad' }], options: [
        { label: 'J-J', why: 'You win about 45% of the time against J-J, so that is close.' },
        { label: 'K-J', why: 'You are ahead of K-J and win about 60% of the time.' },
        { label: 'A-K', right: true, why: 'You win only about 1 time in 4. Even an ace on the flop helps A-K more than it helps you.' },
      ] },
    ],
    tryIt: 'When two players are all-in before the flop, name the match-up and the figure before the cards come.',
  },
  {
    id: 'implied', part: 'Odds', title: 'Chips still to come', idea: 'You can call at a bad price if you expect to win many more chips after you hit.',
    points: [
      'The price only counts what is in the pot now, but when you hit, you also win the bets that come later.',
      'Small pairs depend on this. A third card comes only 1 time in 8, so you have to win far more than 8 times what you paid.',
      'For that you need many chips on both sides, and a player who has a hand that is too good to fold.',
      'You earn less when everybody can see your draw. If a fourth heart comes on the board, the betting usually stops.',
      'It can also cost you, because a small flush or a low straight sometimes loses a big pot to a better one.',
    ],
    spots: [
      { kind: 'choice', ask: 'You hold 5-5 and a player raises to 6. You both have 200 chips. What makes the call good?', bars: [{ label: 'A third 5 on the flop', v: 0.12, tone: 'good' }], options: [
        { label: '5-5 is ahead of most raises', why: 'Higher cards come on most flops, so you will rarely know if your 5s are still ahead.' },
        { label: 'The price alone is good enough', why: 'You hit 1 time in 8, and the pot is too small right now to pay for the other 7.' },
        { label: 'A set can win a big part of 200 chips', right: true, why: 'You pay 6 to win a big pot 1 time in 8, so it is the chips that are still behind that make this a good call.' },
      ] },
      { kind: 'choice', ask: 'The same 5-5, but the raiser has only 20 chips. What changes?', sum: [['Your call', 6], ['Their chips left', 14]], options: [
        { label: 'There is too little to win after a set', right: true, why: 'You would pay 6 to win about 20 more, and that happens only 1 time in 8.' },
        { label: 'Nothing', why: 'You have the same cards, but the chips that you can win from this player are ten times fewer.' },
        { label: 'The call gets better', why: 'A small stack is good to go all-in against, but there is too little in it to pay for a draw.' },
      ] },
    ],
    tryIt: 'Before you call with a small pair, look at how many chips the raiser has left.',
  },
  {
    id: 'allin', part: 'Bets and stacks', title: 'All-in', idea: 'After an all-in there are no more choices, so call one when you expect to be ahead and not because you hope to get lucky.',
    points: [
      'You can lose only the chips that you have. If that is 20, you play for 20 from each of the others, and anything above it goes into a side pot between them.',
      'When a player goes all-in for many chips before the flop, it is most often a big pair or A-K.',
      'A player with few chips takes more chances, so you can call that all-in with more hands.',
    ],
    spots: [
      { kind: 'choice', ask: 'You have 20 chips and go all-in. A player with 300 chips calls. How many chips can you lose?', sum: [['You can lose', 20], ['Their chips', 300]], options: [
        { label: '300', why: 'The other player can only match your 20.' },
        { label: '20', right: true, why: 'Both of you play for the smaller stack, which is yours. The rest of the 300 stays where it is.' },
      ] },
      { kind: 'hand', ask: 'UTG is all-in for 80 chips. What do you do?', pos: 'BTN', hole: ['Kd', 'Qs'], acts: [['UTG is all-in for 80', 'HJ folds', 'CO folds']], stacks: { UTG: 80, BTN: 200 }, options: [
        { do: 'calls', g: 'red', why: 'A-A, K-K, Q-Q, A-K and A-Q are all ahead of you, and it costs you 80 chips to find out.' },
        { do: 'folds', g: 'green', why: 'K-Q is good enough for a first raise, but not for a call of 80 chips. Wait for a hand that is ahead.' },
      ] },
      { kind: 'hand', ask: 'A short player is all-in for 12. What do you do?', pos: 'BB', hole: ['Js', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO is all-in for 12', 'BTN folds', 'SB folds']], stacks: { CO: 12, BB: 200 }, options: [
        { do: 'folds', g: 'blue', why: 'A player with only 12 chips goes all-in with many hands that are worse than yours.' },
        { do: 'calls', g: 'green', why: 'You add 10 into a pot that becomes 25, and J-J is ahead of most hands that a player with so few chips would play.' },
      ] },
    ],
    tryIt: 'Before you call an all-in, name two hands that you beat and that would play this way.',
  },
  {
    id: 'stacks', part: 'Bets and stacks', title: 'Few chips or many', idea: 'Count your stack in BB, because it tells you which hands to play and how to play them.',
    points: [
      'Divide your chips by the BB, so 40 chips is 20 BB.',
      'You can win or lose only the smaller of the two stacks. Players call that the effective stack.',
      'With about 5 BB or less, go all-in or fold. If you raised to 6, you would have too little left to fold later.',
      'When both of you have many chips, pairs and suited cards get better, because one big hand can win a whole stack.',
    ],
    example: { hole: ['6h', '6d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds']], stacks: { BTN: 8 } }, text: 'You have only 8 chips, which is 4 BB, so go all-in. You may win the blinds right away, and you will not have a hard choice to make on the flop.' },
    spots: [
      { kind: 'choice', ask: 'You have 200 chips. The only other player in the hand has 30. What is the most you can lose?', sum: [['You can lose', 30], ['You keep', 170]], options: [
        { label: '200', why: 'The other player can match only 30 of your chips.' },
        { label: '30', right: true, why: 'The smaller stack decides, so play this hand as if you both had 30 chips, which is 15 BB.' },
        { label: '230', why: 'You cannot lose more than you have, and in this hand you can lose even less.' },
      ] },
      { kind: 'hand', ask: 'You have 8 chips left. All players before you fold. What do you do?', pos: 'CO', hole: ['Ah', 'Td'], acts: [['UTG folds', 'HJ folds']], stacks: { CO: 8, BTN: 200, SB: 200, BB: 200 }, options: [
        { do: 'is all-in for 8', g: 'green', why: 'A-10 is strong enough when you have 4 BB. You win 3 chips when they all fold, and when somebody calls you get to see all five cards.' },
        { do: 'calls', g: 'blue', why: 'A limp costs you a quarter of your stack and cannot win the blinds.' },
        { do: 'folds', g: 'blue', why: 'The blinds take 3 chips from you in each round, and A-10 is better than most hands you will get before they do.' },
      ] },
      { kind: 'hand', ask: 'You have 8 chips left. All players before you fold. What do you do with this hand?', pos: 'CO', hole: ['Jh', '4d'], acts: [['UTG folds', 'HJ folds']], stacks: { CO: 8, BTN: 200, SB: 200, BB: 200 }, options: [
        { do: 'is all-in for 8', g: 'red', why: 'You are short of chips, but J-4 is still a weak hand, and whoever calls you will usually be ahead.' },
        { do: 'folds', g: 'green', why: 'You still have time to wait a few hands for an ace, a pair or two high cards.' },
      ] },
    ],
    tryIt: 'At the start of each hour, count your stack in BB.',
  },
  {
    id: 'spr', part: 'Bets and stacks', since: '1.29.0', title: 'Stack against pot (SPR)', idea: 'The smaller the stacks are next to the pot on the flop, the weaker the hand you can go all-in with.',
    points: [
      'Divide the smaller stack left on the flop by the pot. With 39 left and 13 in the pot you get 3, and players call this the SPR.',
      'At about 3 or less, an overpair or top pair with a strong second card is usually enough to go all-in against one player.',
      'Above about 10, keep the pot small with one pair, because whole stacks mostly go to sets, straights and flushes.',
      'In between, you can bet a good pair, but slow down if a quiet player raises.',
      'A raise and a re-raise before the flop shrink the SPR, which suits your big pairs.',
    ],
    example: { hole: ['5h', '5d'], board: ['Kd', '8s', '5c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10']], stacks: { CO: 200, BTN: 200 } }, text: 'You have 194 left and the pot was 15 on the flop, so the SPR is about 13. A set is the kind of hand that wants all those chips in, so raise to 30 now, because the pot has to start growing early if you want to win a whole stack from somebody with a king.' },
    spots: [
      { kind: 'hand', ask: 'You started with 40 chips and the BB goes all-in on the flop. What do you do?', pos: 'CO', hole: ['Qs', 'Qh'], board: ['9h', '6c', '2d'], stacks: { CO: 40, BB: 40 }, acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 7', 'BB is all-in for 34']], options: [
        { do: 'calls', g: 'green', why: 'The SPR was under 3 when the flop came, so your overpair is enough. The BB can have a 9 or a draw here, and you pay 27 into a pot that becomes 81, which means you need to win 33% of the time.' },
        { do: 'folds', g: 'blue', why: 'A set does beat you, but with so few chips behind you cannot wait for a better hand than this, and many of the hands that go all-in here are worse than yours.' },
      ] },
      { kind: 'choice', ask: 'You both started with 200 chips. What do you do on the turn?', hole: ['Qs', 'Qh'], board: ['9h', '6c', '2d', '3s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 7', 'BB raises to 24', 'CO calls'], ['BB bets 45']], stacks: { CO: 200, BB: 200 } }, options: [
        { label: 'Fold', right: true, why: 'With 40 chips you would play this pair for everything, but here there are far more chips behind. At most home tables a raise and then a big bet usually mean two pair or a set, so let your queens go.' },
        { label: 'Call', why: 'You pay 45 now and may face a bigger bet on the river. With an SPR of about 15 on the flop, one pair is seldom enough when the other player keeps putting in this many chips.' },
        { label: 'Go all-in', why: 'Your last 170 chips go in with one pair, although a raise and then a big bet have already told you that you are probably behind.' },
      ] },
      { kind: 'choice', ask: 'You started with 300 chips and the BB with 32. What is the SPR on this flop?', steps: ['You raise to 6.', 'The BB calls.', 'The others fold.', 'The pot is 13.'], options: [
        { label: 'About 23', why: 'That uses your own stack, but you can only win or lose what the BB has.' },
        { label: 'About 2', right: true, why: 'The BB has 26 left and 26 / 13 = 2, so a good pair is enough to play for those chips.' },
        { label: 'About 5', why: 'That compares the 32 chips with your raise of 6, while the SPR compares the chips left with the whole pot.' },
      ] },
    ],
    tryIt: 'When the flop comes, divide the smaller stack by the pot before you put in any chips.',
  },
  {
    id: 'foldmath', part: 'Bets and stacks', title: 'How often must a bluff work?', idea: 'Divide your bet by the pot after your bet, and you know how often a bluff has to work.',
    points: [
      'If you bet half the pot, say 5 into 10, that is 5 / 15 = 33%, so the bluff has to work 1 time in 3.',
      'If you bet the full pot, 10 into 10, that is 10 / 20 = 50%, or 1 time in 2.',
      'A small bluff needs fewer folds. With a third of the pot, 25% is enough.',
      'It also works the other way round: if you fold more often than this, the other player makes chips with each bluff against you.',
    ],
    figure: 'sizes',
    spots: [
      { kind: 'choice', ask: 'You bluff 20 into a pot of 20. How often must it work to pay for itself?', chips: { pot: 20, bet: 20 }, bars: [{ label: 'It must work', v: 0.5, tone: 'good' }], options: [
        { label: '33%', why: 'That is the figure for a bet of half the pot.' },
        { label: '50%', right: true, why: 'You risk 20 to win 20, and 20 / 40 = 50%.' },
        { label: '100%', why: 'The bluff can fail half of the time and still cost you nothing on average.' },
      ] },
      { kind: 'choice', ask: 'You bluff 10 into a pot of 30. How often must it work?', chips: { pot: 30, bet: 10 }, bars: [{ label: 'It must work', v: 0.25, tone: 'good' }], options: [
        { label: '25%', right: true, why: 'Your bet counts too, so you divide 10 by 40 and get 25%.' },
        { label: '33%', why: 'You divided by the 30 that was there before you bet. Add your 10 chips first.' },
        { label: '10%', why: 'You risk 10 to win 30, so 1 time in 10 is not enough.' },
      ] },
    ],
    tryIt: 'Before you bluff, work out the figure and ask yourself if this player folds that often.',
  },
  {
    id: 'average', part: 'Bets and stacks', title: 'What a choice is worth (EV)', idea: 'If you could make the same choice a hundred times, it would win or lose a certain amount on average. That average is its expected value (EV), and you want the choice with the best one.',
    points: [
      'To find the EV, multiply what you can win by the chance that you win it, then take away what you can lose times the chance that you lose it.',
      'Say you call 10 to win 40 and you win 30% of the time. That is 0.3 x 40 = 12, minus 0.7 x 10 = 7, so the call is worth +5 chips.',
      'A fold is always worth 0, because the chips that you put in earlier do not count any more.',
      'A choice with a good EV can still lose tonight, but over many nights it pays.',
    ],
    spots: [
      { kind: 'choice', ask: 'You call 20 to win 60, and you win 1 time in 4. What is the EV of the call?', bars: [{ label: 'You win 60', v: 0.25, tone: 'good' }, { label: 'You lose 20', v: 0.75, tone: 'bad' }], options: [
        { label: '40 chips', why: 'You counted the times that you win and forgot the times that you lose.' },
        { label: '0 chips', right: true, why: '0.25 x 60 = 15 and 0.75 x 20 = 15, so they cancel out. A call and a fold are worth the same here.' },
        { label: 'Minus 20 chips', why: 'That is what you lose in a bad case. The EV is the average of the good and the bad.' },
      ] },
      { kind: 'choice', ask: 'A call has an EV of +3 chips. You make it and lose. Was it a mistake?', options: [
        { label: 'No', right: true, why: 'The choice was good and the card was bad, so make the same call next time.' },
        { label: 'Yes, because it lost', why: 'One result tells you very little. If the EV is above 0, the call was right.' },
      ] },
    ],
    tryIt: 'After your next game, work out the EV of one big hand at home, when you have time for it.',
  },
  {
    id: 'lastcall', part: 'Bets and stacks', title: 'The last call', idea: 'On the river no more cards are coming, so you call if you win often enough for the price.',
    points: [
      'Against a bet of a quarter of the pot you have to win 1 time in 6. Against half of the pot it is 1 in 4, and against the full pot 1 in 3.',
      'A medium pair beats a bluff and little else, so ask yourself if this player could have a draw that missed. If there was no draw, a bluff is less likely.',
      'You can call a small bet with a pair. Fold a medium pair to a big one, because at most home tables a big river bet is seldom a bluff.',
    ],
    example: { hole: ['8s', '8c'], board: ['Qh', 'Td', '6h', '5c', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB bets 4']] }, text: 'The flush never came, so a player with two hearts has nothing now and can only win by betting.' },
    spots: [
      { kind: 'choice', ask: 'The pot is 20 and a player bets 10 on the river. How often must you win for a call to pay for itself?', chips: { pot: 20, bet: 10, call: true }, bars: [{ label: 'You must win', v: 0.25, tone: 'good' }], options: [
        { label: '1 time in 2', why: 'You pay 10 to win 30, so you can afford to lose more often than you win.' },
        { label: '1 time in 3', why: 'You left out your own call. It is 10 / (20 + 10 + 10).' },
        { label: '1 time in 4', right: true, why: 'You pay 10 into a pot that becomes 40, which is 25%. If you lose three times and win once, you are level.' },
      ] },
      { kind: 'hand', ask: 'It is the river, and the BB makes a small bet. What do you do?', pos: 'BTN', hole: ['Ts', '9s'], board: ['Qh', 'Td', '6h', '5c', '2s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB bets 4']], options: [
        { do: 'calls', g: 'green', why: 'You pay 4 into a pot that becomes 21, so you need to win only 19% of the time. The hearts missed, so the BB may well be bluffing.' },
        { do: 'raises to 12', g: 'blue', why: 'A bluff folds and a queen calls, so a raise wins nothing more from the hands you beat.' },
        { do: 'folds', g: 'blue', why: 'You need to win only about 1 time in 5, and a pair of 10s does that here.' },
      ] },
      { kind: 'hand', ask: 'The same hand, but the BB bets the size of the pot. What do you do?', pos: 'BTN', hole: ['Ts', '9s'], board: ['Qh', 'Td', '6h', '5c', '2s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB bets 13']], options: [
        { do: 'calls', g: 'red', why: 'You pay 13 into a pot that becomes 39, so you need to win 33% of the time. A bet this big is a queen or better more often than a missed draw.' },
        { do: 'folds', g: 'green', why: 'You have the same cards, but the price is much higher, and your pair of 10s beats only a bluff.' },
      ] },
    ],
    tryIt: 'On the river, work out "1 time in 3" or "1 time in 4" before you call.',
  },
  {
    id: 'defend', part: 'Bets and stacks', since: '1.29.0', title: 'How often to call back', idea: 'If you fold too often, anybody can bluff you with any two cards, but against a player who seldom bluffs you should fold a lot on purpose.',
    points: [
      'Divide the pot before their bet by that pot plus the bet. For 10 into 20 that is 20 / 30, so call or raise 2 times in 3. Players call this figure the MDF.',
      'Against a third of the pot the figure is 3 in 4, and against a bet of the full pot it is 1 in 2.',
      'It counts all the hands that you could have here, so keep the best ones and let the worst go.',
      'At most home tables players bluff too little, above all with big river bets, so fold more than the figure says.',
    ],
    example: { hole: ['8h', '7h'], board: ['Ks', '8d', '4c', '3h', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN bets 13']] }, text: 'The bet is about half of the pot, so the figure says that you should stay in 2 times in 3, and your pair of 8s is one of the better hands that you could have here. If the BTN is a quiet player who has seldom been caught bluffing, fold it anyway, because the figure only protects you against bluffs that they rarely make.' },
    spots: [
      { kind: 'choice', ask: 'A player bets 20 into a pot of 30. You could have 30 different hands here, all as likely as each other. How many do you keep so that any bluff does not pay?', chips: { pot: 30, bet: 20, call: true }, bars: [{ label: 'You stay in', v: 0.6, tone: 'good' }], options: [
        { label: '12 hands', why: 'That is 20 / 50, which is how often their bluff has to work. You need the rest of your hands.' },
        { label: '18 hands', right: true, why: 'You divide 30 by 50 and get 60%, and 60% of 30 hands is 18. Keep the best 18 and fold the other 12.' },
        { label: 'All 30', why: 'A bluff would never work then, but you would also pay off every good hand with your worst ones.' },
      ] },
      { kind: 'choice', ask: 'A wild player who bluffs a lot bets the full pot. What do you do?', hole: ['Ac', '9c'], board: ['Qd', '9s', '5d', '3c', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 7', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN bets 27']] }, options: [
        { label: 'Fold', why: 'The figure says to stay in half of the time, and a 9 with an ace is well inside your better half. This player bets with so many weak hands that folding it gives them chips.' },
        { label: 'Raise', why: 'A bluff folds, so you win the same 27 as with a call, and you lose many more chips each time that they do have a queen.' },
        { label: 'Call', right: true, why: 'Your pair is one of your better hands here and this player has many bluffs, such as two diamonds that missed, so you win more than the 1 time in 3 that you need when you pay 27 into a pot that becomes 81.' },
      ] },
      { kind: 'hand', ask: 'A quiet player bets the full pot on the river. What do you do?', pos: 'BB', hole: ['Tc', '9c'], board: ['Ah', 'Td', '5s', '7c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 7', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO bets 27']], options: [
        { do: 'calls', g: 'red', why: 'The figure protects you from somebody who bluffs too much, and a quiet player seldom does, so most of the time you pay 27 to be shown an ace or better.' },
        { do: 'folds', g: 'green', why: 'Your pair of 10s only beats a bluff, and this player seldom has one, so folding more than the figure says saves you chips.' },
      ] },
    ],
    tryIt: 'When you face a river bet, ask first whether you have seen this player bluff, and only then think about the figure.',
  },
  {
    id: 'combos', part: 'Ranges', title: 'Count the hands', idea: 'Some hands come more often than others, and you can count the ways to make each one.',
    points: [
      'There are 6 ways to have a certain pocket pair, and 16 ways to have A-K (4 of one suit and 12 of two suits).',
      'That is why A-K comes more often than A-A and K-K together, which make only 12.',
      'Each card that you can see takes some ways away. With an ace on the board, there are 3 ways left to have A-A.',
      'Your own cards do the same, so when you hold an ace, the others are less likely to have one.',
    ],
    spots: [
      { kind: 'choice', ask: 'How many ways are there to hold J-J?', sum: [['J-J', 6], ['A-K', 16]], options: [
        { label: '4', why: 'There are four jacks in the deck, but you can put two of them together in 6 ways.' },
        { label: '6', right: true, why: 'You can make six different pairs from four jacks.' },
        { label: '12', why: 'You get 12 when you count two pairs, for example J-J and 10-10 together.' },
      ] },
      { kind: 'choice', ask: 'The board is K-7-2. How many ways are left to hold K-K?', sum: [['Before the flop', 6], ['Now', 3]], board: ['Kc', '7d', '2s'], options: [
        { label: '3', right: true, why: 'Three kings are left, and you can make 3 pairs from them.' },
        { label: '6', why: 'That was before the flop. One of the kings is on the board now.' },
        { label: '1', why: 'For that, two kings would have to be out of the deck.' },
      ] },
    ],
    tryIt: 'When a player shows strength, compare how many ways there are to have a big pair and how many to have A-K.',
  },
  {
    id: 'ranges', part: 'Ranges', title: 'Think in ranges', idea: 'You cannot know which two cards a player has, but you can know the group of hands they come from, and that is enough to make a good choice.',
    points: [
      'This group is called a range. It holds all the hands that a player could have here.',
      'Start with the seat. In our chart, a player raises first with about 1 hand in 12 from UTG and 4 in 10 from the BTN.',
      'Then ask how your hand does against the whole group, because if you pick one hand you will usually be wrong.',
      'The others can do the same with you, since your actions give you a range too.',
    ],
    figure: 'opens',
    spots: [
      { kind: 'choice', ask: 'A careful player raises from UTG. Which group fits best?', options: [
        { label: 'Only A-A and K-K', why: 'That is too small a group. Even careful players raise a few more hands than those two.' },
        { label: 'Good pairs, A-K, A-Q and a few more', right: true, why: 'This is a small and strong group. You cannot tell which of these hands it is, but you know what you are up against.' },
        { label: 'Any two cards', why: 'A careful player folds most hands from the first seat.' },
      ] },
      { kind: 'choice', ask: 'You hold Q-Q. A player has A-A, K-K or A-K, and all chips go in before the flop. How often do you win?', bars: [{ label: 'Against A-K (16 ways)', v: 0.55 }, { label: 'Against A-A, K-K (12 ways)', v: 0.19 }, { label: 'Together', v: 0.4, tone: 'good' }], options: [
        { label: 'About 20%', why: 'You win about that often against the two pairs alone, but A-K comes more often than both of them together.' },
        { label: 'About 40%', right: true, why: 'You win 55% against A-K (16 ways) and about 20% against the pairs (12 ways), which comes to about 40% together.' },
        { label: 'About 80%', why: 'You would win that often against a smaller pair, but there is none in this group.' },
      ] },
    ],
    tryIt: 'After each first raise, name the worst hand that this player would raise from that seat.',
  },
  {
    id: 'narrow', part: 'Ranges', title: 'Make the range smaller', idea: 'With each action, some hands no longer fit. By the river, only a few groups are left in the range.',
    points: [
      'Before the flop, the seat and the raise give you the first group.',
      'When a player calls on the flop, you can take out most hands that missed, and many of the best ones, because those would raise.',
      'After a second call on the turn, weak pairs and weak draws are gone as well.',
      'If a big bet comes on the river, you are left with strong hands and draws that missed.',
      'Once a hand is out, leave it out. If it did not fit on the flop, it does not fit on the river.',
    ],
    spots: [
      { kind: 'choice', ask: 'Which hand fits best?', steps: ['You raise before the flop.', 'A player calls.', 'You bet on K-8-3, and they call.', 'You bet the turn, and they call again.'], board: ['Kc', '8d', '3s', '5h'], options: [
        { label: 'J-10', why: 'J-10 missed this flop, so it folds to your first bet.' },
        { label: 'A-A', why: 'Most players raise again with A-A before the flop. This one only called.' },
        { label: 'K-10', right: true, why: 'A pair of kings with a medium kicker is good enough to call twice, but not good enough to raise.' },
      ] },
      { kind: 'choice', ask: 'Which hands fit?', steps: ['Two hearts come on the flop.', 'A player calls a bet on the flop.', 'They call another bet on the turn.', 'No third heart comes.', 'On the river, they bet the full pot.'], board: ['Kh', '8h', '3s', '5c', '2d'], options: [
        { label: 'Strong hands, and flush draws that missed', right: true, why: 'Both of them like a big bet. The strong hand wants a call and the missed draw wants a fold, while a medium hand would check.' },
        { label: 'Medium pairs', why: 'A player with a medium pair wants a cheap showdown, so they check.' },
        { label: 'Any two cards', why: 'After two calls, most hands are out of the range already.' },
      ] },
    ],
    tryIt: 'Follow one player for one hand, and on each street name a hand that you can take out.',
  },
  {
    id: 'bluffcount', part: 'Ranges', since: '1.29.0', title: 'Count the bluffs', idea: 'When you face a river bet, count the ways they can have a hand that beats you and the ways they can have a draw that missed.',
    points: [
      'Count only the hands that would bet like this, and take away the ways that use a card on the board or in your hand.',
      'Divide the bluffs by all the hands that bet, so 6 bluffs and 18 good hands make 6 in 24, which is 1 in 4.',
      'Call a half pot bet if 1 in 4 or more are bluffs, and a full pot bet if 1 in 3 or more are.',
      'Many casual players give up with some missed draws, so count fewer bluffs for them and fold when it is close.',
    ],
    example: { hole: ['Kd', '9d'], board: ['Ks', 'Th', '5h', '3c', '8s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB bets 25']] }, text: 'Say that K-Q (8 ways), K-J (8), K-10 (6), 5-5 (3) and 8-8 (3) beat you, which makes 28. The draws that missed are Q-J (16 ways) and about 5 heart hands with the ace, which makes 21. If the BB bets all of those, 21 in 49 are bluffs and you can call. If you think that they bet only half of them, it is about 10 in 38, and you fold because you need 1 in 3 against a full pot bet.' },
    spots: [
      { kind: 'choice', ask: 'You think that they bet like this with A-Q, K-Q, a set of 4s or a J-10 that missed. What do you do?', hole: ['Qh', 'Jc'], board: ['Qs', '9d', '4c', '2h', '6s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB bets 25']] }, options: [
        { label: 'Call, 12 bluffs in 31', right: true, why: 'A-Q and K-Q have 8 ways each and the 4s have 3, which is 19, while J-10 has 12 because you hold a jack. That is well over the 1 in 3 that you need.' },
        { label: 'Fold, 12 bluffs in 39', why: 'You counted 27 good hands, which forgets that you hold a queen and that one more is on the board, so only 2 queens are left for them.' },
        { label: 'Fold, 12 is under 19', why: 'They do have more good hands than bluffs, but you pay 25 into a pot that becomes 75, so winning 1 time in 3 is enough.' },
      ] },
      { kind: 'choice', ask: 'They bet half the pot on the river. You count 24 ways to have a hand that beats you and 10 ways to have a missed draw that they would bet. What do you do?', chips: { pot: 24, bet: 12, call: true }, bars: [{ label: 'Bluffs', v: 0.294, tone: 'good' }, { label: 'You need', v: 0.25 }], options: [
        { label: 'Fold, good hands lead', why: 'You will lose more often than you win, but you pay 12 into a pot that becomes 48, so winning 1 time in 4 is enough.' },
        { label: 'Call', right: true, why: 'About 10 in 34 of their bets are bluffs, which is more than the 1 in 4 that you need at this price.' },
        { label: 'Raise', why: 'You counted the hands that bet, and none of the 10 missed draws can pay a raise, so the extra chips go in only against the other 24.' },
      ] },
      { kind: 'choice', ask: 'You counted 16 ways to beat you and 10 missed draws, but you have often seen this player check when they miss. What do you do?', chips: { pot: 30, bet: 30, call: true }, options: [
        { label: 'Call, 10 in 26 is enough', why: 'That figure is right only if they bet each missed draw, and you have seen that they often do not.' },
        { label: 'Raise', why: 'A raise asks a hand that beats you to fold, and a player who checks their missed draws usually has a real hand when they bet.' },
        { label: 'Fold', right: true, why: 'If they bet half of the missed draws, you have 5 bluffs in 21 bets, which is under the 1 in 3 that a full pot bet asks for.' },
      ] },
    ],
    tryIt: 'After a hand with a big river bet, count both sides at your own pace, even if you have already folded.',
  },
  {
    id: 'stats', part: 'Stats', title: 'Read the player figures', idea: 'Two figures tell you most about how somebody plays: how many hands they play, and how many of those they raise.',
    points: [
      'VPIP is the share of hands in which a player chooses to put chips in before the flop. With 6 players, about 25% is solid.',
      'PFR is the share of hands that a player raises before the flop. If it is close to the VPIP, this player either raises or folds.',
      'If the VPIP is high and the PFR is low, the player calls a lot, so bet your good hands and do not bluff.',
      'Aggression is the number of bets and raises after the flop divided by the calls. Above 1, a player bets more than they call.',
      'You can find all of these in Players, Stats.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player has a VPIP of 60 and a PFR of 4. Which plan fits?', bars: [{ label: 'Plays (VPIP)', v: 0.6 }, { label: 'Raises (PFR)', v: 0.04, tone: 'bad' }], options: [
        { label: 'Bluff often', why: 'This player calls with most hands, and a bluff only works when they fold.' },
        { label: 'Bet good hands bigger, and do not bluff', right: true, why: 'They will pay you with worse hands, and most of your chips will come from that.' },
        { label: 'Fold more to their calls', why: 'They call with many weak hands, so a call should not worry you. Be careful when they raise.' },
      ] },
      { kind: 'choice', ask: 'A player has a VPIP of 12 and raises before the flop. You hold K-10. What do you do?', bars: [{ label: 'Plays', v: 0.12 }, { label: 'Folds', v: 0.88 }], options: [
        { label: 'Fold', right: true, why: 'This player raises only strong hands, and many of those have a king with a better kicker than yours.' },
        { label: 'Call, to see the flop', why: 'Even if you pair your king, you still lose to A-K and K-Q.' },
      ] },
    ],
    tryIt: 'Before your next game, look up the VPIP of two players in Stats.',
  },
  {
    id: 'luck', part: 'Stats', title: 'Luck and small samples', idea: 'One night tells you very little, so check how many chances a figure is based on before you trust it.',
    points: [
      'If you are a 55% favourite, you still lose 45 times in 100.',
      'With fewer than 15 chances, a rate is only an early sign.',
      'What you win or lose in one night is mostly luck, but the choices that you make are your own.',
      'Look for patterns over many games. Nightcap counts them for you in Players, Stats.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player folded to 3 flop bets out of 3. What do you know?', options: [
        { label: 'This player always folds', why: 'Everybody folds three times in a row now and then.' },
        { label: 'Very little yet', right: true, why: 'Three chances are too few to go by. You can bluff this player a little more while you keep counting.' },
      ] },
      { kind: 'choice', ask: 'You are an 80% favourite in three all-ins. How often do you win all three?', bars: [{ label: 'You win one', v: 0.8 }, { label: 'You win two', v: 0.64 }, { label: 'You win three', v: 0.51, tone: 'good' }], options: [
        { label: 'About half of the time', right: true, why: '0.8 x 0.8 x 0.8 = 51%.' },
        { label: 'About 80% of the time', why: 'That is your chance in one all-in. Winning three in a row is much harder.' },
        { label: 'Almost always', why: 'You lose at least one of the three about half of the time.' },
      ] },
    ],
    tryIt: 'After your next game, judge the night by three choices you made and leave the chips out of it.',
  },
];
