import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'levels', part: 'Tournaments', since: '1.35.0', title: 'Rising blinds and your stack',
  idea: 'In a tournament the blinds go up, so a stack that stays the same is worth less each time. Count it in big blinds (BB), because that number decides how you should play.',
  points: [
    'Each time the blinds go up, divide your chips by the BB to see where you stand.',
    'With about 100 BB you can play your normal game, because a raise or a call costs little and you have room to fold later.',
    'With about 40 BB you still raise your good hands, but call fewer raises with small pairs and small cards of one suit, since there is not much left to win when they hit.',
    'With about 20 BB, decide before you raise whether you will call an all-in, and against a raise from another player mostly go all-in or fold.',
    'With about 10 BB, go all-in or fold when nobody has entered the pot, because a small raise already puts almost a third of your stack in.',
  ],
  example: { hole: ['As', 'Qd'], hand: { pos: 'BTN', stacks: { CO: 200, BTN: 40 }, acts: [['UTG folds', 'HJ folds', 'CO raises to 6']] }, text: 'You have 20 BB, so go all-in for 40, because many of the hands that the CO raises will fold and give you the 9 chips in the pot. A call would put 6 of your 40 chips in and leave you to guess after a flop that often misses you.' },
  spots: [
    { kind: 'choice', ask: 'You have 3000 chips and the blinds go up to 100 and 200. How many BB do you have?', options: [
      { label: '30 BB', why: 'That divides by the SB of 100, and the measure is the BB of 200, so you have half as much as this says.' },
      { label: '15 BB', right: true, why: '3000 divided by 200 is 15, which is short enough that you should be ready to go all-in.' },
      { label: '10 BB', why: 'This divides by 300, which is both blinds together, while the count uses only the BB.' },
    ] },
    { kind: 'hand', ask: 'You have 40 chips and UTG raises to 6. What do you do?', hole: ['7h', '6h'], pos: 'BTN', stacks: { UTG: 200, BTN: 40 }, acts: [['UTG raises to 6', 'HJ folds', 'CO folds']], options: [
      { do: 'calls', g: 'red', why: '6 is a large part of 40 chips, and about 2 flops in 3 will not pair either of your cards.' },
      { do: 'is all-in for 40', g: 'red', why: 'An early raise is often a strong hand that calls, and then your 7 and 6 are usually well behind.' },
      { do: 'folds', g: 'green', why: 'With 20 BB your chips are better kept for a hand that is strong enough to go all-in.' },
    ] },
    { kind: 'hand', ask: 'You have 80 chips and all players fold to you. What is best?', hole: ['Ah', 'Jc'], pos: 'CO', stacks: { CO: 80 }, acts: [['UTG folds', 'HJ folds']], options: [
      { do: 'raises to 6', g: 'green', why: '40 BB is still enough for a normal raise, and you can fold later if a strong hand shows itself.' },
      { do: 'is all-in for 80', g: 'blue', why: 'You would risk 80 chips to win 3, and the hands that call are mostly the ones that have A-J beaten.' },
      { do: 'folds', g: 'blue', why: 'A-J is a good hand with only three players left to act, so folding it lets the blinds wear your stack down.' },
    ] },
    { kind: 'choice', ask: 'You have 40 chips and the CO raises to 6. What is best?', hole: ['9s', '9d'], hand: { pos: 'BTN', stacks: { CO: 200, BTN: 40 }, acts: [['UTG folds', 'HJ folds', 'CO raises to 6']] }, options: [
      { label: 'All-in for 40', right: true, why: 'Your 9s are ahead of many hands that the CO raises, and a fold from them gives you the 9 chips without a flop.' },
      { label: 'Call 6', why: 'With 200 chips a call is good, but with 40 a third 9 comes too seldom, and most other flops bring a higher card.' },
      { label: 'Fold', why: 'This gives up a strong pair against a late seat, and at 20 BB you will not get many better chances.' },
    ] },
  ],
  tryIt: 'In your next home tournament, divide your stack by the BB each time the blinds go up and remember the number.',
};

export const MORE: More[] = [
  { head: 'The same chips, fewer BB', steps: ['Blinds 10 and 20: 2000 chips are 100 BB.', 'Blinds 25 and 50: they are 40 BB.', 'Blinds 50 and 100: they are 20 BB.', 'Blinds 100 and 200: they are 10 BB.'],
    text: 'You have 2000 chips, and you still have 2000 after the blinds have gone up three times.',
    points: ['Your stack buys fewer rounds of blinds each time, so waiting for a great hand costs you a bigger share.', 'At 100 BB you can sit and wait, while at 10 BB a few quiet rounds take a large part of what you have.'],
    key: 'Divide your chips by the BB each time the blinds go up.' },
  { head: 'A raise that you give up', hole: ['Kc', 'Jc'], hand: { pos: 'CO', stacks: { CO: 40, BB: 40 }, acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB is all-in for 40']] },
    text: 'You have 40 chips and raise to 6, and then the BB puts you all-in.',
    points: ['A call costs 34 for a pot of 81, and against a strong all-in this hand wins too seldom to pay that.', 'So you fold and 6 of your 40 chips are gone, which is why the plan for an all-in comes before the raise.'],
    key: 'With 20 BB, know your answer to an all-in when you raise.' },
  { head: 'An early raise is stronger', hole: ['Ac', 'Ts'], hand: { pos: 'BTN', stacks: { UTG: 200, BTN: 40 }, acts: [['UTG raises to 6', 'HJ folds', 'CO folds']] },
    text: 'You have 40 chips and A-10 on the BTN, and UTG raises to 6.',
    points: ['Fold here, because UTG raises with fewer weak hands than the CO and will seldom give up to your all-in.', 'Against a raise from the CO, the same all-in wins chips on average, since many more of their hands fold.'],
    key: 'With 20 BB, fold A-10 to a raise from UTG.' },
];
