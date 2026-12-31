import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'finaltable', part: 'Tournaments', since: '1.35.0', title: 'Prize jumps at the final table',
  idea: 'Every player who goes out before you moves you up to a bigger prize, so a fold can pay you. Look at the other stacks before you put yours at risk.',
  points: [
    'Count the stacks that are shorter than yours before a big call, because each of those players may go out before you.',
    'Against a bigger stack that is all-in, call only with very strong hands while a shorter stack is still in.',
    'When you are the shortest and two bigger stacks are all-in, fold nearly all your hands, since one of them may go out.',
    'A short stack that is all-in alone can take only a part of your chips, so a good hand such as A-10 is enough to call.',
    'Waiting is not free, because the blinds keep coming, so a short stack still has to pick a hand and go all-in.',
  ],
  example: { hole: ['9s', '9d'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 60, SB: 120, BB: 20 }, acts: [['BTN is all-in for 60', 'SB is all-in for 120']] }, text: 'Fold the 9-9, although a call would win a few chips on average. If the SB wins this pot, the BTN goes out and you move up from third to second without risking the rest of your chips.' },
  spots: [
    { kind: 'choice', ask: 'Prizes are 50, 30 and 20. The SB has 120 chips, you have 60 and the BTN has 20. What now?', hole: ['As', 'Jd'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 20, SB: 120, BB: 60 }, acts: [['BTN folds', 'SB is all-in for 120']] }, options: [
      { label: 'Call with your last 58', why: 'A-J is a good hand, but here you need to win about 64 times in 100, and against a sensible all-in it wins about half.' },
      { label: 'Fold', right: true, why: 'Losing would send you out third while the BTN has only 20 chips, and a win adds much less prize money than a loss takes.' },
      { label: 'Call, since only one can beat you', why: 'One player is enough to put you out, and third pays 20 while your stack is worth about 34 if you fold.' },
    ] },
    { kind: 'choice', ask: 'Prizes are 50, 30 and 20, and you are the shortest with 20 chips. What do you do?', hole: ['Kh', 'Qs'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 60, SB: 120, BB: 20 }, acts: [['BTN is all-in for 60', 'SB is all-in for 120']] }, options: [
      { label: 'Call, the pot is big', why: 'The pot is big but you still have to win it, and K-Q does that only about 27 times in 100 against two strong hands.' },
      { label: 'Call, you are short anyway', why: 'Being the shortest is a reason to wait here, because if the SB wins, the BTN goes out and you are sure of 30.' },
      { label: 'Fold', right: true, why: 'The two of them play for each other and the BTN can go out, which moves you up a place while you watch.' },
    ] },
    { kind: 'choice', ask: 'Prizes are 50, 30 and 20. You have 60 chips and the BTN goes all-in for 20. What now?', hole: ['As', 'Jd'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 20, SB: 120, BB: 60 }, acts: [['BTN is all-in for 20', 'SB folds']] }, options: [
      { label: 'Call 18', right: true, why: 'A loss still leaves you 40 chips, so you need to win only about 45 times in 100, and A-J does better than that.' },
      { label: 'Fold, to stay safe', why: 'You are safe either way, because this player cannot put you out, and a win takes them out and moves you up.' },
      { label: 'Raise to 60', why: 'The BTN is all-in and the SB has folded, so your extra chips would have nobody to play against and would come back.' },
    ] },
    { kind: 'choice', ask: 'Prizes are 50, 30 and 20. You have 60 chips, the BTN has 20 and the SB goes all-in for 120. What now?', hole: ['Ac', 'Ad'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 20, SB: 120, BB: 60 }, acts: [['BTN folds', 'SB is all-in for 120']] }, options: [
      { label: 'Fold and let the BTN go out', why: 'Waiting is good with most hands, but A-A is so far ahead that the chips it wins are worth the risk.' },
      { label: 'Call with your last 58', right: true, why: 'A-A wins more than 80 times in 100 here, which is well above the 64 that you need.' },
      { label: 'Fold, second place is enough', why: 'A win gives you 120 of the 200 chips, so first place becomes likely, and A-A gets you there most of the time.' },
    ] },
  ],
  tryIt: 'At your next final table, look for the shortest stack before you call an all-in.',
};

export const MORE: More[] = [
  { head: 'The next prize up', bars: [{ label: 'First gets 50', v: 0.5 }, { label: 'Second gets 30', v: 0.3 }, { label: 'Third gets 20', v: 0.2 }],
    text: 'Three players are left with 120, 60 and 20 chips, and you have the 60.',
    points: ['If you fold and the big stack knocks out the short one, your stack rises from about 34 to 36 in prize money.', 'You gain because second place is then yours at least, and you put no chips in to get it.'],
    key: 'With 60 against 120 and a 20 stack still in, call only if you win 64 in 100.' },
  { head: 'Two bigger stacks all-in', hole: ['Ts', 'Th'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 60, SB: 120, BB: 20 }, acts: [['BTN is all-in for 60', 'SB is all-in for 120']] },
    text: 'You have 20 chips, the BTN goes all-in for 60 and then the SB for 120.',
    points: ['Fold, because if the SB wins this pot, the BTN goes out and you are sure of 30 without risking a chip.', 'A call with 10-10 wins this three-way pot only about 42 times in 100, so it often ends your game.'],
    key: 'As the shortest, watch this fight unless you hold A-A or K-K.',
    note: 'A-A is a clear call here and K-K a narrow one.' },
  { head: 'The short stack on their own', hole: ['Ad', 'Th'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 20, SB: 120, BB: 60 }, acts: [['BTN is all-in for 20', 'SB folds']] },
    text: 'You have 60 chips, the BTN goes all-in for 20 and the SB folds.',
    points: ['Call with good hands, because you keep 40 chips if you lose, and a win takes the BTN out.', 'You need to win about 45 times in 100 here, against about 64 when the big stack puts you all-in.'],
    key: 'Call a short stack alone with A-10, but fold it to a bigger one.',
    note: 'Against a player who waits for big hands, fold your weaker aces too.' },
];
