import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'riveroptions', part: 'Turn and river', since: '1.32.0', title: 'A medium hand on the river',
  idea: 'With a medium hand on the river, bet small if worse hands will often call. If they will not, check, and call a bet only when this player bluffs often enough.',
  points: [
    'A medium hand beats some of their hands and loses to others, like top pair with a weak side card or a middle pair.',
    'Before you act, ask which worse hands would call a small bet, and how often this player bets with nothing.',
    'When you make that small bet first it is called a block bet, because it often takes the place of a bigger bet from them.',
    'If few worse hands can call, check, and then call their bet if they often bet with nothing.',
    'When they seldom bluff, check and fold to a big bet, even though your hand looked nice a moment ago.',
  ],
  example: { hole: ['Kc', '9c'], board: ['Kh', '8d', '4s', '2c', 'Jh'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO checks'], []] }, text: 'Bet 8, which is about a third of the pot, because a weaker king, a jack or an 8 can pay that much. If a player who seldom bluffs raises you, fold and keep the rest of your chips.' },
  spots: [
    { kind: 'choice', ask: 'You act first on the river. What is best?', hole: ['Qd', 'Td'], board: ['Qs', '8h', '4c', '2d', '3h'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], []] }, steps: ['The BTN calls small bets with any pair and seldom raises without a very strong hand.'], options: [
      { label: 'Bet 40', why: 'A bet this big sends most pairs of 8s away, and the hands that still call are often a better queen or more.' },
      { label: 'Bet 8', right: true, why: 'Pairs of 8s and other small pairs can pay a third of the pot, and there are many more of those than better queens.' },
      { label: 'Check, and fold to any bet', why: 'Your queen is ahead of most of what this player has after they checked the turn, so giving it up that fast throws away a good share of pots.' },
    ] },
    { kind: 'choice', ask: 'The flop draws all missed. What is your plan?', hole: ['Ah', 'Th'], board: ['Ks', 'Ts', '4d', '2c', '3h'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO checks'], []] }, steps: ['The CO likes to bet when somebody checks to them, and you have often seen them do it with nothing.'], options: [
      { label: 'Check, then call a fair bet', right: true, why: 'Two spades or Q-J would have missed here, and this player tends to bet those, so your pair of 10s can catch them.' },
      { label: 'Bet 8', why: 'The missed draws fold at once and a king calls or raises, so you give up the chips that their bluff would have handed you.' },
      { label: 'Check, then fold to a bet', why: 'This player often bets with nothing, so a fold lets them take the pot with a hand that you beat.' },
    ] },
    { kind: 'choice', ask: 'You checked and a quiet player bets 30 into 49. What do you do?', hole: ['Jd', 'Td'], board: ['Jc', '7h', '4h', '9s', 'Ah'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO bets 12', 'BB calls'], ['BB checks', 'CO bets 30']] }, options: [
      { label: 'Call 30', why: 'The ace and the third heart are both bad for your jacks, and a quiet player who bets big now mostly has one of them, so you pay 30 to see it.' },
      { label: 'Fold', right: true, why: 'Your pair of jacks only beats a bluff here, and this player seldom has one, so the 30 chips stay with you.' },
      { label: 'Raise to 90', why: 'A flush will not fold and a missed hand will not call, so the raise can only cost you more.' },
    ] },
    { kind: 'choice', ask: 'You bet small and a quiet player raises. What now?', hole: ['Ac', '8c'], board: ['As', 'Jd', '6h', '3c', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB bets 8', 'BTN raises to 32']] }, options: [
      { label: 'Call 24', why: 'The price asks you to win about 27 times in 100, and a quiet player who raises the river has a bluff much less often than that.' },
      { label: 'Raise to 90', why: 'The hands that you beat would fold, and two pair or better would be glad to call.' },
      { label: 'Fold', right: true, why: 'A quiet player mostly raises here with two pair or better, so your pair of aces is behind and you can let the 8 chips go.' },
    ] },
  ],
  tryIt: 'On your next river with a medium hand, name a worse hand that would call before you bet.',
};

export const MORE: More[] = [
  { head: 'Three plans, ten rivers', bars: [{ label: 'They have a worse hand', v: 0.7, tone: 'good' }, { label: 'They have a better hand', v: 0.3, tone: 'bad' }],
    text: 'A quiet player has a worse hand on 7 rivers of 10 and a better one on 3, and each of them would call 8.',
    points: ['Bet 8 and you win 56 chips and lose 24, so over those 10 rivers the bet earns you 32.', 'Check, and only the better hands bet 18, so calling them loses 54, while folding loses nothing more.'],
    key: 'Against a player who never bluffs, bet small or be ready to fold.' },
  { head: 'The block bet in a hand', hole: ['Js', '9s'], board: ['Jc', '7d', '4h', '2s', 'Qd'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], []] },
    text: 'A queen arrives on the river, and your jack is now only the second pair.',
    points: ['A check might face a bet of 18, but by betting 8 first you often see the showdown for less.', 'A 7 or a weaker jack can still call you, so the small bet also earns something.'],
    key: 'Bet small to reach the showdown for less, and fold if they raise.' },
  { head: 'Check to a bluffer', pay: [40, 16],
    text: 'The pot is 24, you check, and a player who loves to bluff bets 16.',
    points: ['You pay 16 for a pot of 56, so your hand has to win about 29 times in 100 for the call to pay.', 'A small bet from you would let their missed hands fold, so checking earns more here.'],
    key: 'Against a bluffer, check and let them put the chips in.' },
];
