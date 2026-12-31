import type { Lesson } from '../lessons';
import type { More } from '../more';

/** The river spot of the lesson: you sit in the BB, the pot is 30 and the CO bets 15 into it. The SB calls before the flop, so your call is cheap. */
const RIVER = { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB calls', 'BB calls'], ['SB checks', 'BB checks', 'CO bets 6', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO bets 15']] };

export const LESSON: Lesson = {
  id: 'mixed', part: 'Balance', since: '1.31.0', title: 'Two answers that are equal',
  idea: 'Some close spots win the same whether you call or fold, and then good players do some of each so that nobody can learn their habit. At most home tables one answer is clearly better, so look for that one first.',
  points: [
    'Two answers are equal when both win the same number of chips on average, which can happen when a player bluffs exactly often enough.',
    'For a bet of half of the pot that is 1 bluff in every 4 bets, and for a bet of the full pot it is 1 in 3.',
    'Good players then call some of the time and fold the rest, because a player who always does the same thing is easy to play against.',
    'To choose without a habit they use a cue that has nothing to do with the hand, such as a suit that does not matter on this board or the seconds on a clock.',
    'When a player bluffs more or less than that, the two answers stop being equal, so take the better one every time.',
  ],
  example: { hole: ['Kd', 'Jc'], board: ['Js', '8h', '3c', '4d', '2s'], hand: RIVER, text: 'Say that this player is bluffing 1 time in 4 when they bet here and has you beaten the other 3 times, so a call and a fold are both worth 0. No flush draw was possible on this board, so your rule can be to call with a red king and fold with a black one, and here you call.' },
  spots: [
    { kind: 'choice', ask: 'The BTN bets the full pot, and you know that they bluff 1 time in 3 here and beat you the rest of the time. What is a call worth?', hole: ['Ts', '9s'], board: ['Qd', '9h', '4c', '2s', '6d'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN bets 25']] }, options: [
      { label: 'It loses chips', why: 'You do lose more often than you win, but the one win brings 50 chips and the two losses cost 25 each, so it comes out level.' },
      { label: 'The same as a fold', right: true, why: 'In 3 of these hands you win 50 once and lose 25 twice, which adds up to 0, and a fold is worth 0 as well.' },
      { label: 'It wins chips', why: 'The pot looks big, but with 1 bluff in 3 the chips that you win only pay back the chips that you lose.' },
    ] },
    { kind: 'choice', ask: 'This player is quiet, and every river bet they have shown you was two pair or better. What do you do?', hole: ['Qh', 'Jd'], board: ['Qs', '8c', '5c', '3d', '2h'], hand: RIVER, options: [
      { label: 'Fold', right: true, why: 'With far fewer than 1 bluff in 4, a call loses chips on average, so there is nothing to mix and you can fold every time.' },
      { label: 'Call with a red queen', why: 'A cue is for two answers that are worth the same, and here it would make you pay half of the time for a losing call.' },
      { label: 'Call every time', why: 'The price is good only when they bluff often enough, and this player mostly bets when they have you beaten.' },
    ] },
    { kind: 'choice', ask: 'This player has been caught bluffing again and again tonight. What do you do?', hole: ['As', 'Ts'], board: ['Tc', '8d', '3h', '5h', '2s'], hand: RIVER, options: [
      { label: 'Fold half of the time', why: 'Each fold gives up a call that wins chips against this player, so mixing only costs you here.' },
      { label: 'Fold', why: 'One pair does not feel strong, but their bet is so often empty that you are ahead far more than the 1 time in 4 that you need.' },
      { label: 'Call every time', right: true, why: 'They bluff much more than 1 time in 4, so a call is clearly worth more than a fold and you should not leave it to a cue.' },
    ] },
    { kind: 'choice', ask: 'Their bluffs here are mostly hearts that missed. You want to call about half of the time. Which cue is fair?', hole: ['Kc', 'Th'], board: ['Kh', '8h', '5s', '2c', '3d'], hand: RIVER, options: [
      { label: 'Call when you hold a heart', why: 'Your heart is one that they cannot have, so they miss with hearts less often and you would be calling in the worse hands.' },
      { label: 'Call if the seconds are under 30', right: true, why: 'A clock knows nothing about the cards, so you call about half of the time and nobody at the table can guess which half.' },
      { label: 'Call if your last call was right', why: 'The last hand tells you nothing about this one, and a player who is watching can learn a rule like that.' },
    ] },
  ],
  tryIt: 'At the next game, when a river call feels close, ask first how often this player bluffs, and use the clock only when it really comes out even.',
};

export const MORE: More[] = [
  { head: 'Why they come out equal', pay: [45, 15],
    text: 'They bet 15 into 30, and they are bluffing 1 time in 4.',
    points: ['In 4 such hands you win 45 chips once and you lose 15 chips three times, so you end up level.', 'A fold wins and loses nothing from here, because the chips that you put in earlier are in the pot either way.'],
    key: 'At exactly that share of bluffs, a call and a fold are worth the same.' },
  { head: 'Why good players do both', hole: ['Qc', 'Tc'], board: ['Qd', '7s', '4h', '3c', '2d'], hand: RIVER,
    text: 'The seconds on the clock say 12, and your rule is to call under 30, so you call.',
    points: ['If you always folded here, a player who noticed could bluff you more and win chips from it.', 'If you always called, they could stop bluffing and bet only hands that beat you, so you do some of each.'],
    key: 'Mix so that a watching player has no habit to use against you.' },
  { head: 'Most players tip the balance', steps: ['They bluff 1 time in 10: a call loses 9 chips on average, so fold.', 'They bluff 1 time in 4: a call and a fold are level, so either is fine.', 'They bluff 1 time in 2: a call wins 15 chips on average, so call.'],
    text: 'The bet is still 15 into 30, and only the player changes.',
    points: ['Most players at a home game are far from 1 in 4, and many of them seldom bluff on the river.', 'They also tend not to study your habits, so mixing gains you little against them.'],
    key: 'Read the player first, and mix only when the two answers are really equal.' },
];
