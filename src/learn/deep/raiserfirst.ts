import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'raiserfirst', part: 'Each kind of pot', since: '1.31.0', title: 'You raised and act first',
  idea: 'When you raise early, one player behind you calls and the blinds fold, you act first from then on, so check more often. You still bet your strong hands on most flops, and you check some good ones to call or raise.',
  points: [
    'You have to choose on the flop, the turn and the river before you know what the other player will do.',
    'Bet your big pairs and strong top pairs on most flops, because worse pairs and draws will often pay to stay in.',
    'When the flop misses you and is full of low or middle cards, check, and fold most of your misses if they bet.',
    'Check some good hands as well, so that your check does not always tell them that you have given up.',
    'Raise fewer hands from the early seats, because a player behind you can call and then keep acting after you.',
  ],
  example: { hole: ['9h', '9s'], board: ['9d', '5c', '2h'], hand: { pos: 'UTG', acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], ['UTG checks', 'BTN bets 8']] }, text: 'You checked your three 9s to a player who likes to bet, and now you raise to 26. Worse pairs may call, and if they were bluffing and fold now, the 8 chips they bet are yours as well.' },
  spots: [
    { kind: 'hand', ask: 'You are under the gun and first to act. What do you do?', pos: 'UTG', hole: ['Kc', 'Jd'], acts: [[]], options: [
      { do: 'raises to 6', g: 'red', why: 'Five players act after you, and the ones who go on often hold A-K, A-J or K-Q, which are ahead of you.' },
      { do: 'folds', g: 'green', why: 'K-J of two suits looks nice, but from this seat you would often play it first on every street against a better hand.' },
      { do: 'calls', g: 'blue', why: 'It costs only 2, but anybody behind you can now raise, and you would still be acting first with a weak second card.' },
    ] },
    { kind: 'choice', ask: 'The BTN called your raise. You act first. What is best?', hole: ['Ac', 'Kd'], board: ['8d', '7c', '4h'], hand: { pos: 'UTG', acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], []] }, options: [
      { label: 'Bet 15 now and again on the turn', why: 'With no pair and no draw you would build a big pot on a flop that suits a caller, and the hands that stay are mostly ahead of you.' },
      { label: 'Check, and fold to a big bet', right: true, why: 'You keep the pot small and see what they do first, and when they bet big on this flop your two high cards are seldom enough.' },
      { label: 'Check, and call any bet', why: 'You would often pay while you are behind, and you still have to act first on the turn with nothing but two high cards.' },
    ] },
    { kind: 'choice', ask: 'You checked and the BTN bets 8. What do you do?', hole: ['Kd', 'Qd'], board: ['Qh', '9s', '4c'], hand: { pos: 'UTG', acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], ['UTG checks', 'BTN bets 8']] }, options: [
      { label: 'Fold', why: 'You have a pair of queens with a good side card, and after your check they can bet many weaker hands.' },
      { label: 'Raise to 80', why: 'So big a raise sends away the hands that you beat, and the ones that stay mostly have two pair or three of a kind.' },
      { label: 'Call 8', right: true, why: 'You pay 8 to play for a pot of 31, and you keep their bluffs and weaker pairs in while the pot stays a fair size.' },
    ] },
    { kind: 'hand', ask: 'The BTN seldom bets when checked to, but they like to call. What do you do?', pos: 'UTG', hole: ['8d', '8s'], board: ['Jh', '8h', '5c'], acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], []], options: [
      { do: 'bets 10', g: 'green', why: 'You have three 8s and this player will not bet for you, so bet now while a pair of jacks or a heart draw can still pay.' },
      { do: 'checks', g: 'blue', why: 'A check to raise needs a bet from them, and if they check too, a heart or a card that makes a straight can come for free.' },
      { do: 'bets 3', g: 'blue', why: 'A bet this small lets the straight and flush draws see the next card for almost nothing.' },
    ] },
  ],
  tryIt: 'The next time a player behind you calls your raise, decide on the flop what you will do if you check and they bet.',
};

export const MORE: More[] = [
  { head: 'Why early seats raise less', seats: ['UTG', 'BTN'], bars: [{ label: 'Raised from UTG', v: 0.084 }, { label: 'Raised from the BTN', v: 0.354 }],
    text: 'The starting chart raises about 8 hands in 100 from UTG and about 35 in 100 from the BTN.',
    points: ['From UTG, five players still act, so one of them can easily hold a better hand or call and act after you.', 'On the BTN only the blinds are left, and they have to act before you on every later street.'],
    key: 'The more players behind you, the better your hand has to be.' },
  { head: 'A middle hand checks and calls', hole: ['Jh', 'Jd'], board: ['Kc', '8s', '3d'], hand: { pos: 'UTG', acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN calls', 'SB folds', 'BB folds'], ['UTG checks', 'BTN bets 7']] },
    text: 'A king came while you hold two jacks, so you checked, and the BTN bets 7.',
    points: ['If you had bet, many hands that you beat could fold, while a king would almost always stay in.', 'When you call, their bluffs can keep putting chips in, and the pot does not grow too fast.'],
    key: 'With a middle hand, check, and call one fair bet.' },
  { head: 'Reasons to bet first', steps: ['They seldom bet: bet your strong hands yourself.', 'Many draws are possible: bet your big pairs.', 'An ace or a king on a dry flop: a small bet often works.'],
    text: 'Checking a strong hand only pays when the other player bets after your check.',
    points: ['If they check as well, you win less with your good hands and they get the next card for free.', 'A high card on a dry flop fits your early raise, so a small bet can win the pot even when you missed.'],
    key: 'Check to a player who bets, and bet into one who does not.' },
];
