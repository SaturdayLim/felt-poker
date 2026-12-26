/* People: what other players believe and want, and how to train your own discipline. */
import type { Lesson } from '../lessons';

export const PEOPLE: Lesson[] = [
  {
    id: 'mind', title: 'What do they believe?', idea: 'The other players see a different game from yours, so ask what this one knows, wants and believes about you.',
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
    id: 'players', title: 'Read the players', idea: 'Watch what a player does with most of their hands, and then do the thing that they handle worst.',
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
    id: 'tells', title: 'Watch, do not guess', idea: 'You can only read a sign from a player if you know how that same player normally behaves.',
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
    id: 'head', title: 'Keep a clear head', idea: 'You control your choices but not the cards, so judge yourself by what you chose and not by how it ended.',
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
    id: 'tilt', title: 'After a bad hand', idea: 'You cannot help feeling angry after a bad hand, but you can stop yourself from making the next bad call.',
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
    id: 'limits', title: 'Decide before you sit down', idea: 'It is easy to make good choices before the game and hard to make them during it, so decide the important things early.',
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
];
