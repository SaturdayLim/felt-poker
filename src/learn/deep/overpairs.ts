import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'overpairs', part: 'Your hand and the board', since: '1.31.0', title: 'Big pairs on a bad flop',
  idea: 'A big pair is a strong hand but it is still only one pair, so bet it while worse hands can call. Slow down when the raises, the players and the board all say that one pair is behind.',
  points: [
    'On a dry flop, where few draws are possible, bet about half of the pot so that smaller pairs can pay you.',
    'When two cards share a suit or sit close together, bet two thirds of the pot or more, because draws will pay it.',
    'A raise on the flop often means two pair or a set, and it means this even more when several players are in the hand.',
    'Against one player on a dry flop, one raise is often worth a call with a high pair, and then you watch the next bet.',
    'When one card on the board is higher than your pair, keep the pot small and be ready to fold to more bets.',
  ],
  example: { hole: ['Ts', 'Th'], board: ['8d', '5c', '2s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet 7, which is about half of the pot of 13, because an 8, a smaller pair or two high cards may pay to see more. Few draws are possible on this flop, so there is no need to bet more.' },
  spots: [
    { kind: 'choice', ask: 'Two players check to you. What is best?', hole: ['Jd', 'Jc'], board: ['Th', '9h', '4s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] }, options: [
      { label: 'Check', why: 'A check gives every flush draw and straight draw a free card, while a 10 or a 9 would have paid you to see it.' },
      { label: 'All-in for 194', why: 'You are putting 194 chips into a pot of 18, so the weaker hands fold and mostly the hands that beat you call.' },
      { label: 'Bet 14', right: true, why: 'Lots of worse pairs and draws can call, and the draws have to pay a high price to stay in.' },
    ] },
    { kind: 'choice', ask: 'You bet and two players raise. What do you do?', hole: ['As', 'Ac'], board: ['9h', '8h', '6c'], hand: { pos: 'HJ', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'HJ bets 18', 'CO raises to 60', 'BTN raises to 130', 'BB folds']] }, options: [
      { label: 'Call 112', why: 'This puts most of your chips in with one pair, and the rest are likely to follow on the turn.' },
      { label: 'Fold', right: true, why: 'You lose the 24 chips that you put in and keep the other 176, which is a good result when one pair is so likely to be behind.' },
      { label: 'All-in for 194', why: 'Aces feel too good to give up, but two players have shown great strength on a board where straights, sets and two pair are all possible.' },
    ] },
    { kind: 'hand', ask: 'The BTN bets small on a king flop. What do you do?', pos: 'HJ', hole: ['Qd', 'Qc'], board: ['Ks', '8c', '3d'], acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], ['HJ checks', 'BTN bets 5']], options: [
      { do: 'calls', g: 'green', why: 'You pay little, and you still beat the 8s, the smaller pairs and the bluffs, so see what they do on the turn.' },
      { do: 'folds', g: 'blue', why: 'The king looks scary, but many players bet small with all sorts of hands after you check, so this gives up too soon.' },
      { do: 'raises to 30', g: 'blue', why: 'Hands without a king mostly fold to this and hands with a king stay, so you lose more when you are behind.' },
    ] },
    { kind: 'choice', ask: 'The BB started with 40 chips and goes all-in. Why is a call good here?', hole: ['Kh', 'Ks'], board: ['Qs', '7d', '2c'], hand: { pos: 'CO', stacks: { BB: 40 }, acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 8', 'BB is all-in for 34']] }, options: [
      { label: 'One pair is always worth a call', why: 'It depends on the stacks and the players, and with 200 chips against two raisers you would often fold the same pair.' },
      { label: 'An all-in is mostly a bluff', why: 'Most players who go all-in here have a real hand, and you call because many of those real hands are still worse than yours.' },
      { label: 'A short stack can do this with a queen', right: true, why: 'You pay 26 to win a pot of 81, and you are far ahead of the many queens that this player can have.' },
    ] },
  ],
  tryIt: 'The next time you hold 10-10 or higher, look for matching suits and close cards on the flop before you choose your bet.',
};

export const MORE: More[] = [
  { head: 'A higher card is normal', bars: [{ label: 'You hold K-K', v: 0.23 }, { label: 'You hold Q-Q', v: 0.41 }, { label: 'You hold J-J', v: 0.57 }, { label: 'You hold 10-10', v: 0.69 }],
    text: 'The bars show how often the flop brings at least one card that is higher than your pair.',
    points: ['With J-J or 10-10 this happens more often than not, so it is no reason to feel unlucky.', 'Your pair drops to a middle hand then, and a middle hand wants a small pot.'],
    key: 'The lower your pair, the sooner a higher card arrives.' },
  { head: 'What a raise tells you', hole: ['Kd', 'Kc'], board: ['9h', '8h', '4c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 10', 'BB raises to 32']] },
    text: 'You bet 10 with K-K and the BB raises to 32, so think about which hands do that.',
    points: ['9-9, 8-8, 4-4 and 9-8 beat you in 18 ways, while 10-10, J-J and Q-Q are 18 ways that you beat.', 'Draws can raise too, so one call is often fine here, but be far more careful with several players in.'],
    key: 'A raise means they like their hand, so stop putting in more by yourself.' },
  { head: 'When a king is out there', hole: ['Js', 'Jd'], board: ['Kc', '7h', '2s'],
    text: 'You hold J-J and the flop brings a king, so betting big no longer works well.',
    points: ['Hands with a king will call, and many of the hands that you beat will fold to a big bet.', 'Only two jacks can make you three of a kind, and one comes next about 4 times in 100.'],
    key: 'Check or bet small, and let it go when the big bets keep coming.' },
];
