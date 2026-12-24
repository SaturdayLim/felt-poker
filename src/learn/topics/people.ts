/* People: what other players believe and want, and how to train your own discipline. */
import type { Lesson } from '../lessons';

export const PEOPLE: Lesson[] = [
  {
    id: 'mind', title: 'What do they believe?', idea: 'Each player sees a different game. Ask what this player knows, wants, and believes about you.',
    points: [
      'They do not see your cards. They see your bets, your speed and your last few hands.',
      'You folded for an hour? Your next raise looks strong. You showed two bluffs? Your next bet gets a call.',
      'Ask what the player wants tonight: to win, to gamble or to have fun. People play for what they want.',
      'It works both ways. Your plan is clear to you, and not to them.',
    ],
    spots: [
      { kind: 'choice', ask: 'You showed a bluff ten minutes ago. Now you have a very strong hand. What do you do?', options: [
        { label: 'Check, to look weak', why: 'A check can win one more bet. A bet wins more, because they doubt you now.' },
        { label: 'Bet it, because they may not believe you', right: true, why: 'They remember the bluff. It pays for this bet.' },
        { label: 'Bet small, to be safe', why: 'They want to call. Let them pay a full price.' },
      ] },
      { kind: 'choice', ask: 'A player says "I just want to see some cards tonight". What does this tell you?', options: [
        { label: 'This player calls a lot, so do not bluff', right: true, why: 'They came for the fun of the flop. Bet your good hands, and let them call.' },
        { label: 'This player folds a lot', why: 'A player who wants to see cards does not fold them.' },
      ] },
    ],
    tryIt: 'Before the game, write one line for each player: what do they want tonight?',
  },
  {
    id: 'players', title: 'Read the players', idea: 'Watch what a player does with most hands. Then do what that player handles worst.',
    points: [
      'Calls with almost all hands (a calling station): bet your good hands bigger, and do not bluff.',
      'Folds to most bets: bluff more, and believe a raise.',
      'Raises and bets all the time: check your strong hands and let that player bet.',
      'Wait for a few hands. One hand tells you little, and players change when they lose.',
    ],
    spots: [
      { kind: 'hand', ask: 'The BB calls almost every bet. It is the river, and the BB checks. What do you do?', pos: 'BTN', hole: ['Ac', '5c'], board: ['Kd', '9h', '7s', '3d', '2h'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'bets 8', g: 'red', why: 'A bluff needs a fold, and this player does not fold. You pay 8 chips to be called by a pair.' },
        { do: 'checks', g: 'green', why: 'A bluff does not work on a player who calls. Your ace can still win the showdown for free.' },
      ] },
      { kind: 'hand', ask: 'The same player. Now you have two pair on the river. What do you do?', pos: 'BTN', hole: ['Kc', '9c'], board: ['Kd', '9h', '7s', '3d', '2h'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 12', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'This player calls with any pair. A check leaves chips behind.' },
        { do: 'bets 10', g: 'blue', why: 'A bet is right, but 10 into 49 is small for a player who calls anyway.' },
        { do: 'bets 36', g: 'green', why: 'About three quarters of the pot. A player who calls too much pays the full price.' },
      ] },
      { kind: 'choice', ask: 'A player folds to almost every bet. This time the player raises your bet. You have top pair. What now?', options: [
        { label: 'Raise again', why: 'Only hands that beat top pair stay in.' },
        { label: 'Fold to a big raise', right: true, why: 'A player who folds that often raises only with a very strong hand.' },
        { label: 'Call to the end, because the player may bluff', why: 'Some players bluff like this. This one showed the opposite all night.' },
      ] },
    ],
    tryIt: 'Pick one player. After ten hands, say in three words how that player plays.',
  },
  {
    id: 'tells', title: 'Watch, do not guess', idea: 'A sign means something only next to the normal habit of the same player.',
    points: [
      'First learn what is normal for a player: speed, talk, the way they move chips.',
      'Then look for a change. Wait for the showdown to learn what it meant.',
      'Bet size is the clearest sign. Many players bet big with one kind of hand.',
      'A sign can move a close choice. It does not replace the price and the range.',
      'Hide your own signs: the same speed and the same way to bet, each time.',
    ],
    spots: [
      { kind: 'choice', ask: 'A loud player goes quiet and bets big. You have never seen this before. What do you do?', options: [
        { label: 'Fold, because quiet means strong', why: 'That is a guess. You do not know yet what it means for this player.' },
        { label: 'Call, because quiet means a bluff', why: 'That is a guess too. Wait for a showdown.' },
        { label: 'Note it, and decide on the price and the range', right: true, why: 'Now you have a question to answer. The next showdown can answer it.' },
      ] },
      { kind: 'choice', ask: 'What is the best way to hide your hand?', options: [
        { label: 'Do the same thing each time', right: true, why: 'No change, no sign. It also saves you work.' },
        { label: 'Look weak when I am strong', why: 'Friends learn this in one night, and then it helps them.' },
      ] },
    ],
    tryIt: 'Watch one player for one hour. Learn only what is normal for them.',
  },
  {
    id: 'head', title: 'Keep a clear head', idea: 'You control your choices, not the cards. Judge the choice, not the result.',
    points: [
      'A good choice can lose. A-A loses to K-K about 1 time in 5.',
      'To play worse because you are angry has a name: tilt. The signs are more hands, bigger bets and less thinking.',
      'After a big loss, sit out for two or three hands. Stand up and drink some water.',
      'Set your limit for the night before the first hand, and keep it.',
    ],
    spots: [
      { kind: 'choice', ask: 'You go all-in with A-A. A player calls with K-K and hits a king. What was your mistake?', bars: [{ label: 'A-A wins', v: 0.82, tone: 'good' }, { label: 'K-K wins', v: 0.18 }], options: [
        { label: 'I went all-in too early', why: 'You want all the chips in with A-A. No starting hand is better.' },
        { label: 'Nothing', right: true, why: 'You win this about 4 times in 5. Play it the same way next time.' },
        { label: 'I did not see that K-K was lucky tonight', why: 'The cards do not remember the last hand. Each deal is new.' },
      ] },
      { kind: 'hand', ask: 'You lost a big pot in the last hand and want the chips back. What do you do?', pos: 'HJ', hole: ['Kc', '5d'], acts: [['UTG folds']], options: [
        { do: 'raises to 20', g: 'red', why: 'This is tilt. The hand is weak, and the big size puts more chips at risk.' },
        { do: 'calls', g: 'blue', why: 'It looks cheap, but you enter with a weak hand because of the last one.' },
        { do: 'folds', g: 'green', why: 'You fold K-5 on a good night, so fold it now. The last hand is over.' },
      ] },
      { kind: 'choice', ask: 'When is the best time to decide how much you can lose in one night?', options: [
        { label: 'After the first big loss', why: 'This is the hardest time to think clearly.' },
        { label: 'Before the first hand', right: true, why: 'You are calm and have no chips to win back. Tell a friend your limit, and it is easier to keep.' },
        { label: 'When the other players rebuy', why: 'Their limit is not yours. Choose an amount that you can lose with no worry.' },
      ] },
    ],
    tryIt: 'After each big pot, won or lost, take one slow breath before you look at your next cards.',
  },
  {
    id: 'tilt', title: 'After a bad hand', idea: 'You cannot stop the feeling. You can stop the next bad call.',
    points: [
      'Know your signs: faster calls, weaker hands, an urge to win it back at once.',
      'Have a short routine: breathe out, stack your chips, look at your seat.',
      'Say one true line: "I was ahead and lost. At 80%, that is 1 time in 5."',
      'Would you make the same choice again? Then let it go. If not, note it for tomorrow.',
      'Still angry? Sit out one round. No hand is worth more than a clear head.',
    ],
    spots: [
      { kind: 'choice', ask: 'You lose a big pot with A-A. Next hand you want to raise with K-8. What is the best first step?', options: [
        { label: 'Raise, because the luck must change', why: 'Cards have no memory. The next hand owes you nothing.' },
        { label: 'Fold, and do your routine', right: true, why: 'The urge comes from the last hand, not from K-8.' },
        { label: 'Call, as a middle way', why: 'A weak hand stays weak, also at a small price.' },
      ] },
      { kind: 'choice', ask: 'Which one is a warning sign?', options: [
        { label: 'You fold for half an hour', why: 'This can be normal. Most hands are folds.' },
        { label: 'You call before you know the price', right: true, why: 'Speed goes first. Slow down, and say the price out loud in your head.' },
      ] },
    ],
    tryIt: 'Write your routine in three steps. Use it after each big pot, won or lost.',
  },
  {
    id: 'limits', title: 'Decide before you sit down', idea: 'Good choices are easy before the game and hard during it. So make them before.',
    points: [
      'Set the most that you can lose tonight, in buy-ins. Bring no more.',
      'Play only with money that you do not need for anything else.',
      'Set an end time, and tell another player.',
      'Pick one thing to practise. A night with that done is a good night.',
      'Never play to win back a loss. If it is hard to stop, talk to a person you trust.',
    ],
    spots: [
      { kind: 'choice', ask: 'You lost your limit. A friend says "one more buy-in, you play well". What do you do?', options: [
        { label: 'One more, because I play well', why: 'Perhaps you do. The limit was made by a calmer you, so keep it.' },
        { label: 'Stop, as planned', right: true, why: 'A limit works only when it has no exceptions. There is a next game.' },
        { label: 'Half a buy-in', why: 'A smaller exception is still an exception.' },
      ] },
      { kind: 'choice', ask: 'What is a good goal for tonight?', options: [
        { label: 'Win 200 chips', why: 'The cards decide much of this. You can play well and miss it.' },
        { label: 'Fold each weak hand before the flop', right: true, why: 'You control this one. You can reach it on each night, lucky or not.' },
      ] },
    ],
    tryIt: 'Write three things before the next game: your limit, your end time, and your one goal.',
  },
];
