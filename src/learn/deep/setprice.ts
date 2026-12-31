import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'setprice', part: 'Stack sizes', since: '1.32.0', title: 'Calling with a small pair',
  idea: 'Call a raise with a small pair when the chips still behind are about 10 to 20 times what the call costs you. When the stacks are too short for that, the hope of a set is not a good reason to call.',
  points: [
    'A small pair gets much stronger when a third card of its rank comes, but the flop brings one only about 1 time in 8.5.',
    'Calling a raise in the hope of that card is called set-mining, and it pays only if you can win far more chips later.',
    'To check this, take the shorter of the two stacks after your call, and divide what is left by the price of the call.',
    'Aim nearer 20 when the raiser plays lots of hands or you have to act first after the flop, because you get paid less then.',
    'A re-raise makes the call much dearer while the stacks stay the same, so small pairs often have to fold to one.',
  ],
  example: { hole: ['6h', '6d'], board: ['Kd', '8s', '6c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 9']] }, text: 'You paid 6 with 194 still behind, about 32 times the call, and the flop brings a third 6. A player who has a king or two aces can now lose a very big pot to you.' },
  spots: [
    { kind: 'choice', ask: 'UTG raises and you both have 200 chips. What do you do?', hole: ['4s', '4d'], hand: { pos: 'BTN', acts: [['UTG raises to 6', 'HJ folds', 'CO folds']] }, options: [
      { label: 'Fold', why: 'You give up a cheap chance to win a very big pot, because you have 32 times the call behind and an early raise is often a hand that pays.' },
      { label: 'Call 6', right: true, why: 'You pay 6 with 194 behind, which is about 32 times the call, so the few flops with a 4 can easily pay for all the misses.' },
      { label: 'Go all-in for 200', why: 'Hardly anybody calls 200 without a strong hand, and a bigger pair beats your 4s about 4 times in 5.' },
    ] },
    { kind: 'choice', ask: 'A set comes about 1 time in 8.5. Why is 7.5 times your call behind not enough?', options: [
      { label: 'You will not win it all each time you hit', right: true, why: 'They often have nothing to pay you with, and now and then your set loses, so the big wins have to be bigger to make up for it.' },
      { label: 'A set comes less often than that', why: 'The figure of 1 in 8.5 is right, which means about 7.5 misses for each hit. The trouble is what happens after you hit.' },
      { label: 'It is enough, because it covers the misses', why: 'It would cover them if you won every chip behind each time you hit and never lost with a set, but real hands do not go like that.' },
    ] },
    { kind: 'choice', ask: 'You raise to 6 and the BB re-raises to 24. What do you do?', hole: ['3s', '3c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB raises to 24']], stacks: { CO: 200, BB: 120 } }, steps: ['The BB started the hand with 120 chips and seldom re-raises.'], options: [
      { label: 'Call 18', why: 'The BB has 96 left, only about 5 times your call, so even winning all of it every time you hit would not pay for the misses.' },
      { label: 'Raise to 60', why: 'A player who seldom re-raises tends to have a big hand here, and they will not fold it for this.' },
      { label: 'Fold', right: true, why: 'You would pay 18 with only 96 behind it, which is far too little for a hand that mostly needs a third 3.' },
    ] },
    { kind: 'choice', ask: 'You have only 40 chips and the CO has 500. Is it a good call just to hit a set?', hole: ['2h', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], stacks: { CO: 500, BTN: 40 } }, options: [
      { label: 'Yes, the CO has 500 to pay you with', why: 'You can only win as many chips from them as you have yourself, so most of their 500 is out of reach.' },
      { label: 'No, you have too few chips behind', right: true, why: 'After the call you have 34 left, less than 6 times the price, and that is too little even if you get all of it each time.' },
      { label: 'Yes, because 6 chips is a small price', why: 'The 6 is a big part of your 40, and you will miss the flop about 7.5 times for each time you hit.' },
    ] },
  ],
  tryIt: 'Before your next call with a small pair, work out how many times you could pay that price again out of the shorter stack.',
};

export const MORE: More[] = [
  { head: 'The pot alone is not enough', sum: [['Pot now', 9], ['Needed later', 36]],
    text: 'You miss about 7.5 times for each hit, so a call of 6 has to win 45 when you hit just to break even.',
    points: ['The pot of 9 gives you part of that, and the other 36 have to come from bets after the flop.', 'You will not collect every time and a set can lose, so you need far more than 36 behind.'],
    key: 'Look for 10 to 20 times your call in the shorter stack.' },
  { head: 'A set that earns little', hole: ['5s', '5h'], board: ['9c', '5d', '2s', 'Jh'],
    hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 9', 'BTN calls'], ['CO checks']] },
    text: 'You hit your set, but the CO has two high cards, so they bet 9 once and then give up.',
    points: ['Two unpaired cards miss the flop about 2 times in 3, and then there is often little more to win.', 'The few big pots have to pay for these small ones and for all the flops that you miss.'],
    key: 'A set gets paid well only when they have a hand too.' },
  { head: 'A small pair against an all-in', pay: [33, 30], hole: ['8s', '8c'],
    hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO is all-in for 30']], stacks: { CO: 30, BTN: 200 } },
    text: 'The CO puts all 30 chips in before the flop, so there are no later bets for a set to win.',
    points: ['Now your 8s get all five cards, and they can win without ever becoming a set.', 'Think about which hands this player pushes with, and whether you beat them often enough for the price.'],
    key: 'Against an all-in, count the price and forget the set rule.' },
];
