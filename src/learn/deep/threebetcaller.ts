import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'threebetcaller', part: 'Each kind of pot', since: '1.31.0', title: 'You called the second raise',
  idea: 'After a second raise the pot is big next to the chips behind, so a good pair is worth more than usual. How much more depends on the chips left and on who raised.',
  points: [
    'A-K and the biggest pairs can raise again. Call with hands such as J-J, 10-10 and A-Q of one suit, and let K-10 or A-7 go, because their top pair often has the weaker side card.',
    'The pot is 37 with 182 behind, so the SPR is about 5, while after one raise and one call it is about 15.',
    'With top pair and the best side card, or a pair higher than the board, a small bet is worth a call.',
    'When you have no pair and no draw, and an ace comes that you do not hold, fold even to a small bet, because many hands that raise back have one.',
    'Three of a kind is good enough for all your chips, but with one pair think about how many are left and how often this player raises back.',
  ],
  example: { hole: ['As', 'Ks'], board: ['Kh', '8d', '3c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB raises to 18', 'CO calls'], ['BB bets 12']] }, text: 'Call 12, because you have top pair with the best side card there is. You can call a bet on the turn too, since you still beat Q-Q and hands such as K-Q.' },
  spots: [
    { kind: 'choice', ask: 'The BB raises back to 18. Which hand is a good call?', hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB raises to 18']] }, options: [
      { label: 'K-10 of two suits', why: 'A king on the flop looks great, but the player who raised back often has A-K, so you can lose a lot of chips with it.' },
      { label: 'J-J', right: true, why: 'You are ahead of A-K before the flop and you act last, so calling 12 is good.' },
      { label: 'A-7 of one suit', why: 'When an ace comes, your 7 is likely to be the worse side card, and the flush comes too seldom to make up for that.' },
    ] },
    { kind: 'choice', ask: 'You have top pair and the BB bets 12. What do you do?', hole: ['Ad', 'Qd'], board: ['Qc', '8h', '3s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB raises to 18', 'CO calls'], ['BB bets 12']] }, options: [
      { label: 'Fold', why: 'The price is small and you have the best side card, so this gives up a hand that beats A-K and many bluffs.' },
      { label: 'Go all-in for 182', why: 'Most worse hands would fold to such a big raise, while A-A and K-K would be glad to call you.' },
      { label: 'Call 12', right: true, why: 'You keep A-K and the bluffs in the hand, and you can decide about the turn when you see what they do.' },
    ] },
    { kind: 'choice', ask: 'The flop has missed you and the BB bets 12. What do you do?', hole: ['Kh', 'Qh'], board: ['As', '8c', '3d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB raises to 18', 'CO calls'], ['BB bets 12']] }, options: [
      { label: 'Call 12', why: 'It looks cheap, but you have no pair and no real draw, and the ace fits the hands that raise back.' },
      { label: 'Raise to 40', why: 'Somebody with an ace is not going to fold to this, so you mostly give away 40 chips.' },
      { label: 'Fold', right: true, why: 'Your hand has nothing on this flop, so you let the 18 chips go and keep the other 182.' },
    ] },
    { kind: 'choice', ask: 'You both started with 100 chips and the BB goes all-in. What now?', hole: ['Ah', 'Qh'], board: ['Qs', '7s', '4d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB raises to 18', 'CO calls'], ['BB is all-in for 82']], stacks: { CO: 100, BB: 100 } }, steps: ['The BB raises back very often, and you have seen them go all-in with a flush draw or any pair.'], options: [
      { label: 'Fold, as an all-in means a huge hand', why: 'Some players only go all-in with a huge hand, but you have seen this one do it with far less.' },
      { label: 'Call 82', right: true, why: 'The chips behind were only about twice the pot and you have top pair with the best side card, so against this player you are well ahead.' },
      { label: 'Fold, and wait for three of a kind', why: 'Three of a kind does not come often enough to wait for, and you would give up many pots that you were going to win.' },
    ] },
  ],
  tryIt: 'The next time you call a second raise, divide the chips you have left by the pot when the flop comes.',
};

export const MORE: More[] = [
  { head: 'Why a good pair grows', sum: [['Pot after one raise and a call', 13], ['Pot after a second raise and a call', 37]],
    text: 'You start with 200 chips. After the second raise the pot is 37, and you have 182 left.',
    points: ['With one raise it is 13 with 194 left, so the SPR is about 15, and here it is about 5.', 'Bets of 25, 60 and then 97 put all your chips in, so each bet here takes a big part of your stack.'],
    key: 'The smaller the SPR, the more one good pair is worth.' },
  { head: 'Which hands like to call', sets: [['Good call', ['Jh', 'Js']], ['Good call', ['Ac', 'Qc']], ['Let it go', ['Kd', 'Th']]],
    text: 'Big cards of one suit and big pairs do well here, and a weak side card does badly.',
    points: ['A-Q of one suit can make a strong top pair, and now and then it makes a flush as well.', 'A small pair mostly needs three of a kind, which flops about 1 time in 8, so it wants deep stacks.'],
    key: 'Let go when your top pair would often have the weaker side card.' },
  { head: 'A quiet player bets everything', hole: ['Ac', 'Qc'], board: ['Qd', '8h', '3c', '5s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB raises to 18', 'CO calls'], ['BB bets 25', 'CO calls'], ['BB is all-in for 157']] },
    text: 'A quiet player raised back, bet 25 on the flop and now goes all-in for 157.',
    points: ['Players like this seldom put in 200 chips with A-K, which has no pair on this board.', 'That mostly leaves K-K and A-A, and both of them beat your pair of queens.'],
    key: 'Fold one pair when a quiet player wants all of a deep stack.' },
];
