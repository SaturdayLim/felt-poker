import type { Lesson } from '../lessons';
import type { More } from '../more';

/* You 3-bet to 18 over a raise to 6 and got one call. */
const PRE = ['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds', 'CO calls'];

export const LESSON: Lesson = {
  id: 'threebetraiser', part: 'Each kind of pot', since: '1.31.0', title: 'You raised again before the flop',
  idea: 'After your 3-bet gets one call, the pot is already big next to the chips behind, so a small flop bet does a lot of work. A big pair can often win a very big pot, while two high cards that missed should mostly stop early.',
  points: [
    'When you make it 18 over a raise to 6 and one player calls, there are 37 to 39 chips in the pot with 182 behind, so the SPR (chips behind divided by the pot) is about 5.',
    'On a flop with an ace or a king you can often bet about a third of the pot, because your 3-bet says that you hold those cards.',
    'With a pair above every card on a low flop, plan a flop bet and a turn bet that leave a normal bet for the river.',
    'A-K misses the flop about 2 times in 3. One small bet is often enough then, and if a player who calls a lot stays in, check the turn and be ready to give up.',
    'A quiet player who suddenly puts in a big raise usually has more than one pair, and then even a big pair can fold.',
  ],
  example: { hole: ['As', 'Qs'], board: ['Ad', '8c', '3h'], hand: { pos: 'BTN', acts: [PRE, ['CO checks']] }, text: 'Bet 13, which is a third of the pot, because weaker aces and some middle pairs can still call. If they do, there are 65 chips in the middle and you have 169 left, so you have room to think again on the turn.' },
  spots: [
    { kind: 'hand', ask: 'They check this low flop to you. What do you do?', pos: 'BTN', hole: ['Kd', 'Ks'], board: ['9s', '6d', '2c'], stacks: { CO: 200, BTN: 200 }, acts: [PRE, ['CO checks']], options: [
      { do: 'checks', g: 'blue', why: 'It feels safe to trap, but a 9 or a smaller pair would have paid you now, and a free card can pass you or scare them.' },
      { do: 'bets 13', g: 'green', why: 'A third of the pot gets calls from a 9 and from smaller pairs, and it leaves 169 behind for two more bets.' },
      { do: 'is all-in for 182', g: 'blue', why: 'You would risk 182 to win 39, so the weaker pairs fold and you mostly hear from the hands that beat you.' },
    ] },
    { kind: 'choice', ask: 'You missed the flop and they check. You want to bet. How much?', hole: ['Ac', 'Kh'], board: ['Qs', '7d', '2c'], hand: { pos: 'BTN', acts: [PRE, ['CO checks']] }, options: [
      { label: 'Bet 13', right: true, why: 'The hands that missed this flop fold to a third of the pot about as readily as to more, and you lose little when they have a queen.' },
      { label: 'Bet 39', why: 'A bet of the whole pot has to work half of the time, and it loses three times as much when they have a queen or a better pair.' },
      { label: 'All-in for 182', why: 'This risks 182 to win 39, and the hands that call are almost always ahead of your ace.' },
    ] },
    { kind: 'choice', ask: 'Your small bet was called and the turn is a 2. What now?', hole: ['Ad', 'Kc'], board: ['Jh', '8s', '4d', '2h'], hand: { pos: 'BTN', acts: [PRE, ['CO checks', 'BTN bets 13', 'CO calls'], ['CO checks']] }, steps: ['The CO calls a lot and seldom folds a pair on the turn.'], options: [
      { label: 'Bet 45', why: 'A bluff needs folds, and this player seldom gives them, so you mostly pay 45 to be called by a pair.' },
      { label: 'Check', right: true, why: 'You see the river for free, where an ace or a king can still help you, and if a bet comes there you can let it go.' },
      { label: 'All-in for 169', why: 'A jack or an 8 may well call this, and then you have put in your whole stack with no pair.' },
    ] },
    { kind: 'choice', ask: 'A quiet player goes all-in on the turn. What do you do?', hole: ['Jh', 'Jd'], board: ['9c', '6s', '2d', '4h'], hand: { pos: 'BTN', acts: [PRE, ['CO checks', 'BTN bets 13', 'CO calls'], ['CO checks', 'BTN bets 45', 'CO is all-in for 169']] }, steps: ['The CO almost never raises without a very strong hand.'], options: [
      { label: 'Call, so much is in already', why: 'The 76 chips that you put in belong to the pot now, so the only question is whether the next 124 will win often enough.' },
      { label: 'Call, it is a big pair', why: 'You need to win 31% of the time, and against three of a kind or a higher pair your jacks win far less than that.' },
      { label: 'Fold', right: true, why: 'This player is showing a hand that beats one pair. Against somebody who raises with any pair or draw, a call would be fine.' },
    ] },
  ],
  tryIt: 'The next time your 3-bet gets one call, count the pot and the chips behind before you choose your flop bet.',
};

export const MORE: More[] = [
  { head: 'Why a small bet is enough', pay: [39, 13, 'It'],
    text: 'Your 3-bet got one call and the flop is K-8-3 of three suits. You bet 13 into 39.',
    points: ['Even if you never win after a call, the bet pays for itself when they fold more than 1 time in 4.', 'A king on the board worries a smaller pair, and cards that missed have little to call with.'],
    key: 'On an ace or king flop, a third of the pot is often enough.' },
  { head: 'A big pair on a low flop', steps: ['Flop: bet 13 into 39, and they call.', 'Turn: bet 45 into 65, and they call.', 'River: bet your last 124 into 155.'],
    text: 'You hold A-A on a flop of 8-4-2 with 182 behind, and three bets can put all of it in.',
    points: ['Each bet is smaller than the pot it goes into, so a worse pair can talk itself into calling.', 'If you bet tiny early on, what is left for the river is so big that mostly strong hands call it.'],
    key: 'Plan all three bets before you put in the first one.' },
  { head: 'When to slow down', hole: ['Qh', 'Qc'], board: ['As', '7d', '4c'],
    text: 'You hold Q-Q, but the flop brings an ace, which your caller can easily have.',
    points: ['A check is fine here, because few worse hands will pay you several bets with an ace out there.', 'On any flop, a big raise from a quiet player often means two pair or better, so one pair can fold.'],
    key: 'A big pair before the flop can be only a medium hand after it.' },
];
