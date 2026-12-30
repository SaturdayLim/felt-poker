/* The longer explanation of each Basic strategy lesson. */
import type { More } from '../more';

export const BASIC_MORE: Record<string, More[]> = {
  mistakes: [
    { head: 'What a small call costs', text: 'Ten weak calls before the flop cost you 20 chips in a night, which is a tenth of a 200 stack. The bigger loss comes later, because a weak hand that hits a small piece of the flop makes you pay again.' },
    { head: 'Bluff only somebody who can fold', text: 'A bluff wins when the other player lets a better hand go. If you have watched somebody call with a small pair three times tonight, they will do it a fourth time. Stop bluffing that player, and bet your good hands against them instead.' },
    { head: 'Find out which one is yours', text: 'Hardly anybody makes all five mistakes equally often. After the game, think of the two biggest pots that you lost and ask which of the five came first. Work on that one at the next game and leave the others for later.' },
  ],
  position: [
    { head: 'What the last seat shows you', hole: ['Ks', '9s'], board: ['9d', '6s', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] }, text: 'Both players have checked, so your pair of 9s is probably the best hand and you can bet about 6. If you had the same cards in the SB, you would have to act first, without knowing if somebody behind you is about to raise.' },
    { head: 'You can take a free card', text: 'When everybody checks to you and you have only a draw, you can check too and see the next card without paying. A player who acts first cannot do that, because after their check somebody else may still bet.' },
    { head: 'When you have to act first', text: 'You will be out of position in the blinds, and that is part of the game. Play fewer hands there, keep the pot small with a medium hand, and check to the player who raised, because they will often bet for you.' },
  ],
  starting: [
    { head: 'Why these hands are good', text: 'A big pair is often the best hand without any help. Two big cards make top pair with a good kicker. Small pairs and close cards of one suit rarely win on their own, but now and then they make a hand that wins a big pot. K-7 does none of these things well.' },
    { head: 'What one suit is worth', text: 'Two cards of one suit make a flush by the river only about 6 times in 100, and that is if you never fold. So the suit is a small extra. It can make a close hand good enough to play, but it does not rescue a hand like J-4.' },
    { head: 'How many hands you will play', text: 'With the chart in this lesson you raise about 1 hand in 12 as UTG and about 1 in 3 on the BTN. If you find yourself in half of all pots, you are playing too many, even if the cards seem to be kind to you tonight.' },
  ],
  open: [
    { head: 'Why 3 BB', text: 'There are only 3 chips to win before anybody enters. If you raise to 4, the BB pays 2 more and nearly always comes along. If you raise to 20, you risk far too much for those 3 chips, and only very strong hands will call you. A raise to 6 sits well between the two.' },
    { head: 'What happens after a limp', text: 'When you only call 2, the players behind you get a cheap look too, and the BB may see the flop for nothing. You then play against three or four hands that could be anything. A raise leaves you with one or two players, and you know that they liked their cards enough to pay.' },
    { head: 'Two players have limped', hole: ['Ah', 'Js'], hand: { pos: 'BTN', acts: [['UTG calls', 'HJ folds', 'CO calls']] }, sum: [['Your normal raise', 6], ['2 for each limper', 4]], text: 'Raise to 10. With 6 you would give both of them a cheap call, because they already have 2 in and the pot is bigger than usual. The two extra BB make them choose, and you act last after the flop if they stay.' },
  ],
  facing: [
    { head: 'Look at the seat that raised', text: 'A player who raises as UTG has five others still to act, so they usually have a strong hand. The same raise from the BTN can be a third of all hands. You can therefore call or raise back a little more often against a late seat, and you should fold more against an early one.' },
    { head: 'What a small pair needs', text: 'You hit about 1 time in 8, so eight calls cost 48 chips and one of them works. That one has to win back about 48. It is only possible when both of you still have plenty of chips, so call with a small pair when the smaller stack is 100 or more, and fold it when stacks are short.' },
    { head: 'Raise back with a big pair', hole: ['Qs', 'Qd'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6']] }, text: 'Raise to 18. Weaker pairs and hands such as A-J may pay to see the flop, and if the CO calls, the pot is already 39. If you only call, you win less from those hands, and the blinds can come in cheaply.' },
  ],
  blinds: [
    { head: 'The same raise, two prices', text: 'After a raise to 6 there are 9 chips in the pot. The BB pays 4 to play for them, and nobody is left to raise after the call. The SB pays 5 for the same 9, with the BB still to act. That is why a hand like K-J of two suits can be a call in one blind and a fold in the other.' },
    { head: 'A good price is not a good hand', text: 'Even in the BB you should fold hands like 9-3 or J-2 to a raise. The 4 chips look cheap, but you will miss most flops, and when you hit a small pair you will not know if it is good. The 2 chips you already paid are gone either way.' },
    { head: 'After you call in the BB', hole: ['Ts', '9c'], board: ['Td', '6h', '2c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5']] }, text: 'You checked to the player who raised, which is normal, because they will often bet with nothing. Now you have top pair, so call the 5. A raise would mostly chase away the hands that you beat.' },
  ],
  kicker: [
    { head: 'What the better kicker is worth', text: 'If all the chips go in before the flop with A-7 against A-K, the A-7 wins only about 1 time in 4. An ace on the flop makes it worse for you, because now both of you have a pair of aces and you are the one who pays.' },
    { head: 'When the kicker does not play', hole: ['Ac', '7h'], board: ['As', 'Kd', 'Qh', '9c', '4s'], text: 'Your best five are A-A-K-Q-9. Somebody with A-5 has the same five, so you would split the pot. A weak kicker only hurts when the other one is high enough to be among the best five, and here that would be a 10 or a jack.' },
    { head: 'Weak aces that you can play', text: 'A-7 of one suit is better than A-7 of two suits, because it can make the highest flush. Raise it in a late seat when nobody has come in yet. If all you have after the flop is a pair of aces, still treat it with care.' },
  ],
  actions: [
    { head: 'Who does it matters', text: 'A raise from a player who has folded for an hour means far more than one from somebody who raises every second hand. Before you decide what an action says, ask how often this player does it.' },
    { head: 'Put the actions together', steps: ['They call your bet on the flop.', 'They check the turn and call again.', 'A third heart comes on the river.', 'They suddenly bet big.'], text: 'Two calls fit a medium pair or a draw. The heart came and they stopped waiting for you to bet, so the draw is the hand that explains all four steps. One action tells you little, while the whole line often leaves only one or two hands.' },
    { head: 'Check your guess', text: 'When the hand is over and the cards are shown, go back and see if the actions fit. You learn the most from the hands that you have folded, because you have time to watch and nothing to lose.' },
  ],
  board: [
    { head: 'Three questions for each flop', steps: ['How many cards have the same suit?', 'How close are the values to each other?', 'Is there a pair on the board?'], text: 'Two of one suit mean that a flush draw is possible, and close values mean straights and straight draws. A pair on the board makes trips and full houses possible, but it also means that fewer players can have hit it.' },
    { head: 'One card changes the picture', hole: ['Qh', 'Kd'], board: ['Qs', '8s', '5d', '2s'], text: 'On the flop your pair of queens was very likely the best hand. The third spade lets anybody with two spades beat you, and you have none yourself. Your pair can still be good, but keep the pot small from here.' },
    { head: 'The same cards on two boards', text: 'With A-A on K-7-2 of three suits you can bet with an easy mind, because the only hands ahead of you are two pair and sets, and those are rare. On J-10-9 with two hearts, some players already have a straight and many others have a draw, so the same aces need a bigger bet and a lot more care.' },
  ],
  value: [
    { head: 'Name the hands that pay you', hole: ['Kh', 'Qc'], board: ['Qd', '8s', '3c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Q-J, Q-10, an 8 and a pair such as 9-9 can all call a bet of 5, and you beat all of them. Only A-Q, two pair and sets are ahead. When the first list is this much longer than the second, bet.' },
    { head: 'What three bets add', sum: [['Before the flop', 13], ['Flop, bet 4 and a call', 8], ['Turn, bet 10 and a call', 20], ['River, bet 20 and a call', 40]], text: 'With three modest bets a pot of 13 grows to 81. If you check on every street because you are afraid to lose the other player, you win only the 13. With a strong hand, start on the flop, since a street that you miss cannot be made up later.' },
    { head: 'When to stop', text: 'With a medium pair, one bet is often enough, because after that mostly better hands still call. Ask the same question again on each street, and when you can no longer name a worse hand that would call, check.' },
  ],
  betsize: [
    { head: 'Work out the share quickly', text: 'Halve the pot first and go from there. If the pot is 28, half is 14, a third is a bit over 9 and two thirds is about 19. Nobody needs the exact number, so round it to chips that are easy to count.' },
    { head: 'What each size asks from a draw', sum: [['The pot', 30], ['You bet a third', 10], ['They pay', 10]], text: 'They pay 10 to win the 40 that are there, so they need to hit about 1 time in 5. A flush draw does that on the next card, so the price is fair for them. If you bet 20, they pay 20 to win 50 and need to hit 2 times in 7, which is more often than they do.' },
    { head: 'See how fast a pot grows', text: 'If you bet two thirds of the pot on each street and get called, a pot of 13 becomes about 30, then 70, then more than 160. That is about 80 chips from each of you. Think of this on the flop, and you will know if your hand is good enough for a pot of that size.' },
  ],
  letgo: [
    { head: 'Look forward, not back', text: 'Say that you have paid 25 so far, the pot is 60 and a call costs 30. Your 25 are part of the 60 now, and a call does not bring them back. What matters is that you pay 30 for a pot of 60, and how often you will win it. The answer would be the same if somebody else had put in your 25.' },
    { head: 'Folds that you can make at once', steps: ['A small pair against a big bet.', 'Two high cards that missed, with a bet and a call before you.', 'One pair when four cards of a suit are on the board and you have none.', 'One pair when a quiet player raises.'], text: 'These come up every night, and most players call because folding feels weak. If you decide now that you fold them, you save the time and most of the chips.' },
    { head: 'Sometimes you will be wrong', text: 'Now and then you will fold the best hand and somebody will show you a bluff. You cannot avoid that without calling far too often. Three wrong calls of 20 cost you 60 chips, and that is usually more than the one pot that you gave away.' },
  ],
  plan: [
    { head: 'Three replies to each bet', steps: ['They fold, and you win the pot.', 'They call, and you need a plan for the next card.', 'They raise, and you need to know if you stay.'], text: 'The first reply needs no plan. Decide about the other two before you bet, because you think more clearly while nobody is waiting for you.' },
    { head: 'A plan from start to end', hole: ['As', 'Qd'], board: ['Qc', '7h', '3s', '5d', 'Kh'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks', 'CO bets 14', 'BB calls'], ['BB checks']] }, text: 'On the flop you planned to bet twice and to slow down if a king came. The 5 changed nothing, so you bet again. The king on the river is your stop card, because K-Q now beats you and weaker queens will hardly call, so check and show your cards.' },
    { head: 'Count the stacks first', text: 'A plan also needs a look at the smaller stack. If a bet and a raise would put all the chips in, you are really deciding about the whole stack now. With one pair and a lot of chips behind, choose a smaller bet or check.' },
  ],
};
