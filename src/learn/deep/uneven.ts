import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'uneven', part: 'Stack sizes', since: '1.32.0', title: 'Different stacks in one pot',
  idea: 'Between two players, only the smaller stack can be won or lost. When a short player is all-in and the side pot is still empty, a bluff at the third player has very little to win.',
  points: [
    'Against each player, count only the smaller of your two stacks, which is called the effective stack.',
    'When one of three players is short, their chips and the same amount from the others make the main pot, and the rest goes into a side pot.',
    'A player who is all-in cannot fold, so to win the main pot you need a better hand than theirs at the end.',
    'While the side pot is empty, check your weak hands, because a fold from the third player adds no chips to what you can win.',
    'Your strong hands can still bet, because worse hands pay their chips into the side pot when they call.',
  ],
  example: { hole: ['8h', '7h'], board: ['Kh', '9h', '3c', '2s', 'Qd'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN is all-in for 20', 'SB folds', 'BB calls', 'CO calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO checks'], ['BB checks']] }, text: 'Check, because the BTN is all-in and cannot fold, and your missed draw will almost never beat them. A bet could only make the BB fold, and that would not add a single chip to what you can win.' },
  spots: [
    { kind: 'choice', ask: 'The HJ is all-in for 50, you have 200 and the BB has 120. What is the most you can lose in this hand?', hole: ['Ah', 'Kd'], hand: { pos: 'SB', stacks: { HJ: 50, SB: 200, BB: 120 }, acts: [['UTG folds', 'HJ is all-in for 50', 'CO folds', 'BTN folds']] }, options: [
      { label: '200', why: 'You have 200 in front of you, but nobody else in this hand has that many, so the top 80 of your chips cannot be called.' },
      { label: '50', why: 'That is the most you can lose to the HJ, but the BB can still come in, and the two of you can go on betting up to 120.' },
      { label: '120', right: true, why: 'The BB has the biggest stack that you face. The first 50 goes into the main pot, and up to 70 more can go into a side pot between you and the BB.' },
    ] },
    { kind: 'choice', ask: 'Your flush draw missed and the BB checks to you on the river. What do you do?', hole: ['Jc', 'Tc'], board: ['Ac', '7c', '3d', '9s', '2h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN is all-in for 40', 'SB folds', 'BB calls', 'CO calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO checks'], ['BB checks']] }, options: [
      { label: 'Bet 60 to make the BB fold', why: 'The BB may well fold, but you still have to show your missed draw against the BTN, so the fold wins you nothing and a call costs you 60.' },
      { label: 'Check', right: true, why: 'The side pot is empty, so there is nothing for a bluff to win. You lose the hand if the BTN has you beaten, but you do not lose any more chips.' },
      { label: 'Bet 20, which is a cheap bluff', why: 'It is cheaper, but it still has nothing to win, and a BB with any pair will often call such a small bet.' },
    ] },
    { kind: 'choice', ask: 'You called a bet on the flop, so there is a side pot now. What has changed for a bluff?', hole: ['Ks', 'Qs'], board: ['8s', '5s', '2c', '3d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN is all-in for 10', 'SB folds', 'BB calls', 'CO calls'], ['BB bets 30', 'CO calls'], ['BB checks']] }, options: [
      { label: 'It can now win the side pot of 60', right: true, why: 'The BB can fold and leave you the 60 chips that only the two of you paid for. The main pot of 31 still goes to the best hand between you and the BTN.' },
      { label: 'It can now win the whole pot', why: 'The BTN is all-in and cannot fold, so no bet of yours takes the main pot away from them.' },
      { label: 'Nothing, because a player is all-in', why: 'An all-in player only stops a bluff from taking their pot. The side pot has real chips in it, and the BB can still give them up.' },
    ] },
    { kind: 'choice', ask: 'The BB checks to you and the side pot is empty. What is best?', hole: ['9c', '9h'], board: ['Kd', '9d', '4s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN is all-in for 20', 'SB folds', 'BB calls', 'CO calls'], ['BB checks']] }, options: [
      { label: 'Check, because the side pot is empty', why: 'The empty side pot is a reason not to bluff, but you have three 9s. A check lets the BB see a free card and keeps their chips in front of them.' },
      { label: 'Bet 30', right: true, why: 'A king or two diamonds can call you, and those chips go into a side pot that you will usually win.' },
      { label: 'Go all-in', why: 'With a normal stack that is 180 chips into a pot of 61, so most of the worse hands fold and you are paid very little.' },
    ] },
  ],
  tryIt: 'When somebody is all-in, say to yourself how many chips are in the side pot, and then decide on a bet.',
};

export const MORE: More[] = [
  { head: 'Two pots, two sizes', sum: [['Main pot, 3 x 30', 90], ['Side pot, 2 x 50', 100]],
    text: 'A short player is all-in for 30, and you and the BB have each put in 80.',
    points: ['The short player can win 90 at most, because they can only take 30 from each of you.', 'The other 100 chips are a second contest, and only you and the BB are in it.'],
    key: 'Against each player, the smaller stack sets the limit.' },
  { head: 'A bluff that wins nothing', hole: ['6s', '5s'], board: ['As', 'Ts', '4d', 'Jc', '2h'],
    text: 'A short player is all-in, the BB checks the river to you, and your flush draw has missed.',
    points: ['If the BB folds, you still have to beat the all-in player, which a missed draw will seldom do.', 'If the BB calls with a better hand, the chips you bet are lost on top of the rest.'],
    key: 'While the side pot is empty, do not bluff the third player.' },
  { head: 'A bet that protects your hand', hole: ['8h', '8c'], board: ['7d', '4s', '2c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN is all-in for 20', 'SB folds', 'BB calls', 'CO calls'], ['BB checks']] },
    text: 'Your pair may well be ahead of the all-in player, and the BB checks to you.',
    points: ['If the BB folds two high cards like K-Q, they lose their chance of about 1 in 4 to pass you.', 'That makes the main pot more often yours, although a better hand will not fold and takes your bet.'],
    key: 'Bet when a fold from the third player helps you win the main pot.' },
];
