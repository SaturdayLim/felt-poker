/* Advanced strategy: second-level thought. What do they have, and what do they think you have? */
import type { Lesson } from '../lessons';

export const ADVANCED: Lesson[] = [
  {
    id: 'reraised', part: 'Before the flop', title: 'When they raise back', idea: 'You raise and a player raises again. Now only your best hands go on.',
    points: [
      'A re-raise shows a stronger hand than a first raise. At most home tables it is seldom a bluff.',
      'With Q-Q, K-K, A-A and A-K, raise again or call.',
      'Fold A-10 and K-J of two suits. They were good for a first raise, not for this price.',
      'The 6 chips you put in are part of the pot now. They are not a reason to call.',
    ],
    example: { hole: ['Kh', 'Jd'], text: 'You raise to 6 and the BTN raises to 18. The BTN often holds A-K, A-Q or a big pair. A king on the flop can cost you more chips. Fold.' },
    spots: [
      { kind: 'hand', ask: 'You raise and the BTN raises again. What do you do?', pos: 'CO', hole: ['As', 'Td'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']], options: [
        { do: 'calls', g: 'red', why: 'You pay 12 for a pot of 39 after your call: 31%. The better aces are ahead of you, and the BTN acts after you.' },
        { do: 'folds', g: 'green', why: 'A good raise and a good fold. You lose 6 chips and keep the rest for a better hand.' },
      ] },
      { kind: 'hand', ask: 'The same re-raise, with a big pair. What do you do?', pos: 'CO', hole: ['Qs', 'Qh'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']], options: [
        { do: 'raises to 30', g: 'blue', why: 'A raise is right, but this is the minimum, and few hands fold to 12 chips more. About 2.5 times the re-raise is a good size.' },
        { do: 'raises to 45', g: 'green', why: 'The best play. Only K-K and A-A are ahead of you, and smaller pairs and A-Q can still pay.' },
        { do: 'calls', g: 'green', why: 'A call is fine and keeps the pot smaller. Take care when an ace or a king comes.' },
        { do: 'folds', g: 'blue', why: 'Too careful. Of all starting hands, only A-A and K-K are ahead of you.' },
      ] },
      { kind: 'hand', ask: 'UTG raises and the HJ raises again. What do you do?', pos: 'BTN', hole: ['Ah', 'Jc'], acts: [['UTG raises to 6', 'HJ raises to 18', 'CO folds']], options: [
        { do: 'calls', g: 'red', why: 'Two players show strong hands, and UTG can raise once more. A-J is behind A-K, A-Q and every big pair.' },
        { do: 'folds', g: 'green', why: 'One raise is a warning and two are an alarm. You have no chips in, so the fold is free.' },
      ] },
    ],
    tryIt: 'Before you raise, decide what you do when a player raises back.',
  },
  {
    id: 'steal', part: 'Before the flop', title: 'Steal the blinds', idea: 'When all players fold to you in a late seat, a raise can win 3 chips with no flop.',
    points: [
      'Steal from the CO, the BTN or the SB. Few players are left who can hold a strong hand.',
      'Use your usual raise, 3 BB. A different size gives the steal away.',
      'Pick hands that can still win after a call: an ace, a king with a card of its suit, cards close together.',
      'Do not steal from a player in the blinds who calls everything.',
    ],
    example: { hole: ['Ts', '8s'], text: 'You are on the BTN and all players fold to you. Raise to 6. If a blind calls, you act last and your cards can make a straight or a flush.' },
    spots: [
      { kind: 'choice', ask: 'You raise to 6 to win the 3 chips in the blinds. How often must both players fold for the raise to pay for itself?', chips: { pot: 3, bet: 6 }, bars: [{ label: 'Both must fold', v: 0.67, tone: 'good' }], options: [
        { label: '1 time in 3', why: 'You risk 6 to win 3. You risk more than you win, so you need folds more than half of the time.' },
        { label: '2 times in 3', right: true, why: '6 / (6 + 3) = 67%. A hand that can win after a call needs fewer folds, so choose your steals well.' },
        { label: 'Every time', why: 'Some raises can fail. Two wins of 3 chips pay for one loss of 6.' },
      ] },
      { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'BTN', hole: ['Kh', '9h'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
        { do: 'calls', g: 'blue', why: 'A limp cannot win the blinds, and the BB sees the flop for free.' },
        { do: 'raises to 6', g: 'green', why: 'A good steal. Two players are left, you act last after the flop, and K-9 of one suit can still win.' },
        { do: 'folds', g: 'blue', why: 'Too careful for the best seat at the table.' },
      ] },
      { kind: 'hand', ask: 'The same seat, and all players fold again. What do you do?', pos: 'BTN', hole: ['9h', '5c'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
        { do: 'raises to 6', g: 'red', why: 'When a blind calls, you have two low cards far apart. The seat is good, but the hand gives no help.' },
        { do: 'folds', g: 'green', why: 'A good seat does not make every hand good. The next steal comes soon.' },
      ] },
    ],
    tryIt: 'On the BTN, when all players fold to you, look for a reason to raise first.',
  },
  {
    id: 'cbet', part: 'After the flop', title: 'Keep the lead', idea: 'You raised before the flop, so the table expects a bet. A small one often wins.',
    points: [
      'This is a continuation bet (c-bet): the raiser bets the flop too.',
      'It works because a hand with two different cards misses about 2 flops out of 3.',
      'Best spot: one other player, a dry board with a high card, a bet of about a third of the pot.',
      'Three players in, or a low wet board? Check without a pair or a draw.',
    ],
    example: { hole: ['Ad', 'Qc'], board: ['Kh', '7s', '2d'], text: 'You raised and only the BB called. Bet 4 into 13. If the BB folds 1 time in 4, the bet pays for itself.' },
    spots: [
      { kind: 'choice', ask: 'You raised with A-Q and missed. Which flop is best for a c-bet?', options: [
        { label: 'K-7-2, one player called', right: true, why: 'One player, a dry board, and the K fits your raise. The caller missed most of the time too.' },
        { label: '9-8-7, one player called', why: 'Middle cards fit the hands that call a raise. This board is wet too.' },
        { label: 'K-7-2, four players called', why: 'The board is good, but with four players one of them often has a pair.' },
      ] },
      { kind: 'hand', ask: 'You raised and three players called. They check to you. What do you do?', pos: 'CO', hole: ['Ad', 'Qc'], board: ['9h', '8h', '7c'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
        { do: 'bets 20', g: 'red', why: 'Three players must all fold. On 9-8-7, one of them has a pair, a draw or a straight.' },
        { do: 'checks', g: 'green', why: 'You missed and the board fits the callers. Take the free card.' },
      ] },
      { kind: 'hand', ask: 'You raised and the BB called. The BB checks. What do you do?', pos: 'CO', hole: ['Ks', 'Qs'], board: ['Kh', '7s', '2d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'You have the hand your raise showed. A check lets a pair of 7s see the turn for free.' },
        { do: 'bets 5', g: 'green', why: 'The same small bet as with A-Q. The BB cannot tell your good hands from your bluffs.' },
      ] },
    ],
    tryIt: 'Raise before the flop, get one caller, and bet a third of the pot on a dry flop.',
  },
  {
    id: 'semibluff', part: 'After the flop', title: 'Bet your big draws', idea: 'A bet with a strong draw wins in two ways: they fold now, or you hit later.',
    points: [
      'This is a semi-bluff. You need about 8 outs or more.',
      'A straight draw with a flush draw has about 15 outs. It is one of the best hands to bet.',
      'With 4 outs, check when it is free and fold to a big bet.',
      'On the river no card is left to come. A draw that missed is now only a bluff.',
    ],
    example: { hole: ['Jd', 'Td'], board: ['9d', '8s', '3d'], text: 'Nine diamonds, plus three queens and three 7s of other suits: 15 outs. You hit on the next card about 1 time in 3.' },
    spots: [
      { kind: 'choice', ask: 'Why is a bet with a flush draw better than a bet with nothing?', options: [
        { label: 'The other players can see that you have a draw', why: 'They cannot. To them, your bet looks like a made hand.' },
        { label: 'When they call, you can still make the best hand', right: true, why: 'With nothing, a call almost always beats you. With 9 outs, you hit about 1 time in 5 on each card.' },
        { label: 'A draw beats one pair', why: 'A draw is only four cards. It loses to a pair until it hits.' },
      ] },
      { kind: 'hand', ask: 'The BB bets 6. What do you do?', pos: 'CO', hole: ['9h', '8h'], board: ['Th', '7c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB bets 6']], options: [
        { do: 'raises to 18', g: 'green', why: 'Strong. The BB can fold now, and with 15 outs you are in good shape when the BB calls.' },
        { do: 'folds', g: 'blue', why: 'Far too careful. 15 outs give about 30%, and the price is 24%.' },
        { do: 'calls', g: 'green', why: 'Good. 15 outs give about 30%, and you pay 24%. A raise can win the pot now.' },
      ] },
      { kind: 'hand', ask: 'The CO bets 12 into a pot of 15. What do you do?', pos: 'BTN', hole: ['Jc', 'Td'], board: ['7s', '8h', '2c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 12']], options: [
        { do: 'calls', g: 'red', why: 'Only a 9 makes your straight: 4 outs, about 8%. The price is 31%.' },
        { do: 'folds', g: 'green', why: 'Four outs are not enough for a big bet. This draw needs a free card.' },
      ] },
    ],
    tryIt: 'Find one draw with 8 outs or more, and bet it.',
  },
  {
    id: 'trap', part: 'After the flop', title: 'Check, then raise', idea: 'With a very strong hand against a player who bets, check first and raise the bet.',
    points: [
      'This is a check-raise. It builds a bigger pot than a bet from you.',
      'It needs a player behind you who bets often, such as the raiser from before the flop.',
      'A check with a strong hand is a trap only when a bet comes. No bet came? Bet the next street yourself.',
      'When a quiet player check-raises you, believe it. One pair is often behind.',
    ],
    example: { hole: ['5c', '5d'], board: ['Ac', '5h', '9s'], text: 'The CO raised and you called in the BB. Check. The CO bets 5, and you raise to 15. A pair of aces has a hard time folding.' },
    spots: [
      { kind: 'hand', ask: 'You check three 8s and the CO bets. What do you do?', pos: 'BB', hole: ['8s', '8d'], board: ['Kc', '8h', '3d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6']], options: [
        { do: 'raises to 18', g: 'green', why: 'The best play. The CO may have a king and will pay. The pot grows for the turn and the river.' },
        { do: 'calls', g: 'green', why: 'A call keeps the trap hidden. The risk: the CO checks the turn and the pot stays small.' },
        { do: 'folds', g: 'blue', why: 'Only K-K is ahead of you here.' },
      ] },
      { kind: 'hand', ask: 'You trapped on the turn, but no bet came. It is the river, and the BB checks. What do you do?', pos: 'BTN', hole: ['Ah', '6h'], board: ['Kh', '9h', '4c', '2h', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'The best flush wins only 13 chips. A pair of kings would call a bet.' },
        { do: 'bets 8', g: 'green', why: 'This is the last chance to get paid. You have the best flush, and worse hands can call 8.' },
      ] },
      { kind: 'choice', ask: 'You bet top pair. A player who seldom raises checks, then raises you. What does it show most often?', options: [
        { label: 'Two pair or better', right: true, why: 'Quiet players raise with real hands. Fold one pair to a big raise from them.' },
        { label: 'A bluff', why: 'Some players do this as a bluff. A player who seldom raises is not one of them.' },
        { label: 'A weaker pair', why: 'A weaker pair calls or folds. A raise with it gets calls only from better hands.' },
      ] },
    ],
    tryIt: 'Hold two pair or better, with the raiser behind you? Check, and raise the bet.',
  },
  {
    id: 'second', part: 'After the flop', title: 'Bet again or stop', idea: 'A call on the flop is not the end. Decide on the turn: a second bet, or a check.',
    points: [
      'Each called bet makes the pot grow fast. Count the pot again before you bet the turn.',
      'With top pair or better, bet again. About half of the new pot is a good size.',
      'With a bluff, bet again only when the new card fits your story, such as an ace or a king.',
      'A card that helps the caller is a good card to stop on.',
    ],
    example: { hole: ['Ah', 'Qd'], board: ['Qc', '7h', '3d', '2s'], text: 'You bet the flop and the BB called. The 2 changes little. You still have top pair, so bet again.' },
    spots: [
      { kind: 'choice', ask: 'The pot is 13 on the flop. You bet 5 and one player calls. How big is the pot on the turn?', sum: [['The pot', 13], ['Your bet', 5], ['The call', 5]], options: [
        { label: '18', why: 'Your 5 chips are in the pot, and the call adds 5 more.' },
        { label: '23', right: true, why: '13 + 5 + 5 = 23. A bet of 5 is now small, so half of the pot is about 12.' },
        { label: '26', why: 'The pot does not double. It grows by your bet and by the call.' },
      ] },
      { kind: 'hand', ask: 'The BB called your flop bet and checks the turn. What do you do?', pos: 'CO', hole: ['Kd', 'Qs'], board: ['Kc', '8h', '3d', '5s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'Too passive. A worse king, a pair of 8s and 7-6 all call a bet now.' },
        { do: 'bets 3', g: 'blue', why: 'Too small. The pot is 23, so 3 chips is almost a free card.' },
        { do: 'bets 12', g: 'green', why: 'About half of the pot. Worse hands call, and draws must pay for the river.' },
      ] },
      { kind: 'choice', ask: 'You raised with Q-J, bet this flop and got one call. Which turn card is best for a second bluff?', hole: ['Qs', 'Jd'], board: ['Kh', '8c', '7d'], options: [
        { label: 'An ace', right: true, why: 'Your raise and your bet both fit A-K or A-Q. A pair of 8s does not like this card.' },
        { label: 'An 8', why: 'Many players who call here have an 8. They now have three of a kind.' },
        { label: 'A 6', why: 'It fits the caller. 10-9 and 5-4 now have a straight, and many other hands have a draw.' },
      ] },
    ],
    tryIt: 'When a player calls your flop bet, say the new pot size before the turn card comes.',
  },
  {
    id: 'control', part: 'After the flop', title: 'Keep the pot small', idea: 'A medium hand wants a cheap showdown. Big pots are for strong hands.',
    points: [
      'This is pot control. A pair below the top card can win a small pot and seldom wins a big one.',
      'Check one street, or call one small bet.',
      'Do not raise with a medium hand. Worse hands fold and better hands stay.',
      'The turn is a good street to check when you act last: you see the river for free.',
    ],
    example: { hole: ['Js', 'Ts'], board: ['Ac', 'Jd', '5h'], text: 'A pair of jacks beats draws and small pairs, and loses to each ace. Play for one or two small bets, not for all your chips.' },
    spots: [
      { kind: 'choice', ask: 'The pot is 10. A player bets the full pot on the flop, the turn and the river, and you call each time. How big is the pot at the end?', sum: [['Start', 10], ['Flop', 30], ['Turn', 90], ['River', 270]], options: [
        { label: '40', why: 'Each bet is as big as the new pot, so the bets grow: 10, then 30, then 90.' },
        { label: '90', why: 'This is the pot after two streets. The river bet is still to come.' },
        { label: '270', right: true, why: 'Each street makes the pot 3 times as big: 10, 30, 90, 270. One street with no bet stops it at 90.' },
      ] },
      { kind: 'hand', ask: 'The CO makes a small bet. What do you do?', pos: 'BTN', hole: ['9s', '8s'], board: ['Kd', '9c', '4h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5']], options: [
        { do: 'raises to 15', g: 'blue', why: 'A king does not fold, and the hands you beat do. You make a big pot with a medium hand.' },
        { do: 'calls', g: 'green', why: 'You pay 5 for a pot of 25 after your call: 20%. The CO bets many hands that missed, and the pot stays small.' },
        { do: 'folds', g: 'blue', why: 'Too careful. The price is low, and your pair beats every bluff.' },
      ] },
      { kind: 'hand', ask: 'No player bet the flop or the turn. It is the river, and the BB checks. What do you do?', pos: 'CO', hole: ['Ts', 'Th'], board: ['Qd', '7c', '4s', '2h', 'Kc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO checks'], ['BB checks']], options: [
        { do: 'bets 8', g: 'blue', why: 'A king or a queen calls and beats you. A pair of 7s or 4s often folds.' },
        { do: 'checks', g: 'green', why: 'The plan worked: a cheap showdown. Your 10s beat every pair below them.' },
      ] },
    ],
    tryIt: 'With a medium pair, decide on the flop how many bets you will call.',
  },
  {
    id: 'scare', part: 'After the flop', title: 'A scary card comes', idea: 'One new card can change who is ahead. Ask which hands it helps, then choose again.',
    points: [
      'Scary cards: an ace or a king above your pair, a third card of one suit, a card that pairs the board.',
      'Your pair is now below the top card? It is a medium hand. Fold it to a big bet.',
      'Two pair or three of a kind is still strong. Bet it, because one card seldom helps every player.',
      'Watch who gets active. A quiet player who bets after a scary card often has it.',
    ],
    example: { hole: ['Qs', 'Qh'], board: ['Jd', '6c', '3s', 'Kc'], text: 'On the flop, Q-Q was an overpair. The king makes it a medium hand. A-K and K-10 were behind and are now ahead.' },
    spots: [
      { kind: 'hand', ask: 'Both players checked the flop. An ace comes, and the CO bets the size of the pot. What do you do?', pos: 'BTN', hole: ['Js', 'Jh'], board: ['Td', '6c', '3s', 'Ac'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN checks'], ['CO bets 15']], options: [
        { do: 'calls', g: 'red', why: 'You pay 15 for a pot of 45 after your call: 33%. The ace fits the raise of the CO, and only 2 jacks help you.' },
        { do: 'folds', g: 'green', why: 'J-J was good, and the ace changed the hand. A big bet on this card most often has an ace.' },
      ] },
      { kind: 'hand', ask: 'The turn is a third heart, and the BB checks. What do you do with three 9s?', pos: 'CO', hole: ['9s', '9d'], board: ['Kh', '9h', '4c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 8', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'Too careful. A king or one heart in the hand still pays you, and a check gives a free card.' },
        { do: 'bets 18', g: 'green', why: 'Few hands beat you now, and most of them are flushes. Against a flush, about 10 cards still give you a full house or better.' },
        { do: 'bets 4', g: 'blue', why: 'Too small for a pot of 29. A player with one heart pays almost nothing to see the river.' },
      ] },
      { kind: 'choice', ask: 'The turn pairs the 8. Which player likes this card most?', board: ['Qh', '8h', '5c', '8s'], options: [
        { label: 'A player with a queen', why: 'A queen still beats smaller pairs, but it now loses to each 8.' },
        { label: 'A player with an 8', right: true, why: 'A pair of 8s became three 8s. When a player who only called now bets big, think of this hand.' },
        { label: 'A player with two hearts', why: 'The flush did not come. A flush can also lose now, because a full house is possible.' },
      ] },
    ],
    tryIt: 'When the turn card comes, name one hand that it helps before you act.',
  },
  {
    id: 'level', part: 'Second level', title: 'Think one level up', idea: 'Level 1: what do I have? Level 2: what do they have? Level 3: what do they think I have?',
    points: [
      'Most new players stop at level 1. They look only at their own cards.',
      'Level 2 uses ranges. Which hands play like this?',
      'Level 3 uses your own story. What did my actions show?',
      'Go one level above the other player, not two. A clever story fails when nobody reads it.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player looks only at their own cards. Which plan works?', options: [
        { label: 'Tell a perfect story with a bluff', why: 'A level 1 player does not read your story. They call when they like their cards.' },
        { label: 'Bet good hands, and skip clever bluffs', right: true, why: 'Against simple play, simple play has the best EV.' },
      ] },
      { kind: 'choice', ask: 'You raised before the flop and hold 9-9. The flop is A-7-2. What does a thinking player expect you to have?', hole: ['9s', '9d'], board: ['Ac', '7d', '2s'], options: [
        { label: 'A small pair', why: 'You have one, but your raise does not show it.' },
        { label: 'Often an ace', right: true, why: 'Many hands that raise have an ace. A small bet tells that story well.' },
        { label: 'Nothing at all', why: 'Your raise showed a good hand, and this flop fits it.' },
      ] },
    ],
    tryIt: 'Once per round, ask: what do they think I have?',
  },
  {
    id: 'bluff', part: 'Second level', title: 'Bluff with a story', idea: 'A bluff works when your bets fit one strong hand from start to end.',
    points: [
      'Before you bluff, name the hand you show. Would you bet it the same way?',
      'Bluff one player. Two or more rarely all fold.',
      'All players checked the last street? Nobody showed strength. A bet of about half the pot (a stab) often wins.',
      'A bet of half the pot must work 1 time in 3 to pay for itself.',
    ],
    example: { board: ['Ac', '8d', '3s', 'Kh'], text: 'You raised before the flop, bet this flop and bet again on the K. The story is A-K or A-Q. It fits each step, so a pair of 8s folds.' },
    spots: [
      { kind: 'choice', ask: 'You only called before the flop, and checked the flop and the turn. The river is an ace. What does a big bet show?', options: [
        { label: 'A strong hand from the start', why: 'A strong hand bets earlier. The checks do not fit that story.' },
        { label: 'A hand that hit the ace, or a bluff', right: true, why: 'It is the only story that fits, and good players doubt it. A smaller pot and one player make it better.' },
      ] },
      { kind: 'hand', ask: 'You and the BB both checked the flop. The BB checks the turn. What do you do?', pos: 'BTN', hole: ['Qc', 'Jd'], board: ['8h', '4s', '2c', '8d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'folds', g: 'blue', why: 'Never fold when you can check for free.' },
        { do: 'bets 7', g: 'green', why: 'The best play. The BB checked twice, so the BB seldom has much. Half the pot wins here often.' },
        { do: 'checks', g: 'green', why: 'A free card is fine. But the BB showed weakness twice, and a bet of 7 can win 13 now.' },
      ] },
      { kind: 'hand', ask: 'Three players check to you. What do you do?', pos: 'BTN', hole: ['7d', '6d'], board: ['Kc', 'Qs', '3h'], acts: [['UTG calls', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB checks'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
        { do: 'checks', g: 'green', why: 'You have no pair and no draw against three players. Take the free card.' },
        { do: 'bets 6', g: 'red', why: 'All three must fold, and K-Q-3 gives many hands a pair. You also showed no strength before the flop.' },
      ] },
    ],
    tryIt: 'Bluff once, against one player, after you name the hand you show.',
  },
  {
    id: 'blockers', part: 'Second level', title: 'Cards that block', idea: 'A card in your hand cannot be in theirs. Use that for a bluff, and for a close call.',
    points: [
      'You hold the ace of the flush suit? Then nobody has the best flush, and your bluff is better.',
      'You hold a king on a board with a king? Then fewer players have top pair.',
      'An ace in your hand cuts the ways to hold A-A from 6 to 3.',
      'A blocker makes a good bluff better. It does not make a bad bluff good.',
    ],
    spots: [
      { kind: 'choice', ask: 'Three spades are on the board, and you have nothing. Which card in your hand helps a bluff most?', options: [
        { label: 'The ace of hearts', why: 'It is a high card, but it takes no flush away from them.' },
        { label: 'The ace of spades', right: true, why: 'Nobody can have the best flush. Each flush that they hold is afraid of yours.' },
        { label: 'The 2 of spades', why: 'It takes away only a few small flushes.' },
      ] },
      { kind: 'choice', ask: 'You hold A-K. How many ways are left for another player to hold A-A?', sum: [['Without your ace', 6], ['With your ace', 3]], hole: ['Ah', 'Kc'], options: [
        { label: '3', right: true, why: 'Three aces are left, and they make 3 pairs.' },
        { label: '6', why: 'This is before you count your own ace.' },
        { label: '1', why: 'For that, two aces must be gone.' },
      ] },
    ],
    tryIt: 'Before a big bluff, name one strong hand that your cards take away.',
  },
  {
    id: 'crowd', part: 'Table and rules', title: 'Play a crowd', idea: 'With four or more players in, the best hand at the end is stronger. Bluff less and draw to the best.',
    points: [
      'Home games often have big pots with many players. One pair wins less often there.',
      'Suited aces, pairs and connected suited cards gain. They can make hands that beat everybody.',
      'Top pair or an overpair is still a bet. Make it a half to three quarters of the pot, so draws pay.',
      'Do not bluff a crowd. One of them has something.',
    ],
    example: { hole: ['5s', '5d'], text: 'Three players limp and you are on the BTN. A call costs 2 chips. A third 5 comes on about 1 flop in 8, and then three or more players can pay you.' },
    spots: [
      { kind: 'choice', ask: 'Five players will see the flop. Which hand gains most from the crowd?', options: [
        { label: 'K-J of two suits', why: 'It most often makes one pair. Against four players, one pair is often not enough.' },
        { label: 'A-5 of one suit', right: true, why: 'It can make the highest flush. Players with a lower flush pay you a lot.' },
        { label: 'A-9 of two suits', why: 'With five players in, another ace is more likely, and your kicker is weak.' },
      ] },
      { kind: 'hand', ask: 'Four players see the flop, and all check to you. What do you do?', pos: 'CO', hole: ['Qs', 'Qd'], board: ['Jh', '7h', '4c'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
        { do: 'bets 6', g: 'blue', why: 'Too small. The pot is 41, so three players get a cheap card, and many cards can beat you.' },
        { do: 'bets 24', g: 'green', why: 'The best play. A jack and a heart draw both call, and you are ahead of them now.' },
        { do: 'checks', g: 'green', why: 'Fine against three players, but it gives a free card. A bet wins more.' },
      ] },
      { kind: 'hand', ask: 'Three players limp. What do you do?', pos: 'BTN', hole: ['7h', '6h'], acts: [['UTG calls', 'HJ calls', 'CO calls']], options: [
        { do: 'folds', g: 'blue', why: 'Too careful. You pay 2 for a pot of 11 after your call, and you act last.' },
        { do: 'calls', g: 'green', why: 'A cheap flop in the best seat, with a hand that can beat a crowd. If it misses, let it go.' },
      ] },
    ],
    tryIt: 'On each flop, count the players still in. Four or more? Do not bluff.',
  },
  {
    id: 'fewer', part: 'Table and rules', title: 'Fewer players', idea: 'With fewer players, fewer strong hands are out. Play more hands and raise more.',
    points: [
      'Count the players who act after you. The name of the seat matters less.',
      'With 4 players, UTG has 3 players behind it. That is the same as the CO with 6 players.',
      'The blinds come round faster. With 4 players you pay 3 chips in every 4 hands.',
      'With 2 players (heads-up), the BTN pays the SB. It acts first before the flop and last after it.',
    ],
    example: { hole: ['Kh', '9h'], text: 'With 6 players, fold this hand from UTG. With 4 players, raise it. The cards are the same, but two players fewer can beat you.' },
    spots: [
      { kind: 'hand', ask: 'Only 4 players are at the table, and you are first to act. What do you do?', seats: 4, pos: 'UTG', hole: ['Ad', '9c'], acts: [[]], options: [
        { do: 'folds', g: 'blue', why: 'Too careful for 4 players. This fold is right with 6.' },
        { do: 'raises to 6', g: 'green', why: 'Three players are left, as from the CO at a full table. A-9 is ahead of most hands they hold.' },
        { do: 'calls', g: 'blue', why: 'A limp cannot win the blinds. With few players, the first raise often wins them.' },
      ] },
      { kind: 'hand', ask: '4 players are at the table, and the BTN raises. What do you do?', seats: 4, pos: 'BB', hole: ['Qh', 'Tc'], acts: [['UTG folds', 'BTN raises to 6', 'SB folds']], options: [
        { do: 'calls', g: 'green', why: 'You pay 4 for a pot of 13 after your call: 31%. The BTN raises many hands here, and yours can make a good pair or a straight.' },
        { do: 'folds', g: 'blue', why: 'Too careful. With few players you are in the BB often, and each fold costs 2 chips.' },
      ] },
      { kind: 'choice', ask: 'Two players are left at the table. Who acts first on the flop?', seats: ['BB'], options: [
        { label: 'The BTN', why: 'The BTN acts first before the flop only. After the flop it acts last, as always.' },
        { label: 'The BB', right: true, why: 'After the flop the BTN acts last. So the BTN is the better seat, also with two players.' },
      ] },
    ],
    tryIt: 'When a player leaves the table, play a few more hands than before.',
  },
  {
    id: 'straddle', part: 'Table and rules', title: 'When a player straddles', idea: 'A straddle doubles the price of the hand. Your chips are now worth half as many bets.',
    points: [
      'A straddle is a raise made blind, before the cards. With a BB of 2, the usual straddle is 4.',
      'To call now costs 4, and your first raise is 3 times the straddle: 12.',
      'The player who straddles acts again later, and has not seen the cards. That hand is random.',
      'Play fewer weak hands. Each mistake costs twice as much.',
    ],
    example: { hole: ['As', 'Tc'], text: 'UTG straddles to 4 and all players fold to you on the BTN. Raise to 12. You are ahead of most random hands, and 7 chips are in the pot already.' },
    spots: [
      { kind: 'choice', ask: 'UTG straddles to 4. You are next and have no chips in. What does a call cost?', sum: [['The straddle', 4], ['Your call', 4]], options: [
        { label: '2 chips', why: 'The BB is 2, but the straddle is a raise on top of it.' },
        { label: '4 chips', right: true, why: 'The straddle is the bet to match now. The flop costs twice as much as in a usual hand.' },
        { label: '6 chips', why: 'You match the highest bet. You do not add the BB to it.' },
      ] },
      { kind: 'choice', ask: 'UTG straddles to 4 and you have A-K. What is a good first raise?', sum: [['The straddle', 4], ['Your raise', 12]], options: [
        { label: 'Raise to 6', why: 'The usual 6 is only 2 more than the straddle. All players get a good price to call.' },
        { label: 'Raise to 12', right: true, why: '3 times the straddle is the same rule as 3 times the BB.' },
        { label: 'Call 4', why: 'A call lets the other players in, and the straddler can check for free.' },
      ] },
      { kind: 'choice', ask: 'You have 100 chips. With a BB of 2, that is 50 BB. How many straddles of 4 is it?', options: [
        { label: '50', why: 'Your chips did not change, but the price of a hand did.' },
        { label: '25', right: true, why: '100 / 4 = 25. You now play with a shorter stack, so big pairs and high cards gain.' },
        { label: '100', why: 'This is your stack in chips. Divide it by the straddle: 100 / 4.' },
      ] },
    ],
    tryIt: 'When a player straddles, say the new raise size to yourself: 3 times the straddle.',
  },
  {
    id: 'bounty', part: 'Table and rules', title: 'The 7-2 bounty', idea: '7-2 is the worst hand. With the bounty on, a win with it pays extra.',
    points: [
      'Each other player dealt in pays the bounty. With 6 players and 10 chips each, that is 50 chips.',
      'Under the Winning rule, 7-2 must win chips from the pot. So 7-2 plays as a bluff.',
      'Under the Revealed rule, the bounty pays when 7-2 is shown, win or lose. So go to the showdown for a low price.',
      'The other side: with the bounty on, a sudden raise can be 7-2. Call a little more often.',
      'No bounty in the game? Fold 7-2 in every seat.',
    ],
    example: { hole: ['7h', '2c'], text: 'Check the rule before the first hand. The host sets the win rule, the suits and the chips for each game.' },
    spots: [
      { kind: 'hand', ask: 'The bounty is on: 10 chips from each player when 7-2 wins the pot. All players before you fold. What do you do?', pos: 'CO', hole: ['7h', '2c'], bounty: { win: 'won', suited: false, amount: 10 }, acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'raises to 6', g: 'green', why: 'You risk 6 to win 3 from the blinds and 50 from the bounty. Three folds are enough.' },
        { do: 'folds', g: 'blue', why: 'Safe, but the prize is 50 chips and only three players are left.' },
      ] },
      { kind: 'hand', ask: 'The same hand in a game with no bounty. What do you do?', pos: 'CO', hole: ['7h', '2c'], acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'raises to 6', g: 'red', why: 'With no prize, 7-2 is the worst start in poker.' },
        { do: 'calls', g: 'blue', why: 'Two low cards, far apart, of two suits. Most flops give you nothing.' },
        { do: 'folds', g: 'green', why: 'The cards are too far apart for a straight, of two suits, and low. A pair of 7s seldom wins.' },
      ] },
    ],
    tryIt: 'Ask the host for the bounty rule before the first hand.',
  },
];
