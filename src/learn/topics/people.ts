/* People: what other players believe and want, and how to train your own discipline. */
import type { Lesson } from '../lessons';

export const PEOPLE: Lesson[] = [
  {
    id: 'mind', part: 'Read the table', title: 'What do they believe?', idea: 'The other players see a different game from yours, so ask what this one knows, wants and believes about you.',
    points: [
      'They cannot see your cards. They go by your bets, how fast you act and your last few hands.',
      'If you have folded for an hour, your next raise looks strong. If you have just shown two bluffs, somebody will call your next bet.',
      'Think about what each player wants tonight. One wants to win, another came to gamble or to have fun, and they play to get it.',
      'Remember that you know your own plan, but the others cannot see it.',
    ],
    spots: [
      { kind: 'choice', ask: 'What do you do?', steps: ['You showed a bluff ten minutes ago.', 'Now you have a very strong hand.'], options: [
        { label: 'Check, to look weak', why: 'You may win one more bet with a check, but you win more if you bet, because they doubt you now.' },
        { label: 'Bet it, because they may not believe you', right: true, why: 'They remember the bluff, so they are more likely to call this time.' },
        { label: 'Bet small, to be safe', why: 'They want to call you, so let them pay the full price.' },
      ] },
      { kind: 'choice', ask: 'A player says "I just want to see some cards tonight". What does this tell you?', options: [
        { label: 'This player calls a lot, so do not bluff', right: true, why: 'They came to see flops and will call to get there, so bet your good hands and let them pay.' },
        { label: 'This player folds a lot', why: 'Somebody who wants to see cards will not fold them.' },
      ] },
    ],
    tryIt: 'Before the game, write one line about each player and what they want tonight.',
  },
  {
    id: 'players', part: 'Read the table', title: 'Read the players', idea: 'Watch what a player does with most of their hands, and then do the thing that they handle worst.',
    points: [
      'Some players call with almost everything (a calling station). Bet your good hands bigger against them, and do not bluff.',
      'If a player folds to most bets, bluff them more often, but believe them when they raise.',
      'If a player bets and raises all the time, check your strong hands and let them do the betting.',
      'Wait until you have seen a few hands, because one tells you little. Keep watching after that too, since players change when they lose.',
    ],
    spots: [
      { kind: 'hand', ask: 'The BB calls almost every bet. It is the river, and the BB checks. What do you do?', pos: 'BTN', hole: ['Ac', '5c'], board: ['Kd', '9h', '7s', '3d', '2h'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'bets 8', g: 'red', why: 'You need this player to fold, and they do not. You pay 8 chips to be called by a pair.' },
        { do: 'checks', g: 'green', why: 'You cannot bluff somebody who always calls, but your ace may still win the showdown for free.' },
      ] },
      { kind: 'hand', ask: 'The same player. Now you have two pair on the river. What do you do?', pos: 'BTN', hole: ['Kc', '9c'], board: ['Kd', '9h', '7s', '3d', '2h'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 12', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'This player calls with any pair, so you give up chips when you check.' },
        { do: 'bets 10', g: 'blue', why: 'You are right to bet, but 10 into 49 is small when they are going to call anyway.' },
        { do: 'bets 36', g: 'green', why: 'This is about three quarters of the pot, and a player who calls too much will pay it.' },
      ] },
      { kind: 'choice', ask: 'What now?', steps: ['One player folds to almost every bet.', 'You have top pair and bet.', 'This time they raise.'], options: [
        { label: 'Raise again', why: 'If you raise again, only hands that beat top pair will stay in.' },
        { label: 'Fold to a big raise', right: true, why: 'Somebody who folds that often raises only with a very strong hand.' },
        { label: 'Call to the end, because the player may bluff', why: 'There are players who bluff like this, but this one has done the opposite all night.' },
      ] },
    ],
    tryIt: 'Pick one player, and after ten hands describe in three words how they play.',
  },
  {
    id: 'seat', part: 'Read the table', since: '1.29.0', title: 'Pick your seat', idea: 'Sit with the wild player, who raises a lot, on your right and the quiet one on your left, so you see what the wild one does before you decide.',
    points: [
      'With 6 players, the one on your right acts before you in 5 hands out of 6, so you usually see what they do before you decide.',
      'On the button, the players on your left are the blinds, so quiet ones there let your raises win more often.',
      'If the wild player is on your left, play fewer weak hands, and ask to swap chairs at a break.',
      'When you can choose a game, look for players who call a lot and raise rarely, which usually beats a wild game.',
    ],
    example: { hole: ['Qd', 'Td'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ raises to 16']] }, text: 'The wild player sits on your right, so you see this big raise before you have put anything in, and you can fold for free. If they sat on your left, you might have raised to 6 first and then had to give those chips up.' },
    spots: [
      { kind: 'choice', ask: 'Two chairs are free, one on each side of a player who raises all the time. Which do you take?', options: [
        { label: 'The one where they are on my right', why: 'Some strong players like a very wild player on their left, but for most of us it is easier to see the raise first and then choose whether to play.', right: true },
        { label: 'The one where they are on my left', why: 'They act after you in most hands, so you often put chips in and then face a raise that you did not plan for.' },
        { label: 'Either one, because the cards decide', why: 'The cards are random, but who acts after whom stays the same while you both sit there, and it changes what you know when you decide.' },
      ] },
      { kind: 'choice', ask: 'You are stuck with that player on your left. What do you do with this hand?', hole: ['Qs', '9s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds']] }, steps: ['The player on your left often raises again after a raise.'], options: [
        { label: 'Raise to 6 as you always do', why: 'This player is likely to raise again, and then a hand like this leaves you paying a lot or folding the 6 chips.' },
        { label: 'Fold it and wait for a better one', right: true, why: 'You might raise this from the CO on a quiet night, but here you would often face a raise again and have to give up, so it is better to drop your weaker hands.' },
        { label: 'Call 2 to see a cheap flop', why: 'The flop is unlikely to stay cheap, because a player who raises a lot will often raise when you only call.' },
      ] },
      { kind: 'choice', ask: 'You can play at one of three home games this week. Which one is likely to be the best for you?', options: [
        { label: 'A group that goes all-in all night', why: 'There are chips to win, but your stack can swing a lot and you have to risk it with hands that are only a little ahead.' },
        { label: 'The strongest players you know', why: 'You can learn something there, but they make few mistakes, so it is hard to win chips from them.' },
        { label: 'Friends who call a lot and rarely raise', right: true, why: 'Your good hands get paid and you can see cards without facing many raises, which is a comfortable game to win in.' },
      ] },
    ],
    tryIt: 'Watch where the player who raises most sits, then take a free chair on their left, or ask to swap at a break without saying why.',
  },
  {
    id: 'tells', part: 'Read the table', title: 'Watch, do not guess', idea: 'You can only read a sign from a player if you know how that same player normally behaves.',
    points: [
      'First learn what is normal for them: how fast they act, how much they talk and how they move their chips.',
      'When something changes, wait for the showdown to find out what it meant.',
      'The size of a bet tells you more than a face, because many players bet big with only one kind of hand.',
      'A sign can help you with a close choice, but look at the price and the range first.',
      'To hide your own signs, take the same time and bet in the same way with every hand.',
    ],
    spots: [
      { kind: 'choice', ask: 'What do you do?', steps: ['A loud player goes quiet.', 'Then the same player makes a big bet.', 'You have never seen this before.'], options: [
        { label: 'Fold, because quiet means strong', why: 'You are guessing, because you do not know yet what it means when this player goes quiet.' },
        { label: 'Call, because quiet means a bluff', why: 'This is a guess too, and only a showdown can tell you if it is right.' },
        { label: 'Note it, and decide on the price and the range', right: true, why: 'You have found something to watch, and the next showdown may tell you what it means.' },
      ] },
      { kind: 'choice', ask: 'What is the best way to hide your hand?', options: [
        { label: 'Do the same thing each time', right: true, why: 'If you always act the same, there is nothing for them to read, and it is less work for you too.' },
        { label: 'Look weak when I am strong', why: 'Your friends will see through this in one night, and after that it helps them.' },
      ] },
    ],
    tryIt: 'Watch one player for an hour, and learn only what is normal for them.',
  },
  {
    id: 'sizetells', part: 'Read the table', since: '1.29.0', title: 'What the size gives away', idea: 'Many casual players pick a bet size by how they feel about their hand, so notice when one of them changes their usual size.',
    points: [
      'Learn what each player usually bets compared with the pot, since the same size can mean different things from two people.',
      'A tiny bet into a big pot is often a medium hand or a draw, so raise your good hands and call with your medium ones.',
      'When a quiet or casual player suddenly bets big, expect a strong hand until the cards they show tell you otherwise.',
      'Choose your size from the board, then use it with good and weak hands alike, so that it says nothing about you.',
    ],
    example: { hole: ['Ah', 'Td'], board: ['Th', '7d', '4c', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 7', 'BB calls'], ['BB bets 6']] }, text: 'You have seen this player make small bets like this with middle pairs and draws, and 6 into 27 is far below their usual size. Raise to about 22, because a weaker ten or a draw such as 9-8 may pay it. A call is fine too, but then they see the last card for very little.' },
    spots: [
      { kind: 'choice', ask: 'What is your best move?', hole: ['Ks', 'Jd'], board: ['Kc', '8h', '5d', '3s', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB bets 50']] }, steps: ['The BB usually bets about half the pot.', 'You have twice seen them bet far more than the pot, both times with two pair or better.'], options: [
        { label: 'Fold the pair of kings', right: true, why: 'You tied this size to strong hands by seeing the cards, so one pair is unlikely to be good enough.' },
        { label: 'Call, since a huge bet looks like a bluff', why: 'Some players do bluff this way, but what you have seen from this one says the opposite.' },
        { label: 'Raise, to find out where you stand', why: 'You would pay far more than 50 to learn what those two hands have already shown you.' },
      ] },
      { kind: 'choice', ask: 'What do you do?', hole: ['9s', '9d'], board: ['Kh', '8c', '4s', '3d', '2h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 8', 'BB calls'], ['BB bets 6']] }, steps: ['The BB usually bets more than half the pot.', 'When they bet very small before, they showed a weak pair both times.'], options: [
        { label: 'Fold, because a small bet may be a trap', why: 'The cards you have seen point to a weak pair, and you only need to win about 11 times in 100.' },
        { label: 'Call the 6 chips', right: true, why: 'Your nines beat the weak pairs that this size has meant before, and the price is very good.' },
        { label: 'Raise big, because a small bet is weakness', why: 'The weak pairs will mostly fold, so the hands that call your raise are the ones that beat your nines.' },
      ] },
      { kind: 'choice', ask: 'The raise is 4 times the usual size. What do you do?', hole: ['Ac', 'Js'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ raises to 24', 'CO folds']] }, steps: ['The HJ has always raised to 6 before the flop until now.'], options: [
        { label: 'Call, because a big raise means a weak hand', why: 'You do not know that yet, and a guess like this can cost you a big pot with A-J.' },
        { label: 'Raise again to test them', why: 'Your raise would have to be very big, and you would be putting those chips in with no idea what the new size means.' },
        { label: 'Fold, and watch for the cards they show', right: true, why: 'Folding A-J to a raise this big is cheap, and if the hand reaches a showdown you learn what the size meant.' },
      ] },
    ],
    tryIt: 'Pick one player and, each time they bet, compare the size with the pot, then check it against any cards they show.',
  },
  {
    id: 'talk', part: 'Read the table', since: '1.29.0', title: 'Talk, time and hands', idea: 'Many casual players act weak when they are strong and strong when they are weak, but a sign like that is only a small clue.',
    points: [
      'If they call their own hand bad while they bet, they are often strong.',
      'After a big bet, a player who relaxes and chats is often strong, while a bluffer tends to stay still and quiet.',
      'A call made at once on the flop or turn is often a draw or a medium hand, since a very strong hand makes most players want to raise.',
      'When they grab chips as you start to bet, they are often weak and want you to stop.',
      'Compare each sign with how they normally act, since some people talk in every hand.',
    ],
    example: { hole: ['Kc', 'Qh'], board: ['Qs', '8s', '3d', '2h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 9', 'BB calls'], ['BB checks']] }, text: 'The BB called your flop bet at once, so a draw or a medium hand is likely. Bet again, about 20 into 31, because those hands may still call and a draw has to pay a high price to see the last card. If they raise, the quick call told you the wrong thing and you can fold.' },
    spots: [
      { kind: 'choice', ask: 'What do you do?', hole: ['Ac', 'Qd'], board: ['Qh', '9c', '5s', '3d', '2h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 8', 'BB calls'], ['BB bets 25']] }, steps: ['You have twice seen the BB run down their own hand while betting, and both times they showed two pair or better.', 'Now they say that they probably have to bet, and 25 is a normal size for them.'], options: [
        { label: 'Fold your pair of queens', right: true, why: 'The size says little here, but you have tied this kind of talk to strong hands by seeing the cards, so one pair is unlikely to be good.' },
        { label: 'Call, since they sound unsure', why: 'You would be believing the words, although the cards you have seen from this player say the opposite.' },
        { label: 'Ask what they have before you act', why: 'They can answer whatever they like, and the two hands that you saw already tell you more than the answer would.' },
      ] },
      { kind: 'choice', ask: 'What is your best move?', hole: ['Ks', 'Kd'], board: ['Th', '7c', '4d', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks']] }, steps: ['As you reach for your chips, the BB quickly picks up theirs.'], options: [
        { label: 'Check, because they are ready to call', why: 'This sign more often comes with a weak hand, and a check gives them a free card.' },
        { label: 'Bet your usual size', right: true, why: 'They are probably trying to stop a bet, and your kings are likely ahead, so bet as you had planned.' },
        { label: 'Bet far more than the pot', why: 'A huge bet makes the weak hand fold, so you mostly get called by the few hands that beat you.' },
      ] },
      { kind: 'choice', ask: 'What do you do?', hole: ['Ad', 'Jc'], board: ['Jh', '9s', '6c', '2d', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 8', 'BB calls'], ['BB checks', 'BTN checks'], ['BB bets 15']] }, steps: ['The BB chats and laughs in every hand they play, and keeps on chatting after this bet.'], options: [
        { label: 'Fold, because talk after a bet means strength', why: 'The chat is normal for this player, so it tells you nothing about this hand.' },
        { label: 'Raise, because a big talker is bluffing', why: 'This player talks with good and bad hands alike, so the noise cannot tell you that this one is a bluff.' },
        { label: 'Ignore the chat and call', right: true, why: 'You have a good pair and need to win only 1 time in 4 at this price.' },
      ] },
    ],
    tryIt: 'Notice how fast the player on your left calls, and see which cards they turn over when the hand gets that far.',
  },
  {
    id: 'head', part: 'Read the table', title: 'Keep a clear head', idea: 'You control your choices but not the cards, so judge yourself by what you chose and not by how it ended.',
    points: [
      'You can make a good choice and still lose. A-A loses to K-K about 1 time in 5.',
      'When you play worse because you are angry, players call it tilt. You will notice that you play more hands, bet bigger and think less.',
      'After a big loss, sit out for two or three hands. Stand up and drink some water.',
      'Set your limit for the night before the first hand, and keep to it.',
    ],
    spots: [
      { kind: 'choice', ask: 'What was your mistake?', steps: ['You go all-in with A-A.', 'A player calls with K-K.', 'A king comes, and you lose.'], bars: [{ label: 'A-A wins', v: 0.82, tone: 'good' }, { label: 'K-K wins', v: 0.18 }], options: [
        { label: 'I went all-in too early', why: 'There is no better starting hand than A-A, so you want all your chips in.' },
        { label: 'Nothing', right: true, why: 'You win this about 4 times in 5, so play it the same way next time.' },
        { label: 'I did not see that K-K was lucky tonight', why: 'The cards do not remember what happened in the last hand, so nobody could have seen this.' },
      ] },
      { kind: 'hand', ask: 'You lost a big pot in the last hand and want the chips back. What do you do?', pos: 'HJ', hole: ['Kc', '5d'], acts: [['UTG folds']], options: [
        { do: 'raises to 20', g: 'red', why: 'You are on tilt. Your hand is weak, and with a raise this big you put even more chips at risk.' },
        { do: 'calls', g: 'blue', why: 'It looks cheap, but you are only playing this weak hand because of the last one.' },
        { do: 'folds', g: 'green', why: 'You would fold K-5 on a good night, so fold it now as well.' },
      ] },
      { kind: 'choice', ask: 'When is the best time to decide how much you can lose in one night?', options: [
        { label: 'After the first big loss', why: 'You have just lost, so this is the hardest time to think clearly.' },
        { label: 'Before the first hand', right: true, why: 'You are calm and you have nothing to win back yet. If you tell a friend your limit, it is easier to keep.' },
        { label: 'When the other players rebuy', why: 'Their limit has nothing to do with yours. Choose an amount that you can lose without worrying about it.' },
      ] },
    ],
    tryIt: 'After each big pot, won or lost, take one slow breath before you look at your next cards.',
  },
  {
    id: 'tilt', part: 'Read the table', title: 'After a bad hand', idea: 'You cannot help feeling angry after a bad hand, but you can stop yourself from making the next bad call.',
    points: [
      'Learn your own signs, such as calling faster, playing weaker hands or wanting to win it all back at once.',
      'Have a short routine ready. Breathe out, stack your chips and look at which seat you are in.',
      'Remind yourself what happened, for example "I was 80% to win, so I lose this 1 time in 5."',
      'If you would make the same choice again, let it go. If not, write it down for tomorrow.',
      'When you are still angry after that, sit out for one round, because you will lose more if you keep playing.',
    ],
    spots: [
      { kind: 'choice', ask: 'What is the best first step?', steps: ['You lose a big pot with A-A.', 'In the next hand you get K-8.', 'You want to raise.'], options: [
        { label: 'Raise, because the luck must change', why: 'The cards do not know that you lost, so your luck is the same as before.' },
        { label: 'Fold, and do your routine', right: true, why: 'You want to raise because of the last hand and not because K-8 is good.' },
        { label: 'Call, as a middle way', why: 'Your hand is still weak, even if it costs you less to play it.' },
      ] },
      { kind: 'choice', ask: 'Which one is a warning sign?', options: [
        { label: 'You fold for half an hour', why: 'This can be normal, because you fold most of your hands.' },
        { label: 'You call before you know the price', right: true, why: 'You usually start to rush before you notice that you are angry. Slow down, and work out the price before you call.' },
      ] },
    ],
    tryIt: 'Write down your routine in three steps, and use it after each big pot that you win or lose.',
  },
  {
    id: 'limits', part: 'Read the table', title: 'Decide before you sit down', idea: 'It is easy to make good choices before the game and hard to make them during it, so decide the important things early.',
    points: [
      'Set the most that you can lose tonight, in buy-ins, and do not bring more than that.',
      'Play only with money that you do not need for anything else.',
      'Choose a time to stop, and tell another player about it.',
      'Pick one thing to practise. If you did that, you had a good night, even if you lost.',
      'Never play to win back a loss. If you find it hard to stop, talk to somebody you trust.',
    ],
    spots: [
      { kind: 'choice', ask: 'You lost your limit. A friend says "one more buy-in, you play well". What do you do?', options: [
        { label: 'One more, because I play well', why: 'Perhaps you do play well, but you were calmer when you set the limit, so keep to it.' },
        { label: 'Stop, as planned', right: true, why: 'If you make an exception tonight, you will make one again. You can play in the next game.' },
        { label: 'Half a buy-in', why: 'You would still be breaking your limit, only by less.' },
      ] },
      { kind: 'choice', ask: 'What is a good goal for tonight?', options: [
        { label: 'Win 200 chips', why: 'You can play well and still miss this, because so much of it depends on the cards.' },
        { label: 'Fold each weak hand before the flop', right: true, why: 'You control this one yourself, so you can do it on lucky and unlucky nights.' },
      ] },
    ],
    tryIt: 'Before the next game, write down your limit, the time you will stop and one thing to practise.',
  },
  {
    id: 'review', part: 'Read the table', since: '1.29.0', title: 'Learn from your hands', idea: 'After the game, go back through a few hands where you were not sure, and pick one mistake to work on.',
    points: [
      'Choose two to four hands where you did not know what to do, including small pots and hands that you won.',
      'Start before the flop, and at each step ask what they could have had and what you would do with only what you knew then.',
      'A mistake that you make again and again is called a leak. Pick the one that comes up most, and work on it first.',
      'In Games, tap a closed game to see its hands. In the report from your host, Gameplay critique grades the hands where your cards are entered.',
    ],
    example: { hole: ['Kd', 'Th'], board: ['Kc', '8s', '4d', '2h', '9c'], hand: { pos: 'BTN', acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], ['UTG bets 8', 'BTN calls'], ['UTG bets 20', 'BTN calls'], ['UTG bets 50']] }, text: 'At the table the river feels like the hard part, but when you go back to the start you find that you called a raise with K-10. That is a hand to fold there, because most of the kings that a player raises with first have a better side card than yours, such as A-K or K-Q. Since this is the first step where you would choose differently, it is the one to fix, and if you had folded then you would never have had to face the big bet.' },
    spots: [
      { kind: 'choice', ask: 'Which hand from tonight do you look at again?', options: [
        { label: 'A river call that won, though I was unsure', right: true, why: 'You did not know what to do, and winning does not tell you if the call was a good one.' },
        { label: 'My A-A that lost after I was all-in', why: 'It hurts, but you would play it the same way again, so there is not much to learn from it.' },
        { label: 'The biggest pot that I won all night', why: 'It is fun to think about, but a big pot can be an easy one to play when you hold a very strong hand.' },
      ] },
      { kind: 'choice', ask: 'Where do you start when you look at this hand again?', steps: ['You call a big bet on the river.', 'They show a better hand.'], options: [
        { label: 'At the river, where most of the chips went in', why: 'The river may be fine once you got there, and the real mistake can be a call that you made much earlier.' },
        { label: 'Before the flop, then one street at a time', right: true, why: 'An early call is often what brings you to a hard river, and you only see that if you start at the beginning.' },
        { label: 'With their cards, and work back from there', why: 'You did not see their cards when you had to choose, so think about all the hands they could have had.' },
      ] },
      { kind: 'choice', ask: 'What do you work on at the next game?', steps: ['You look at four hands.', 'In three of them you called a raise with a weak hand.', 'In one you made a bluff that was too big.'], options: [
        { label: 'Folding weak hands when there is a raise', right: true, why: 'It came up three times, so it will probably come up again next game, and you have one clear thing to watch for.' },
        { label: 'All of it, so that nothing is left over', why: 'It is hard to watch for several things while you play, and you are likely to change none of them.' },
        { label: 'The big bluff, because it lost the most', why: 'You saw it only once, and one costly hand can feel more important than a small mistake that you keep making.' },
      ] },
    ],
    tryIt: 'During your next game, note two hands where you are not sure, and go through them the next day.',
  },
];
