/* Math: odds, bets, ranges and stats, as complete as a home player can use. The exact figures are held by lessons.test.ts. */
import type { Lesson } from '../lessons';

export const MATH: Lesson[] = [
  {
    id: 'chance', part: 'Odds', title: 'Percent and odds', idea: 'Odds and percent say the same thing in two ways. Learn to change one into the other.',
    points: [
      'Odds of 4 to 1 against you: you miss 4 times for each hit. That is 1 in 5, or 20%.',
      'Odds to percent: divide 1 by the two numbers added. 3 to 1: 1 / 4 = 25%.',
      'Percent to odds: 33% is 1 in 3, so 2 to 1 against.',
      'Learn four: 1 to 1 is 50%, 2 to 1 is 33%, 3 to 1 is 25%, 4 to 1 is 20%.',
    ],
    spots: [
      { kind: 'choice', ask: 'The odds are 3 to 1 against you. How often do you win?', bars: [{ label: 'You win', v: 0.25, tone: 'good' }, { label: 'You lose', v: 0.75 }], options: [
        { label: '25%', right: true, why: '3 + 1 = 4, and 1 / 4 = 25%.' },
        { label: '33%', why: 'This is 1 in 3. Add both numbers first: 3 + 1 = 4.' },
        { label: '75%', why: 'This is how often you lose.' },
      ] },
      { kind: 'choice', ask: 'You win 20% of the time. What are the odds against you?', bars: [{ label: 'You win', v: 0.2, tone: 'good' }, { label: 'You lose', v: 0.8 }], options: [
        { label: '5 to 1', why: 'This is 1 in 6, about 17%.' },
        { label: '4 to 1', right: true, why: '20% is 1 in 5: 4 misses for each hit.' },
        { label: '2 to 1', why: 'This is 1 in 3, or 33%.' },
      ] },
    ],
    tryIt: 'Say each chance in both ways: "25%, so 3 to 1".',
  },
  {
    id: 'often', part: 'Odds', title: 'How often it happens', idea: 'Good hands are rare. Know how rare, and you stop waiting for a miracle.',
    points: [
      'A pocket pair comes 1 time in 17. A-A comes 1 time in 221.',
      'With two different cards, about 1 flop in 3 pairs at least one of them.',
      'With a pocket pair, a third one comes on about 1 flop in 8.',
      'With two cards of one suit, you get a flush draw on 1 flop in 9.',
    ],
    figure: 'often',
    spots: [
      { kind: 'choice', ask: 'You hold A-K. How often does the flop bring an ace or a king?', bars: [{ label: 'An ace or a king comes', v: 0.32, tone: 'good' }, { label: 'It misses', v: 0.68 }], options: [
        { label: 'About 1 time in 2', why: 'It feels like that, but the flop misses you more often.' },
        { label: 'About 1 time in 3', right: true, why: '32%. So A-K misses 2 flops in 3. Have a plan for that.' },
        { label: 'About 1 time in 10', why: 'Six cards in the deck help you, and three cards come.' },
      ] },
      { kind: 'choice', ask: 'You hold 6-6. How often does a third 6 come on the flop?', bars: [{ label: 'A third 6 comes', v: 0.12, tone: 'good' }, { label: 'It does not', v: 0.88 }], options: [
        { label: 'About 1 time in 8', right: true, why: '12%. In the other cases you hold a small pair. Often you must let it go.' },
        { label: 'About 1 time in 3', why: 'This is the chance to pair one of two different cards.' },
        { label: 'About 1 time in 20', why: 'Two 6s are left and three cards come. It is more often than that.' },
      ] },
    ],
    tryIt: 'When you miss a flop, say "2 out of 3". It is normal.',
  },
  {
    id: 'price', part: 'Odds', title: 'Count your outs', idea: 'Compare your chance to hit with the price of the call.',
    points: [
      'Outs are the cards that complete your hand. A flush draw has 9. A straight draw open on both ends has 8.',
      'Your chance on the next card: outs x 2, as a percentage. A flush draw: 9 x 2 = 18%.',
      'The price: your call, divided by the pot after your call. Call 5 to win 25: 5 / 30 = 17%.',
      'Chance about equal to the price, or higher? Call. Much lower? Fold.',
    ],
    example: { hole: ['6s', '5s'], board: ['Ks', '9s', '3d'], text: '13 spades in the deck, and you see 4 of them. 9 are left, so you have 9 outs: about 18% on the next card.' },
    spots: [
      { kind: 'choice', ask: 'Which cards complete your straight?', hole: ['Jc', 'Ts'], board: ['9d', '8h', '2c'], options: [
        { label: 'Four queens: 4 outs', why: 'A 7 works too: 7-8-9-10-J.' },
        { label: 'Four queens and four 7s: 8 outs', right: true, why: 'Q makes 8 to Q, and 7 makes 7 to J. 8 outs x 2 = about 16% on the next card.' },
        { label: 'All J, 10, Q and 7: 14 outs', why: 'A jack or a 10 gives you a pair. It does not complete the straight.' },
      ] },
      { kind: 'hand', ask: 'The CO bets 5. What do you do?', pos: 'BTN', hole: ['8h', '7h'], board: ['Kh', '2h', '4c'], acts: [['UTG folds', 'HJ calls', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds', 'HJ calls'], ['HJ checks', 'CO bets 5']], options: [
        { do: 'folds', g: 'blue', why: 'Too careful. 9 outs give about 18%, and the price is lower.' },
        { do: 'calls', g: 'green', why: 'You pay 5 for a pot of 31 after your call: 16%. 9 outs give about 18%, so the call is good.' },
      ] },
      { kind: 'hand', ask: 'It is the turn. The CO bets the size of the pot. What do you do?', pos: 'BTN', hole: ['8h', '7h'], board: ['Kh', '2h', '4c', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN checks'], ['CO bets 15']], options: [
        { do: 'calls', g: 'red', why: 'You pay 15 for a pot of 45 after your call: 33%. Your chance is about 18%.' },
        { do: 'folds', g: 'green', why: 'The price is 33% and your chance is about 18%. A good draw at a bad price is a fold.' },
      ] },
    ],
    tryIt: 'When you have a draw, say the outs and double them before you call.',
  },
  {
    id: 'twofour', part: 'Odds', title: 'Two cards to come', idea: 'On the flop, two cards are still to come. Outs x 4 is your chance to hit by the river.',
    points: [
      'One card to come: outs x 2. Two cards to come: outs x 4.',
      'A flush draw: 9 x 4 = 36%. The exact figure is 35%.',
      'A straight draw open on both ends: 8 x 4 = 32%. With a gap in the middle: 4 x 4 = 16%.',
      'Use x 4 only when one call shows you both cards, as in an all-in. If not, use x 2.',
      'With 12 outs or more, x 4 says too much. 15 outs hit 54% of the time, not 60%.',
    ],
    spots: [
      { kind: 'choice', ask: 'You have a flush draw on the flop and call an all-in. How often do you hit by the river?', bars: [{ label: 'You hit', v: 0.35, tone: 'good' }, { label: 'You miss', v: 0.65 }], options: [
        { label: 'About 18%', why: 'This is the chance for one card. You see two.' },
        { label: 'About 35%', right: true, why: '9 outs x 4 = 36%, and the exact figure is 35%.' },
        { label: 'About 50%', why: 'You need about 14 outs for that.' },
      ] },
      { kind: 'choice', ask: 'You have 8 outs on the flop. A player bets and has many chips left. Which rule fits?', bars: [{ label: 'The next card (x 2)', v: 0.17, tone: 'good' }, { label: 'Both cards (x 4)', v: 0.315 }], options: [
        { label: 'Outs x 2', right: true, why: 'You may have to pay again on the turn. So this call buys one card.' },
        { label: 'Outs x 4', why: 'This is for two cards at one price. Here a second bet can come.' },
      ] },
    ],
    tryIt: 'With a draw on the flop, say both figures: outs x 2 and outs x 4.',
  },
  {
    id: 'matchups', part: 'Odds', title: 'Hand against hand', idea: 'Before the flop, few hands are safe and few are hopeless. Learn four match-ups.',
    points: [
      'Big pair against small pair, such as K-K against 8-8: about 80 to 20.',
      'Pair against two higher cards, such as 8-8 against A-K: about 55 to 45.',
      'The same high card, such as A-K against A-Q: about 75 to 25. The kicker does the work.',
      'Two higher cards against two lower ones, such as A-K against J-10: about 60 to 40.',
    ],
    spots: [
      { kind: 'choice', ask: '8-8 against A-K, and both are all-in before the flop. Which hand wins more often?', bars: [{ label: '8-8 wins', v: 0.55, tone: 'good' }, { label: 'A-K wins', v: 0.45 }], options: [
        { label: '8-8, by a little', right: true, why: 'About 55%. A-K must pair, and it does that a little less than half of the time.' },
        { label: 'A-K, by a lot', why: 'A-K looks better, but it is only a high card now.' },
        { label: '8-8, by a lot', why: 'Six cards help A-K, and five cards come. It is close.' },
      ] },
      { kind: 'choice', ask: 'You hold A-Q. Which hand do you want to meet least?', bars: [{ label: 'Against J-J', v: 0.45 }, { label: 'Against K-J', v: 0.6 }, { label: 'Against A-K', v: 0.26, tone: 'bad' }], options: [
        { label: 'J-J', why: 'You win about 45% against it. That is close.' },
        { label: 'K-J', why: 'You are ahead of it, with about 60%.' },
        { label: 'A-K', right: true, why: 'You win only about 1 time in 4. An ace on the flop helps both of you, and A-K more.' },
      ] },
    ],
    tryIt: 'At each all-in before the flop, say the match-up and the figure before the cards come.',
  },
  {
    id: 'implied', part: 'Odds', title: 'Chips still to come', idea: 'A call at a bad price can be right when you win many more chips after you hit.',
    points: [
      'The price counts only the pot now. When you hit, later bets count too.',
      'Small pairs live from this. A third card comes 1 time in 8, so you must win far more than 8 times the call.',
      'It needs two things: many chips on both sides, and a player with a hand too good to fold.',
      'Draws that all players can see earn less. A fourth heart on the board stops the betting.',
      'It also works against you. A small flush or a low straight can lose a big pot.',
    ],
    spots: [
      { kind: 'choice', ask: 'You hold 5-5 and a player raises to 6. You both have 200 chips. What makes the call good?', bars: [{ label: 'A third 5 on the flop', v: 0.12, tone: 'good' }], options: [
        { label: '5-5 is ahead of most raises', why: 'You do not know it on most flops, because higher cards come.' },
        { label: 'The price alone is good enough', why: 'You hit 1 time in 8, and the pot now does not pay for that.' },
        { label: 'A set can win a big part of 200 chips', right: true, why: 'You pay 6 to win a big pot 1 time in 8. The chips behind make the call good.' },
      ] },
      { kind: 'choice', ask: 'The same 5-5, but the raiser has only 20 chips. What changes?', sum: [['Your call', 6], ['Their chips left', 14]], options: [
        { label: 'There is too little to win after a set', right: true, why: 'You pay 6 to win about 20 more, 1 time in 8. That does not pay.' },
        { label: 'Nothing', why: 'Your cards are the same, but the prize is ten times smaller.' },
        { label: 'The call gets better', why: 'A small stack is good to go all-in against, not to draw against.' },
      ] },
    ],
    tryIt: 'Before you call with a small pair, look at the raiser\'s stack.',
  },
  {
    id: 'allin', part: 'Bets and stacks', title: 'All-in', idea: 'All-in ends the choices. Call one with a hand that is ahead, not with a hope.',
    points: [
      'You can lose only as many chips as you have. With 20 chips you play for 20 from each other player.',
      'Chips you cannot match go to a side pot between the other players.',
      'Many chips all-in before the flop: most often a big pair or A-K.',
      'Few chips all-in: the player is short and takes more chances, so you can call with more hands.',
    ],
    spots: [
      { kind: 'choice', ask: 'You have 20 chips and go all-in. A player with 300 chips calls. How many chips can you lose?', sum: [['You can lose', 20], ['Their chips', 300]], options: [
        { label: '300', why: 'The other player can match only your 20.' },
        { label: '20', right: true, why: 'Your stack is the limit for both of you. The rest of the 300 stays with the other player.' },
      ] },
      { kind: 'hand', ask: 'UTG is all-in for 80 chips. What do you do?', pos: 'BTN', hole: ['Kd', 'Qs'], acts: [['UTG is all-in for 80', 'HJ folds', 'CO folds']], stacks: { UTG: 80, BTN: 200 }, options: [
        { do: 'calls', g: 'red', why: 'A-A, K-K, Q-Q, A-K and A-Q are all ahead of you, and it costs 80 chips.' },
        { do: 'folds', g: 'green', why: 'K-Q is good for a first raise and poor for a call of 80. Wait for a hand that is ahead.' },
      ] },
      { kind: 'hand', ask: 'A short player is all-in for 12. What do you do?', pos: 'BB', hole: ['Js', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO is all-in for 12', 'BTN folds', 'SB folds']], stacks: { CO: 12, BB: 200 }, options: [
        { do: 'folds', g: 'blue', why: 'Too careful. A player with 12 chips goes all-in with many worse hands.' },
        { do: 'calls', g: 'green', why: 'You add 10 for a pot of 25 after your call. J-J is ahead of most hands that a short player plays.' },
      ] },
    ],
    tryIt: 'Before you call an all-in, name two hands you beat that would play this way.',
  },
  {
    id: 'stacks', part: 'Bets and stacks', title: 'Few chips or many', idea: 'Count your stack in BB. It tells you which hands to play and how.',
    points: [
      'Stack in BB: your chips divided by the BB. 40 chips is 20 BB.',
      'You can win or lose only the smaller of two stacks. This is the effective stack.',
      'About 5 BB or less: go all-in or fold. After a raise to 6, you have too little left to fold.',
      'Many chips on both sides: pairs and suited cards gain, because one big hand can win a whole stack.',
    ],
    example: { hole: ['6h', '6d'], text: 'You are on the BTN with 8 chips, which is 4 BB, and all players fold to you. An all-in now can win the blinds, and it leaves you no hard choice on the flop.' },
    spots: [
      { kind: 'choice', ask: 'You have 200 chips. The only other player in the hand has 30. What is the most you can lose?', sum: [['You can lose', 30], ['You keep', 170]], options: [
        { label: '200', why: 'The other player can match only 30 of your chips.' },
        { label: '30', right: true, why: 'The smaller stack sets the limit. Play this hand as if you both have 30 chips, which is 15 BB.' },
        { label: '230', why: 'You cannot lose more than you have, and here the limit is lower still.' },
      ] },
      { kind: 'hand', ask: 'You have 8 chips left. All players before you fold. What do you do?', pos: 'CO', hole: ['Ah', 'Td'], acts: [['UTG folds', 'HJ folds']], stacks: { CO: 8, BTN: 200, SB: 200, BB: 200 }, options: [
        { do: 'is all-in for 8', g: 'green', why: 'Strong enough for 4 BB. You win 3 chips when they fold, and you see all five cards when they call.' },
        { do: 'calls', g: 'blue', why: 'A limp costs a quarter of your stack and cannot win the blinds.' },
        { do: 'folds', g: 'blue', why: 'Too careful. The blinds take 3 chips each round, and A-10 is better than most hands you will see.' },
      ] },
      { kind: 'hand', ask: 'You have 8 chips left. All players before you fold. What do you do with this hand?', pos: 'CO', hole: ['Jh', '4d'], acts: [['UTG folds', 'HJ folds']], stacks: { CO: 8, BTN: 200, SB: 200, BB: 200 }, options: [
        { do: 'is all-in for 8', g: 'red', why: 'Few chips do not make a weak hand good. A player who calls is most often ahead of J-4.' },
        { do: 'folds', g: 'green', why: 'You can wait a few hands for an ace, a pair or two high cards.' },
      ] },
    ],
    tryIt: 'At the start of each hour, count your stack in BB.',
  },
  {
    id: 'foldmath', part: 'Bets and stacks', title: 'How often must a bluff work?', idea: 'Divide your bet by the pot after your bet. That is how often a bluff must work.',
    points: [
      'Bet half the pot, 5 into 10: 5 / 15 = 33%, so 1 time in 3.',
      'Bet the full pot, 10 into 10: 10 / 20 = 50%, so 1 time in 2.',
      'Bet a third of the pot: 25%. A small bluff needs fewer folds.',
      'Turn it round: if you fold more often than this, each bluff against you makes chips.',
    ],
    figure: 'sizes',
    spots: [
      { kind: 'choice', ask: 'You bluff 20 into a pot of 20. How often must it work to pay for itself?', chips: { pot: 20, bet: 20 }, bars: [{ label: 'It must work', v: 0.5, tone: 'good' }], options: [
        { label: '33%', why: 'This is for a bet of half the pot.' },
        { label: '50%', right: true, why: '20 / 40 = 50%. You risk 20 to win 20.' },
        { label: '100%', why: 'It can fail half of the time and still cost nothing on average.' },
      ] },
      { kind: 'choice', ask: 'You bluff 10 into a pot of 30. How often must it work?', chips: { pot: 30, bet: 10 }, bars: [{ label: 'It must work', v: 0.25, tone: 'good' }], options: [
        { label: '25%', right: true, why: 'Add your bet first: 10 / 40 = 25%.' },
        { label: '33%', why: 'You divided by the pot before your bet. Add the 10 chips first.' },
        { label: '10%', why: 'You risk 10 to win 30. 1 time in 10 is not enough.' },
      ] },
    ],
    tryIt: 'Before a bluff, say the figure. Then ask if this player folds that often.',
  },
  {
    id: 'average', part: 'Bets and stacks', title: 'What a choice is worth (EV)', idea: 'Each choice has an average result, its expected value (EV). Take the best EV, not the best dream.',
    points: [
      'EV = chance to win x what you win, minus chance to lose x what you lose.',
      'Call 10 to win 40 with a 30% chance: 0.3 x 40 = 12, minus 0.7 x 10 = 7. The EV of the call is +5 chips.',
      'The EV of a fold is 0. Chips that you put in before do not count any more.',
      'A good choice can lose tonight. Over many nights the EV shows.',
    ],
    spots: [
      { kind: 'choice', ask: 'You call 20 to win 60, and you win 1 time in 4. What is the EV of the call?', bars: [{ label: 'You win 60', v: 0.25, tone: 'good' }, { label: 'You lose 20', v: 0.75, tone: 'bad' }], options: [
        { label: '40 chips', why: 'You counted only the wins.' },
        { label: '0 chips', right: true, why: '0.25 x 60 = 15, minus 0.75 x 20 = 15. A call and a fold are equal.' },
        { label: 'Minus 20 chips', why: 'This is the result when you lose, not the average.' },
      ] },
      { kind: 'choice', ask: 'A call has an EV of +3 chips. You make it and lose. Was it a mistake?', options: [
        { label: 'No', right: true, why: 'The choice was good and the card was bad. Make the same call next time.' },
        { label: 'Yes, because it lost', why: 'One result says little. The EV decides.' },
      ] },
    ],
    tryIt: 'After a big hand, work out the EV once. Do it at home, not at the table.',
  },
  {
    id: 'lastcall', part: 'Bets and stacks', title: 'The last call', idea: 'On the river no card is left to come. Call when you win often enough for the price.',
    points: [
      'A bet of a quarter of the pot: you must win 1 time in 6. Half of the pot: 1 time in 4. The full pot: 1 time in 3.',
      'A medium pair beats a bluff and little more. Ask if this player has a hand that missed.',
      'Look for draws that missed. If there are none, a bluff is less likely.',
      'Small bet: call with a pair. Big bet: fold a medium pair at most home tables, where big river bets are seldom bluffs.',
    ],
    example: { board: ['Qh', 'Td', '6h', '5c', '2s'], text: 'The hearts on the flop did not become a flush. A player with two hearts has nothing now, and can win only with a bet.' },
    spots: [
      { kind: 'choice', ask: 'The pot is 20 and a player bets 10 on the river. How often must you win for a call to pay for itself?', chips: { pot: 20, bet: 10, call: true }, bars: [{ label: 'You must win', v: 0.25, tone: 'good' }], options: [
        { label: '1 time in 2', why: 'You pay 10 to win 30, so you can lose more often than you win.' },
        { label: '1 time in 3', why: 'Count your own call too: 10 / (20 + 10 + 10).' },
        { label: '1 time in 4', right: true, why: 'You pay 10 for a pot of 40 after your call: 25%. Lose three times and win once, and you are level.' },
      ] },
      { kind: 'hand', ask: 'It is the river, and the BB makes a small bet. What do you do?', pos: 'BTN', hole: ['Ts', '9s'], board: ['Qh', 'Td', '6h', '5c', '2s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB bets 4']], options: [
        { do: 'calls', g: 'green', why: 'You pay 4 for a pot of 21 after your call: 19%. The hearts missed, so a bluff is possible.' },
        { do: 'raises to 12', g: 'blue', why: 'A bluff folds and a queen calls. A raise wins nothing more from the hands you beat.' },
        { do: 'folds', g: 'blue', why: 'Too careful. You need to win only about 1 time in 5.' },
      ] },
      { kind: 'hand', ask: 'The same hand, but the BB bets the size of the pot. What do you do?', pos: 'BTN', hole: ['Ts', '9s'], board: ['Qh', 'Td', '6h', '5c', '2s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB bets 13']], options: [
        { do: 'calls', g: 'red', why: 'You pay 13 for a pot of 39 after your call: 33%. A big bet shows a queen or better more often than a missed draw.' },
        { do: 'folds', g: 'green', why: 'The cards are the same, but the price is not. A pair of 10s beats only a bluff here.' },
      ] },
    ],
    tryIt: 'On the river, say "1 time in 3" or "1 time in 4" before you call.',
  },
  {
    id: 'combos', part: 'Ranges', title: 'Count the hands', idea: 'Not all hands come equally often. Count the ways to make each one.',
    points: [
      'A pocket pair: 6 ways. A-K: 16 ways, 4 of one suit and 12 of two suits.',
      'So A-K comes more often than A-A and K-K together: 16 ways against 12.',
      'Cards that you see take ways away. With an ace on the board, A-A has 3 ways left.',
      'Your own cards count too. When you hold an ace, fewer players hold one.',
    ],
    spots: [
      { kind: 'choice', ask: 'How many ways are there to hold J-J?', sum: [['J-J', 6], ['A-K', 16]], options: [
        { label: '4', why: 'There are four jacks. Two of them make a pair in 6 ways.' },
        { label: '6', right: true, why: 'Four jacks give six different pairs.' },
        { label: '12', why: 'This is for two pairs, for example J-J and 10-10 together.' },
      ] },
      { kind: 'choice', ask: 'The board is K-7-2. How many ways are left to hold K-K?', sum: [['Before the flop', 6], ['Now', 3]], board: ['Kc', '7d', '2s'], options: [
        { label: '3', right: true, why: 'Three kings are left, and they make 3 pairs.' },
        { label: '6', why: 'This is before the flop. One king is on the board now.' },
        { label: '1', why: 'For that, two kings must be out of the deck.' },
      ] },
    ],
    tryIt: 'When a player shows strength, compare: how many big pairs, and how many A-K?',
  },
  {
    id: 'ranges', part: 'Ranges', title: 'Think in ranges', idea: 'You cannot know the two cards of a player. You can know the group of hands. That is enough.',
    points: [
      'A range is all the hands that a player can have here.',
      'Start with the seat. In our chart, a first raise is about 1 hand in 12 from UTG, and 1 in 3 from the BTN.',
      'Do not pick one hand. Ask how your hand does against the whole group.',
      'You have a range too. Other players read your actions in the same way.',
    ],
    figure: 'opens',
    spots: [
      { kind: 'choice', ask: 'A careful player raises from UTG. Which group fits best?', options: [
        { label: 'Only A-A and K-K', why: 'Too small. Careful players raise a few more hands than that.' },
        { label: 'Good pairs, A-K, A-Q and a few more', right: true, why: 'A small, strong group. Any one hand in it is only a guess.' },
        { label: 'Any two cards', why: 'A careful player folds most hands from the first seat.' },
      ] },
      { kind: 'choice', ask: 'You hold Q-Q. A player has A-A, K-K or A-K, and all chips go in before the flop. How often do you win?', bars: [{ label: 'Against A-K (16 ways)', v: 0.55 }, { label: 'Against A-A, K-K (12 ways)', v: 0.19 }, { label: 'Together', v: 0.4, tone: 'good' }], options: [
        { label: 'About 20%', why: 'This is against the two pairs alone. A-K comes more often than both of them together.' },
        { label: 'About 40%', right: true, why: 'You win 55% against A-K (16 ways) and 20% against the pairs (12 ways). Together: about 40%.' },
        { label: 'About 80%', why: 'This is against a smaller pair. No smaller pair is in this group.' },
      ] },
    ],
    tryIt: 'After each first raise, name the worst hand that this player raises from that seat.',
  },
  {
    id: 'narrow', part: 'Ranges', title: 'Make the range smaller', idea: 'Each action takes hands out of the range. By the river, only a few groups are left.',
    points: [
      'Before the flop: the seat and the raise give the first group.',
      'On the flop: a call takes out most hands that missed, and many of the best hands.',
      'On the turn: a second call takes out weak pairs and weak draws.',
      'On the river: a big bet leaves strong hands, and draws that missed.',
      'Never put a hand back. If it did not fit on the flop, it does not fit on the river.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player calls your raise, calls your bet on K-8-3 and calls again on the turn. Which hand fits best?', board: ['Kc', '8d', '3s', '5h'], options: [
        { label: 'J-10', why: 'It missed this flop, so it folds to the first bet.' },
        { label: 'A-A', why: 'It raises again before the flop. The call there makes it unlikely.' },
        { label: 'K-10', right: true, why: 'A good pair with a medium kicker: good enough to call twice, not good enough to raise.' },
      ] },
      { kind: 'choice', ask: 'Two hearts came on the flop, and no third one came. A player called the flop and the turn, and now bets the full pot. Which hands fit?', board: ['Kh', '8h', '3s', '5c', '2d'], options: [
        { label: 'Strong hands, and flush draws that missed', right: true, why: 'Both like a big bet: one for value, one as a bluff. Medium hands check.' },
        { label: 'Medium pairs', why: 'A medium pair wants a cheap showdown, so it checks.' },
        { label: 'Any two cards', why: 'Two calls took out most hands already.' },
      ] },
    ],
    tryIt: 'Follow one player for one hand. On each street, name a hand that you can take out.',
  },
  {
    id: 'stats', part: 'Stats', title: 'Read the player figures', idea: 'Two figures show most of a style: how many hands a player plays, and how many of them start with a raise.',
    points: [
      'VPIP: the share of hands where a player puts chips in by choice before the flop. With 6 players, about 25% is solid.',
      'PFR: the share of hands with a raise before the flop. Close to VPIP: this player raises or folds.',
      'High VPIP and low PFR: a player who calls a lot. Bet your good hands, and do not bluff.',
      'Aggression: bets and raises divided by calls, after the flop. Above 1 means more bets than calls.',
      'Find these figures in Players, Stats.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player has a VPIP of 60 and a PFR of 4. Which plan fits?', bars: [{ label: 'Plays (VPIP)', v: 0.6 }, { label: 'Raises (PFR)', v: 0.04, tone: 'bad' }], options: [
        { label: 'Bluff often', why: 'This player calls with most hands. A bluff needs folds.' },
        { label: 'Bet good hands bigger, and do not bluff', right: true, why: 'Worse hands pay you. That is where your chips come from.' },
        { label: 'Fold more to their calls', why: 'Their calls are wide and weak. A raise from them is the thing to fear.' },
      ] },
      { kind: 'choice', ask: 'A player has a VPIP of 12 and raises before the flop. You hold K-10. What do you do?', bars: [{ label: 'Plays', v: 0.12 }, { label: 'Folds', v: 0.88 }], options: [
        { label: 'Fold', right: true, why: 'Only strong hands are in this range, and many of them have a better king.' },
        { label: 'Call, to see the flop', why: 'You hit a king and still lose to A-K and K-Q.' },
      ] },
    ],
    tryIt: 'Look up the VPIP of two players in Stats before your next game.',
  },
  {
    id: 'luck', part: 'Stats', title: 'Luck and small samples', idea: 'One night proves little. Count the chances before you trust a figure.',
    points: [
      'A 55% favourite still loses 45 times in 100.',
      'With fewer than 15 chances, a rate is an early sign at most.',
      'Your result over one night is mostly luck. Your choices are not.',
      'Look for patterns over many games. Nightcap counts them in Players, Stats.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player folded to 3 flop bets out of 3. What do you know?', options: [
        { label: 'This player always folds', why: 'Three folds in a row happen to every player.' },
        { label: 'Very little yet', right: true, why: '3 chances are too few. Bluff a little more, and keep counting.' },
      ] },
      { kind: 'choice', ask: 'You are an 80% favourite in three all-ins. How often do you win all three?', bars: [{ label: 'You win one', v: 0.8 }, { label: 'You win two', v: 0.64 }, { label: 'You win three', v: 0.51, tone: 'good' }], options: [
        { label: 'About half of the time', right: true, why: '0.8 x 0.8 x 0.8 = 51%.' },
        { label: 'About 80% of the time', why: 'This is for one all-in. Three in a row are harder.' },
        { label: 'Almost always', why: 'You lose at least one of them about half of the time.' },
      ] },
    ],
    tryIt: 'Judge your night by three choices, not by your chips.',
  },
];
