/* The longer explanation of each Rules lesson. It opens on a tap, so the first screen of a lesson stays short. */
import type { More } from '../more';

export const RULES_MORE: Record<string, More[]> = {
  play: [
    { head: 'What you are playing for', text: 'Every chip that anybody bets goes into one pile in the middle, the pot, and at the end of the hand one player takes it. You do not have to win many hands to do well, as long as the pots you win are bigger than the ones you lose.' },
    { head: 'One bet, two endings', sum: [['In the pot', 20], ['The bet', 15], ['The other player pays', 15]], text: 'Say that two players are left and one of them bets 15 into a pot of 20. If the other gives up, the player who bet takes the pot, whatever the cards were. If the other pays the 15 too, the pot grows to 50 and the hand goes on, either to the next card or to the showdown.' },
    { head: 'Why players give up so often', text: 'Staying in costs chips each time somebody bets, while giving up costs nothing more. Two random cards are weak most of the time, so good players let most of their hands go before the flop and wait for a better one.' },
  ],
  streets: [
    { head: 'Why there are blinds', text: 'If nobody had to pay, everybody could wait all night for perfect cards. The blinds put 3 chips in the middle before the deal, so there is always something to win. They count as bets, which is why the SB and the BB only pay the difference when they want to stay in.' },
    { head: 'When a round of betting ends', steps: ['The first player calls 2.', 'The next player raises to 6.', 'The SB and the BB fold.', 'The first player calls 4 more.'], text: 'A round is over when everybody who is still in has had a turn and has put in the same amount. The first player had already called 2, but the raise opened the round again and asked for 4 more. Now both have 6 in, so the flop can come.' },
    { head: 'The BB gets the last word', text: 'Before the flop the BB acts last. If nobody raises, the BB has already paid enough and can check to see the flop, but may also raise. That is why the dealer waits for the BB before the flop comes.' },
  ],
  hands: [
    { head: 'Why this order', text: 'A hand ranks higher when it is harder to make. If you always stay until the river, you end up with exactly one pair about 44 times in 100 and with two pair about 24 times. A straight comes about 5 times in 100 and a flush about 3 times, and that is why a flush beats a straight.' },
    { head: 'Same kind of hand', text: 'When two players both have a pair, you compare the pairs first and look at the side cards only if the pairs are the same. A pair of 10s with a 4 beside it therefore beats a pair of 9s with an ace.' },
    { head: 'Two pair and full houses', text: 'With two pair, the higher pair is compared first, so K-K-3-3 beats Q-Q-J-J. In a full house the three equal cards count first, which means that 8-8-8-2-2 beats 7-7-7-A-A.' },
  ],
  five: [
    { head: 'A way to find your five', steps: ['Look for five cards of one suit.', 'Look for five values in a row.', 'Look for cards of the same value.', 'Fill up to five with the highest cards left.'], text: 'Go through all seven cards in this order and you will not miss much. New players mostly overlook a straight that uses only one of their own cards, because they look at their two cards first and at the board second.' },
    { head: 'When your two pair disappears', hole: ['5s', '4s'], board: ['9d', '5c', '4h', 'Kd', 'Kc'], text: 'You had two pair on the flop, but the board then brought two kings. Your best five are now K-K-5-5-9, so your 4s no longer count, and somebody with 10-10 wins with K-K-10-10-9.' },
    { head: 'A quick check for straights', text: 'Every straight has a 5 or a 10 in it. If you see neither on the board, a player can only have a straight by holding one of them, which makes it less likely.' },
  ],
  names: [
    { head: 'Why a set is worth more than trips', text: 'Both are three of a kind, but a set is hidden, because the board shows only one card of that value. With trips everybody can see the pair on the board and gets careful, and another player can even hold the fourth card with a better kicker than yours.' },
    { head: 'Other pairs', hole: ['Ah', '8h'], board: ['Kc', '8s', '4d'], text: 'Here you have middle pair, because your 8 matches the second highest card on the board. With a 4 you would have bottom pair. A pocket pair that is higher than every card on the board, such as A-A here, is called an overpair, and it beats top pair.' },
    { head: 'How many cards help a draw', text: 'With four cards of one suit you need one more, and 9 of the 13 are still out there. With four values in a row, such as 6-7-8-9, any 5 or any 10 helps you, which makes 8 cards. Both draws miss more often than they hit, even when you see the turn and the river.' },
  ],
  seats: [
    { head: 'The order changes after the flop', board: ['Qd', '8c', '3s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB checks'], ['BB checks', 'HJ checks']] }, text: 'Before the flop UTG goes first and the BB last. After the flop the first player to the left of the button who is still in starts. The SB has folded here, so the BB goes first, then the HJ, and you act last on the button.' },
    { head: 'More players, or fewer', text: 'The BTN, the SB and the BB are always there. At a bigger table there are more seats between UTG and the HJ, and at a smaller one some of the middle names are left out. With only two players the button pays the SB, acts first before the flop and last after it.' },
    { head: 'What a full round costs', text: 'At a table of six you are the SB once and the BB once in six hands, which costs 3 chips. That is all you pay if you fold every hand in the round, so you never have to hurry.' },
  ],
  slang: [
    { head: 'The nuts can change', board: ['Kc', '7d', '2s', '7h'], text: 'On the flop, K-K was the nuts, because it made three kings. The second 7 on the turn changed that, since 7-7 now makes four of a kind. Look again after each new card.' },
    { head: 'A gutshot next to a better draw', text: 'With 9-8 on Q-J-3 only a 10 helps you, so there are 4 cards. With 10-9 on Q-J-3 a king or an 8 completes the straight, which gives you 8 cards. The second draw comes in twice as often, although both are called a straight draw.' },
    { head: 'Three more words', text: 'Your stack is all the chips in front of you. A rainbow flop has three different suits, so nobody has a flush draw yet that needs only one card. When only two players are left in a hand, they are heads-up.' },
  ],
  sidepots: [
    { head: 'Build the pots from the smallest stack', steps: ['Ann is all-in for 20.', 'Ben is all-in for 50.', 'Cat calls with 100 in front.'], sum: [['Main pot, 3 x 20', 60], ['Side pot, 2 x 30', 60]], text: 'Take 20 from each player first, because that is all that Ann can match. Ben has 30 more, so Ben and Cat play for another 60. Cat puts in only 50 and keeps the rest, since nobody can match it.' },
    { head: 'Who wins which pot', text: 'Start with the side pot and compare only the players who paid into it, then go to the main pot and compare all of them. If Ann has the best hand, she takes 60 and the better hand of Ben and Cat takes the other 60. So Ben can lose to Ann and still win a pot.' },
    { head: 'When the others keep betting', text: 'You can be all-in on the flop while two players go on betting. Those bets go into the side pot and do not concern you. You keep your cards until the showdown, and nobody can make you fold.' },
  ],
  raises: [
    { head: 'Raise to, or raise by', text: '"Raise to 20" means that your bet is 20 in total. "Raise by 20" over a bet of 10 would mean 30. Players mix these up all the time, so say "to" and the total, and nobody has to ask.' },
    { head: 'How the smallest raise grows', steps: ['The BB is 2.', 'A player raises to 6, which adds 4.', 'The next player raises to 18, which adds 12.', 'Another raise has to add 12 or more, so it goes to at least 30.'], text: 'Only the last raise counts. After two or three raises the smallest next one is often a big part of your stack, and at that point many players choose between a fold, a call and all-in.' },
    { head: 'When an all-in is not a full raise', text: 'A player bets 10, you call, and the next player goes all-in for 15. That adds only 5, which is less than a full raise. Under the standard rule you can call the extra 5 or fold, but you cannot raise again, because you have already had your turn.' },
  ],
  showdown: [
    { head: 'After the first player shows', text: 'The others follow to the left, one after another. If you can beat what you see, turn your cards over. If you cannot, you may muck without showing, and most tables leave it at that.' },
    { head: 'You need both cards to win', text: 'To win a pot at the showdown you have to show both of your cards, even if only one of them matters. Do not let go of them until the pot has been pushed to you, because a hand that touches the folded cards can be lost.' },
    { head: 'Do not make them wait', text: 'If you know that you have the best hand, show it at once. Letting somebody believe for a while that they have won is called a slow roll. It is allowed, but nobody at the table will like it.' },
  ],
  tablerules: [
    { head: 'The smaller stack sets the limit', text: 'If you have 40 chips and the other player has 200, the two of you are playing for 40 each. Their other 160 cannot hurt you in this hand and you cannot win them, so look for the smaller of the two stacks before you bet.' },
    { head: 'When to buy more chips', text: 'You can top up between two hands, up to the limit that the host has set. With more chips you win more when you get a very good hand, but you can also lose more in one go. Bring back only what you decided to spend before the game.' },
    { head: 'Stacks that everybody can count', text: 'Make piles of 10 or 20 chips of the same colour. If somebody who is in the hand asks how much you have, let them see the piles or count them out, because they need that number to choose.' },
  ],
  house: [
    { head: 'The straddle', text: 'A straddle is an extra bet that a player makes before the flop without having to, and it is often twice the BB. The others then have to call 4 where they would have called 2, so the pot grows faster and everybody has fewer bets left.' },
    { head: 'The 7-2 bounty', text: 'When it is on, a player who wins a pot with 7-2 gets a fixed number of chips from each of the others. It pays people to play the worst hand in the game, so there is more bluffing. Ask how much it is, and if the two cards have to be of different suits.' },
    { head: 'A board that runs twice', text: 'When two players are all-in before the river, they can agree to deal the missing cards two times. Each board then decides half of the pot. On average nobody gains by it, but you are less likely to lose everything to one card.' },
  ],
  manners: [
    { head: 'What a clean turn looks like', steps: ['Wait until the player before you has acted.', 'Say what you do and the total.', 'Move all the chips in one go.', 'Put them in front of you, where they can be counted.'], text: 'Do not throw the chips into the middle, because then nobody can check if the amount was right. The dealer pulls them in when the round is over.' },
    { head: 'One big chip', text: 'If the bet is 4 and you put in one chip worth 25 without a word, most tables treat it as a call and give you change. If you wanted to raise, you had to say so before the chip touched the table.' },
    { head: 'Take your time, but not every time', text: 'Nobody minds if you think for a while about a big bet. If you do it before every small fold, the table plays fewer hands and people get annoyed. Follow the action while you wait, and you will usually know what to do when your turn comes.' },
  ],
  wrong: [
    { head: 'What to do first', steps: ['Say "stop" before anybody else acts.', 'Leave the cards and the chips where they are.', 'Tell the table what you saw.', 'Let the host decide, and play on.'], text: 'Most mistakes are easy to repair while everything is still in its place. Once the next card is out or the chips are mixed, nobody can say for sure what happened.' },
    { head: 'Count the pot again', sum: [['Two players put in 6', 12], ['The blinds that folded', 3], ['Flop bet of 8 and a call', 16]], text: 'If the pot looks wrong, go back through the hand and add up what each player put in on each street. Here it has to be 31. This takes less time than an argument, as long as you do it before the next card.' },
    { head: 'Deal again, or play on', text: 'If somebody got too many cards or was left out, most tables deal again when they notice it before the betting has started. Once a few players have acted, the hand usually goes on and only the wrong hand is out. Agree on this before the first deal, so that nobody argues about it over a big pot.' },
  ],
};
