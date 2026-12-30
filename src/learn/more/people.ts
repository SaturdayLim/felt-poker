/* The longer explanation of each People lesson. The figures are held by lessons.test.ts. */
import type { More } from '../more';

export const PEOPLE_MORE: Record<string, More[]> = {
  mind: [
    { head: 'The same hand from the other chair', steps: ['You know that you have a pair of queens.', 'They see a raise, a bet and a second bet.', 'They remember that you have folded for an hour.', 'So they think that you have at least a big pair.'], text: 'Go through a hand like this from their side before you make a big bet. You will often see that they expect something else than you thought, and that tells you if they are likely to call.' },
    { head: 'Use what they believe', text: 'After you have been caught bluffing, people want to catch you again, so bet your good hands a bit bigger and stop bluffing for a while. After a quiet hour it is the other way round, and one well chosen bluff has a better chance than usual.' },
    { head: 'What do they want tonight?', steps: ['A player who came to have fun wants to see cards, so they call a lot.', 'A player who wants to win back a loss takes risks.', 'A player who is ahead and wants to go home folds.'], text: 'The wish can change during the evening, for example after a big win or a bad loss. When somebody starts to act differently, ask yourself what they want now.' },
  ],
  players: [
    { head: 'What to look for first', steps: ['Do they play many hands or few?', 'Do they mostly raise or mostly call?', 'What did they show at the end?'], text: 'You can answer the first two after ten or fifteen hands, without seeing a single card. The third takes longer, and it is worth the most, because it tells you what their bets really mean.' },
    { head: 'What bigger bets bring', sum: [['Three bets of half the pot', 45], ['Three bets of three quarters', 95]], text: 'Start with a pot of 13 and a player who calls everything. With half pot bets you win about 45 chips from them on the three streets, and with three quarters it is about 95. Against a player like this, the bet size with your good hands matters more than anything clever.' },
    { head: 'Leave room for change', text: 'Your first idea of a player will sometimes be wrong. Somebody may fold ten hands in a row because the cards were bad. Hold on to your idea until two or three hands speak against it, and then be ready to drop it.' },
  ],
  seat: [
    { head: 'Who sees what', steps: ['The player on your right acts, and then you decide.', 'You decide, and then the player on your left acts.', 'This changes only for one hand in each round.'], text: 'You want to know what the most difficult player does before you put in chips. The easy players can sit behind you, because you can mostly guess what they will do.' },
    { head: 'If you cannot move', hole: ['Ks', 'Kd'], text: 'Sometimes the wild player stays on your left all night. Play fewer weak hands, since you will be raised a lot. With a big pair you can just call and let them raise, and then you raise again. So their habit works for you when you have a real hand.' },
    { head: 'Before you sit down', text: 'Take a minute to watch if the game has already started. Look at who has a lot of chips and who raises often. Two chairs can look the same, but the one with a loud raiser behind you will cost you chips in most rounds.' },
  ],
  tells: [
    { head: 'What is normal for them', steps: ['How long do they need for an easy fold?', 'Do they talk during a hand?', 'How do they put in their chips?', 'Where do they look when the flop comes?'], text: 'Watch these four when nothing much is going on. Later in the evening you will notice at once when something is different, and only then is it a sign.' },
    { head: 'Guess, then look', text: 'When somebody acts in a new way, make a quiet guess about their hand and wait for the showdown. If you were right two or three times with the same sign, you can start to use it. One hit is not enough, because you remember the hits and forget the misses.' },
    { head: 'How much a sign may count', text: 'Say that you need to win 25% of the time and you think that you win about 25%. Now a sign can decide it. If you think that you win 5% of the time, no nervous hand on the other side of the table makes it a good call.' },
  ],
  sizetells: [
    { head: 'See the bet as a share', steps: ['5 into 20 is a quarter of the pot.', '10 into 20 is half of the pot.', '20 into 20 is the full pot.'], text: 'The number of chips alone tells you little. A bet of 20 is big in a small pot and tiny in a pot of 100, so always look at both. After a while you will notice that most players use two or three sizes again and again.' },
    { head: 'The answer to a tiny bet', sum: [['The pot', 30], ['Their bet', 5], ['Your call', 5]], text: 'You pay 5 into a pot of 40, so 1 win in 8 is enough. Almost any pair and any good draw can call. With a strong hand you should raise, because somebody who wanted a cheap look at the next card will often pay a bit more for it.' },
    { head: 'Do not give it away yourself', text: 'If you bet three quarters with good hands and a third with weak ones, a player who pays attention will know it before the evening is over. Choose the size from the board, a small one when it is dry and a big one when it is wet, whatever cards you have.' },
  ],
  talk: [
    { head: 'Why people do the opposite', text: 'Somebody with a very good hand wants a call, so they try to look harmless. They sigh, shrug or say that they probably lose. Somebody who bluffs wants a fold and tries to look strong. Not everybody does it, but many casual players do it without noticing.' },
    { head: 'What a quick call means', steps: ['With a very strong hand they stop to think about a raise.', 'With a weak hand they stop to think about a fold.', 'With a draw or a medium pair they had decided before you bet.'], text: 'This is why a call at once on the flop mostly points to the third group. It helps you on the turn, since you can bet again when a card comes that does not complete a draw.' },
    { head: 'Keep your own signs small', text: 'The easiest way is to do the same thing each time. Look at the board, count to three, act, and put your chips in with one movement. You do not have to be silent all night, but stop talking about the hand while you are in it.' },
  ],
  head: [
    { head: 'What being the favourite means', text: 'A-A wins about 82% of the time against K-K. If you get all your chips in ten times like this, you will lose about two of those pots. When it happens, nothing went wrong, because you still win the other eight.' },
    { head: 'Notice it early', steps: ['You look at your cards and want to play before you know what they are.', 'You think about the last hand during this one.', 'You are hoping that a certain player loses.'], text: 'Each of these comes before the bad call. If you notice one, fold the next hand unless it is very good, and use the time to calm down.' },
    { head: 'What it costs', text: 'Say that you are angry and play three weak hands more in each round, and each costs you 6 chips. That is 18 chips in a round and 180 in ten rounds. The unlucky pot that made you angry may have cost you less than that.' },
  ],
  tilt: [
    { head: 'A routine for the next minute', steps: ['Put your hands flat on the table and breathe out.', 'Stack your chips and count them.', 'Say to yourself which seat you are in.', 'Look at your next cards only after that.'], text: 'It works because it gives you something to do, and you do not have to argue with yourself. Practise it after small pots as well, and then you will not have to think of it when a big one goes wrong.' },
    { head: 'It happens twice in a row too', text: 'If you are 80% to win, you lose 1 time in 5. Two such losses in a row come 1 time in 25, since 0.2 x 0.2 = 0.04. Over many evenings this will happen to you more than once, and it says nothing about the next hand.' },
    { head: 'A break is cheap', text: 'If you fold every hand for one round at a table of six, the blinds cost you 3 chips. One angry call on the river can cost you 50. So get up, get a drink and miss a few hands, because it is one of the cheapest things that you can do.' },
  ],
  limits: [
    { head: 'Write three lines', steps: ['The most that I can lose tonight is 2 buy-ins.', 'I stop at 11, whether I am up or down.', 'Tonight I practise to count the pot.'], text: 'These are only an example, so choose your own. Write them down before you leave home, because then you only have to follow them later and do not have to decide anything when you are tired or annoyed.' },
    { head: 'Why the limit comes first', text: 'After a loss, one more buy-in always looks like the way back. Before the game you can see that it is just another 200 chips at risk. If the amount is fixed, you know the worst that can happen on this evening, and that makes it easier to play each hand well.' },
    { head: 'When to stop although you win', text: 'Being ahead is not a reason to leave or to stay. Ask if you still think clearly and still enjoy it. When you are tired you start to miss things, such as who raised or how big the pot is, and that is a good time to go home.' },
  ],
  review: [
    { head: 'Four questions for each step', steps: ['What could they have here?', 'What did the pot and the price look like?', 'What else could I have done?', 'Would I do the same again?'], text: 'Ask them for each street, from the first raise to the river, and stop at the first step where you would choose something else. The later streets often come out differently once that step is fixed.' },
    { head: 'Choose the right hands', text: 'The hands that hurt the most are often easy, for example A-A against K-K when the king comes. You learn more from a pot of 30 where you did not know if you should call. Take some hands that you won as well, because a bad call can win.' },
    { head: 'Turn a leak into a rule', text: 'Suppose that you call too many river raises with one pair. Make it one sentence that you can use at the table, such as "before I call a river raise, I name the bluff". Work on this one until it is a habit, and only then pick the next.' },
  ],
};
