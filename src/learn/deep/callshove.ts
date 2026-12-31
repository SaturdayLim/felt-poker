import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'callshove', part: 'Tournaments', since: '1.35.0', title: 'Calling an all-in',
  idea: 'A call usually needs a better hand than an all-in of your own, because a call can never make anybody fold. Work out how often you must win, and then think about which hands they would do this with.',
  points: [
    'Divide what the call costs by the pot as it will be after your call, and you have the share of the time that you need to win.',
    'Picture the hands of the player who is all-in, because from an early seat they are mostly strong while from the BTN with a short stack they can be almost anything.',
    'With players still to act after you, fold your close hands, since one of them can have a big hand.',
    'A very small all-in gives you such a good price in the BB that many weak looking hands are worth a call.',
    'Close to the prizes you should call with even fewer hands than these chip sums say, and the next lessons show why.',
  ],
  example: { hole: ['Kc', '7d'], hand: { pos: 'BB', stacks: { BTN: 10, BB: 60 }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN is all-in for 10', 'SB folds']] }, text: 'Call the 8 chips, because you need to win only 38 times in 100. With 5 BB on the BTN they have so many hands that your king wins more often than that.' },
  spots: [
    { kind: 'choice', ask: 'The CO is all-in for 24 and the SB folds. How often must you win for a call to break even?', hole: ['9s', '9h'], hand: { pos: 'BB', stacks: { CO: 24, BB: 80 }, acts: [['UTG folds', 'HJ folds', 'CO is all-in for 24', 'BTN folds', 'SB folds']] }, options: [
      { label: 'About 80 in 100', why: 'This divides your 22 chips by the 27 in the middle, but the pot that you play for also holds your own call, so it is 49.' },
      { label: 'About 45 in 100', right: true, why: 'You add 22 chips to play for a pot of 49, and 22 out of 49 is a little under half.' },
      { label: 'About 30 in 100', why: 'A price this good needs a much bigger pot compared with your call, so calling on this number would lose you chips.' },
    ] },
    { kind: 'choice', ask: 'The BTN is all-in for 30 and the SB folds. What do you do in the BB?', hole: ['Ac', 'Qd'], hand: { pos: 'BB', stacks: { BTN: 30, BB: 80 }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN is all-in for 30', 'SB folds']] }, options: [
      { label: 'Fold, only 2 chips are yours', why: 'The 2 chips are in the pot already, and what counts is whether the call of 28 pays, which with A-Q it does.' },
      { label: 'Fold, they have a big pair', why: 'They can have one, but from the BTN they also do this with many aces, kings and smaller pairs.' },
      { label: 'Call 28', right: true, why: 'You need to win 46 times in 100, and A-Q does clearly better than that against the many hands of a BTN.' },
    ] },
    { kind: 'choice', ask: 'Which change should make you call an all-in with fewer hands?', options: [
      { label: 'Their stack is much smaller', why: 'A smaller all-in costs less compared with the blinds, and they do it with weaker hands, so you can call with more.' },
      { label: 'They sit on the BTN, not UTG', why: 'From the BTN they have only the two blinds to get past, so they go all-in with more hands and you can call with more of yours.' },
      { label: 'Two players act after you', right: true, why: 'Either of them can still have a big hand, so a call that was only just good enough is now a fold.' },
    ] },
    { kind: 'choice', ask: 'The BTN is all-in for 6 and the SB folds. What do you do in the BB?', hole: ['Jd', '7c'], hand: { pos: 'BB', stacks: { BTN: 6, BB: 80 }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN is all-in for 6', 'SB folds']] }, options: [
      { label: 'Call 4', right: true, why: 'You need to win 31 times in 100, and a BTN with 3 BB can have almost any two cards, so J-7 does better than that.' },
      { label: 'Fold, J-7 is too weak', why: 'It is a weak hand, but you get a pot of 13 for 4 chips, and against a stack this small it wins often enough to pay.' },
      { label: 'Fold and keep your chips', why: 'Saving 4 chips feels careful, but each good price that you turn down leaves you with a smaller stack in the long run.' },
    ] },
  ],
  tryIt: 'At the next all-in against you, work out how many times in 100 you need to win before you choose.',
};

export const MORE: More[] = [
  { head: 'The price of a call', pay: [19, 14],
    text: 'The BTN is all-in for 16 chips, the SB folds, and you are in the BB with 2 chips already in.',
    points: ['You add 14 to play for a pot of 33, so you need to win about 42 times in 100.', 'An all-in can win without showing a card, but a call wins only if your hand is best at the end.'],
    key: 'A call of 14 for a pot of 33 has to win 42 times in 100.',
    note: 'A smaller all-in gives a better price, so more hands can call it.' },
  { head: 'The seat they are in', bars: [{ label: 'A-10 against a BTN all-in', v: 0.52 }, { label: 'A-10 against a UTG all-in', v: 0.32 }],
    text: 'You are in the BB with A-10, facing 30 chips from the BTN or UTG, and need 46 in 100.',
    points: ['From the BTN they go all-in with weaker aces and many kings, so your A-10 does well enough.', 'From UTG they mostly hold big pairs and big aces, and A-10 is far behind those.'],
    key: 'Call A-10 against 15 BB from the BTN and fold it against UTG.',
    note: 'A player who is rarely all-in has strong hands from any seat.' },
  { head: 'One hand, two answers', hole: ['Ah', '8c'], hand: { pos: 'BTN', stacks: { CO: 30, BTN: 30, SB: 80, BB: 80 }, acts: [['UTG folds', 'HJ folds', 'CO is all-in for 30']] },
    text: 'You are on the BTN with A-8 and 30 chips, and the CO is all-in for 30 before you.',
    points: ['If all had folded to you, going all-in with A-8 would pay, because the blinds mostly fold.', 'Against the CO nobody folds, and A-8 is behind many of the hands that they do this with.'],
    key: 'With 15 BB on the BTN, go all-in with A-8 first, and fold it to a CO all-in.',
    note: 'The blinds still act after you, which is one more reason to fold.' },
];
