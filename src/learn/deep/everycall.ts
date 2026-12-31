/* Your table: a loose table, where most raises get 3 or 4 callers. */
import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'everycall', part: 'Your table', since: '1.31.0', title: 'A table full of callers',
  idea: 'When most raises get three or four callers, you make your money by putting in more chips with good hands, because somebody will pay. Bluffing earns very little there.',
  points: [
    'Raise bigger before the flop with your good hands, for example to 14 over two limpers where you would usually make it 10.',
    'Bluff much less, because with three or four players in the hand one of them often has something that they want to call with.',
    'When you have a very strong hand after the flop, bet a large part of the pot, since worse hands will pay.',
    'A pair of aces gets beaten more often against many players, but it also wins you more chips on average, so keep raising it.',
  ],
  example: { hole: ['Ah', 'Qh'], hand: { pos: 'CO', acts: [['UTG calls', 'HJ calls']] }, text: 'Make it 14, because most of these players call 14 with much the same hands as 10. If both of them call, there are 45 chips in the pot and your hand is likely the best one.' },
  spots: [
    { kind: 'hand', ask: 'Most raises get three or four callers tonight, and two players limp to you. What do you do?', pos: 'BTN', hole: ['Qh', 'Qc'], acts: [['UTG calls', 'HJ calls', 'CO folds']], options: [
      { do: 'calls', g: 'blue', why: 'A call lets both blinds in cheaply, and then your queens have to beat up to four players in a small pot.' },
      { do: 'raises to 14', g: 'green', why: 'Players who call this much will often stay in with much weaker hands, so you get more chips in while you are ahead, and some of the others fold.' },
      { do: 'raises to 60', g: 'blue', why: 'Now the weaker hands fold, so you often win only a few chips, and the hands that do call are mostly the ones that can beat you.' },
    ] },
    { kind: 'hand', ask: 'Three players called your raise and you missed the flop. What do you do?', pos: 'CO', hole: ['Ac', 'Kd'], board: ['9h', '8h', '4c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 10', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']], options: [
      { do: 'bets 30', g: 'red', why: 'You put 30 into a pot of 40 with no pair, and with three players to get past, somebody will usually call.' },
      { do: 'bets 10', g: 'red', why: 'A small bet gets called by any pair and any draw, so it only makes the pot bigger while you are behind.' },
      { do: 'checks', g: 'green', why: 'You give up very little by checking, and you may still pair your ace or your king on a later card.' },
    ] },
    { kind: 'hand', ask: 'You have three 5s and they all check to you. What do you do?', pos: 'BTN', hole: ['5s', '5d'], board: ['Kh', '8h', '5c'], acts: [['UTG raises to 6', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
      { do: 'bets 20', g: 'green', why: 'A player with a king or with two hearts will often call 20 into 25, and you are far ahead of both.' },
      { do: 'checks', g: 'blue', why: 'A free card can bring a third heart, and you also miss the chips that a king would have paid you now.' },
      { do: 'bets 5', g: 'blue', why: 'Everybody gets a very cheap card, and players who would have paid much more only put in 5.' },
    ] },
    { kind: 'choice', ask: 'A player who calls a lot suddenly raises you on the turn. What do you do with your aces?', steps: ['The BB has called all night and has not raised once after the flop.'], hole: ['Ad', 'Ac'], board: ['Ts', '7d', '4c', '2h'],
      hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 10', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 20', 'BTN folds', 'BB calls'], ['BB checks', 'CO bets 40', 'BB raises to 120']] }, options: [
        { label: 'Call 80', why: 'You need to win 26% of the time, and against two pair or three of a kind you win less often than that.' },
        { label: 'All-in', why: 'A player like this will not fold a hand that just raised, so you only add chips while you are far behind.' },
        { label: 'Fold', right: true, why: 'When somebody who only calls starts raising, they usually have two pair or better, and one pair is not enough.' },
      ] },
  ],
  tryIt: 'Count the callers of the next few raises, and if there are usually three or more, make your own raise bigger the next time you have a good hand.',
};

export const MORE: More[] = [
  { head: 'A bigger raise, in steps', sum: [['Your usual raise', 6], ['For two limpers', 4], ['Because they call so much', 4]],
    text: 'Go up a couple of chips at a time for as long as weaker hands keep calling, and stay at that size.',
    points: ['Use it with your good hands, and fold the weak ones that you might try at a quieter table.', 'If the table starts folding, go back to your usual size.'],
    key: 'The right size is the biggest one that worse hands still call.' },
  { head: 'Aces lose more and earn more', hole: ['As', 'Ah'], bars: [{ label: 'Against 1 player', v: 0.85 }, { label: 'Against 3 players', v: 0.64 }, { label: 'Against 4 players', v: 0.56 }],
    text: 'The bars show how often A-A wins against random hands when all the cards are dealt.',
    points: ['If everybody puts in 10, you gain about 7 chips on average against one, 16 against three and 18 against four.', 'Real callers hold better hands than random ones, so expect a little less.'],
    key: 'Raise aces into a crowd, even though they lose more often there.' },
  { head: 'Losing with aces is normal', bars: [{ label: 'A-A loses to four random hands', v: 0.44, tone: 'bad' }, { label: 'Two times in a row', v: 0.19, tone: 'bad' }],
    text: 'Against four random hands, aces lose 44 times in 100, and two times in a row about 1 time in 5.',
    points: ['Keep raising them, because the players who beat you today pay too much on all the other days.', 'What you can change is how you play after the flop.'],
    key: 'Let one pair go when a quiet player makes a big raise.' },
];
