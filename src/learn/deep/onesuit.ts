import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'onesuit', part: 'Your hand and the board', since: '1.31.0', title: 'Three cards of one suit',
  idea: 'When the flop is all one suit, keep your bets small and look for the ace or king of that suit in your hand. With a small flush, or with no card of the suit, be slow to play for a big pot.',
  points: [
    'Somebody can already have a flush on this flop, but against one or two players that does not happen often.',
    'The ace of the suit is worth a lot, because nobody else can have the best flush and one more card of that suit gives it to you.',
    'When you bet, about a third of the pot is enough, since hands with nothing often fold to it and you lose less to a flush.',
    'A small flush is usually ahead on the flop, but a fourth card of the suit or a big raise can change that.',
    'With one pair or two pair and no card of the suit, keep the pot small, and fold to big bets from careful players.',
  ],
  example: { hole: ['As', 'Qd'], board: ['Js', '7s', '3s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet 4 into the pot of 13. You have only ace high so far, but nobody else can have the best flush, and one more spade gives it to you.' },
  spots: [
    { kind: 'choice', ask: 'You flop a small flush and the BB checks. What is best?', hole: ['6c', '5c'], board: ['Kc', '9c', '3c'], hand: { pos: 'HJ', acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Check and trap them', why: 'A fourth club comes by the river about 3 times in 10, and then a single higher club beats you, so a free card is a gift to them.' },
      { label: 'Bet 6', right: true, why: 'Pairs and hands with one high club can pay this, and if a bigger flush raises you, you have put in very little.' },
      { label: 'Bet all your 194 chips', why: 'Almost every hand that you beat folds to this, while a bigger flush is happy to call.' },
    ] },
    { kind: 'choice', ask: 'A fourth diamond comes and the CO bets the whole pot. What do you do?', hole: ['7d', '6d'], board: ['Qd', '9d', '2d', 'Kd'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN bets 5', 'CO calls'], ['CO bets 25']] }, options: [
      { label: 'Call 25', why: 'Your flush was strong on the flop, but now the ace, jack, 10 or 8 of diamonds alone beats it, and those are cards that people call a flop bet with.' },
      { label: 'Raise to 90', why: 'A hand without a higher diamond would mostly fold, so mostly better flushes would call you.' },
      { label: 'Fold', right: true, why: 'One higher diamond is enough to beat you now, and a bet this big after a call often means that they have it.' },
    ] },
    { kind: 'choice', ask: 'You bet top pair and the BB raises big. What do you do?', hole: ['Kd', 'Qc'], board: ['Ks', '8s', '4s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4', 'BB raises to 30']] }, steps: ['You have played with this player for a long time, and they raise a flop only with a flush or a set.'], options: [
      { label: 'Fold', right: true, why: 'You have no spade, so against a flush you almost never win, and you have only put 10 chips into this pot.' },
      { label: 'Call 26', why: 'More bets are likely to follow, and any fourth spade leaves you with a hand that you cannot call with.' },
      { label: 'Raise all-in', why: 'You would put in 190 more chips, and neither a flush nor a set is going to fold to you.' },
    ] },
    { kind: 'choice', ask: 'The CO bets small into you. What do you do?', hole: ['Ah', 'Tc'], board: ['Qh', '7h', '2h'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4']] }, options: [
      { label: 'Fold', why: 'You have no pair yet, but your ace of hearts can make the best flush, and it costs only 4 to see the next card.' },
      { label: 'Call 4', right: true, why: 'You pay 4 for a pot of 21, so you need about 19 in 100, and a heart comes on the next card about that often.' },
      { label: 'Raise to 60', why: 'You would risk 60 to win 17, and the hands that stay are mostly flushes and sets that are ahead of you.' },
    ] },
  ],
  tryIt: 'At your next flop of one suit, look for the ace or king of that suit in your hand before you do anything else.',
};

export const MORE: More[] = [
  { head: 'The chance of a flush', bars: [{ label: 'One other player', v: 0.04 }, { label: 'Three other players', v: 0.12 }, { label: 'Five other players', v: 0.2 }],
    text: 'The flop is all hearts and you hold none. These are the chances that somebody has a flush already.',
    points: ['The figures count random cards, as if nobody had folded before the flop.', 'People like to keep two cards of one suit, so at a real table it happens somewhat more often.'],
    key: 'With several players in, believe a big bet on a flop of one suit.' },
  { head: 'The ace of the suit', hole: ['Ac', 'Jd'], board: ['Tc', '6c', '2c'],
    text: 'You have only ace high, but your ace is a club.',
    points: ['One more club gives you the best flush, and by the river that happens about 35 times in 100.', 'The king of clubs is nearly as good, because only a flush with the ace can then beat yours.'],
    key: 'With the ace of the suit, you can call a small bet even without a pair.' },
  { head: 'A small flush', hole: ['5s', '4s'], board: ['Js', '9s', '2s'],
    text: 'You have a flush, but almost the lowest one there is.',
    points: ['Bet it small, so that pairs and draws still pay you and a bigger flush wins less from you.', 'When a fourth spade comes, any higher spade beats you, so check and think hard before you pay a big bet.'],
    key: 'A small flush is good for a small or medium pot.' },
];
