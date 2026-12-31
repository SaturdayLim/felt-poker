import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'secondbest', part: 'Stack sizes', since: '1.31.0', title: 'Second best costs the most',
  idea: 'A hand that hits and is still second best can cost you far more than a hand that misses, because you keep paying with it. The more chips both players have left, the harder you should work to keep that pot small.',
  points: [
    'The chips that you can still lose after you hit, when somebody has a better hand, are called reverse implied odds.',
    'A low flush, the low end of a straight, an ace with a weak side card and two low pair often end up in this spot.',
    'After a raise to 6 you can still lose 34 more chips if you started with 40, but 194 more if you started with 200.',
    'With one of these hands and a lot of chips behind, call more than you raise, and check now and then when nobody bets.',
    'When a huge bet or raise comes, ask which worse hands would do that, and fold if you can think of very few.',
  ],
  example: { hole: ['Ad', '6c'], board: ['Ah', '9d', '4s', '2h'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], []] }, text: 'You have a pair of aces, but many other aces have a better side card than your 6, so check again. If they bet about half of the pot you can call, and the pot stays at a size that does not hurt much when you are behind.' },
  spots: [
    { kind: 'choice', ask: 'The BB goes all-in on the river. What do you do?', hole: ['6s', '5s'], board: ['Ks', '9d', '4s', '2s', 'Jd'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 16', 'BB calls'], ['BB is all-in for 172']] }, steps: ['The BB is a careful player who has not bluffed all night.'], options: [
      { label: 'Call 172, as you have a flush', why: 'A flush looks like a great hand, but your highest spade is only a 6, and a careful player seldom puts in this much without a higher one.' },
      { label: 'Call 172 in case it is a bluff', why: 'This player has not bluffed all night, and you would risk 172 chips to win the 229 in the middle on a hope.' },
      { label: 'Fold', right: true, why: 'The bet is three times the pot, and the hands that make it here are mostly higher flushes, so you lose 28 chips and keep the other 172.' },
    ] },
    { kind: 'choice', ask: 'Now both of you started with only 40 chips. What do you do?', hole: ['5d', '4d'], board: ['Kh', '5c', '4s'], hand: { pos: 'BB', stacks: { BB: 40, BTN: 40 }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 8']] }, options: [
      { label: 'All-in for 34', right: true, why: 'There is not much left to lose, and a player with a king will often call, so this is a good time to put the chips in with two low pair.' },
      { label: 'Call 8 and give up if a high card comes', why: 'If you wait, a scary card can make you fold the best hand, or a king can get a free card that puts you behind.' },
      { label: 'Fold', why: 'Two pair beats a single king and each pair from 6-6 up to Q-Q, so folding throws away a hand that is far ahead most of the time.' },
    ] },
    { kind: 'choice', ask: 'The BB bets, the HJ raises and the CO goes all-in. What now?', hole: ['6d', '5h'], board: ['9h', '8s', '7c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB bets 16', 'HJ raises to 60', 'CO is all-in for 194']] }, steps: ['The HJ and the CO are both careful players.'], options: [
      { label: 'Call 194, as you flopped a straight', why: 'Yours runs from 5 to 9, which is the lowest straight here, and J-10 or 10-6 has you beaten already.' },
      { label: 'Fold', right: true, why: 'A bet, a raise and an all-in show a lot of strength, and two of these players are careful, so a higher straight is very likely, and you can get out for the 6 that you put in.' },
      { label: 'Call 194, because the pot is huge', why: 'The pot is big, but you pay 194 for a pot that becomes 489, and the BB and the HJ can still come in behind you.' },
    ] },
    { kind: 'choice', ask: 'Stacks are 200. Which hit is most likely to cost you a lot?', options: [
      { label: 'A flush with the ace, and no pair on the board', why: 'No flush can be higher than yours and nobody can have a full house, so a deep stack is mostly good news here.' },
      { label: 'A flush with a 6 as your highest card', right: true, why: 'It looks strong enough to keep paying with, yet any higher flush beats it, and those are the hands that put in the most chips.' },
      { label: 'A pair of 4s on a board with an ace and a king', why: 'This hand is often beaten too, but you can see that it is weak, so you mostly let it go before it costs much.' },
    ] },
  ],
  tryIt: 'The next time you hit a flush or a straight, name the higher one that somebody could have before you raise.',
};

export const MORE: More[] = [
  { head: 'Deeper stacks, bigger risk', sum: [['Still at risk from 40', 34], ['Still at risk from 200', 194]],
    text: 'Reverse implied odds are what you can still lose later, after you hit and somebody has better.',
    points: ['Both players put in 6 before the flop, so these are the most that the hand can still take from you.', 'A weak hand that is fine with short stacks needs much more care when both players are deep.'],
    key: 'The more chips behind, the more second best can cost.' },
  { head: 'Call the raise, and stop there', hole: ['7h', '6h'], board: ['9d', '8s', '2c', 'Th', '3s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO checks'], ['BB bets 16', 'CO raises to 50']] },
    text: 'You bet your straight from 6 to 10 on the river and they raised to 50.',
    points: ['J-7 and Q-J make a higher straight, but sets and two pair may raise too, so a call is often fine.', 'If you raise again, most worse hands fold, and a higher straight is happy to put in every chip.'],
    key: 'With the low end of a straight, do not raise a raise.' },
  { head: 'When you can go ahead', steps: ['Short stacks: two low pair or a pair of aces is often enough to go all-in.', 'The best hand possible: bet big, because nothing beats it.', 'A player who raises with weak hands: call them more often.'],
    text: 'The risk is large only when many chips are left and better hands are the ones putting them in.',
    points: ['With few chips behind you lose little when beaten, and waiting for a better hand costs blinds.', 'A careful player who raises big is the worst news, while a wild one can do it with almost anything.'],
    key: 'Ask how much is left and who is putting it in.' },
];
