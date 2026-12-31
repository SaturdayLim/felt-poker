import type { Lesson } from '../lessons';
import type { More } from '../more';

/* You raised to 6, the BTN made it 18, you made it 42 and the BTN is all-in for 200. */
const ALLIN = ['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds', 'CO raises to 42', 'BTN is all-in for 200'];

export const LESSON: Lesson = {
  id: 'fourbet', part: 'Stack sizes', since: '1.31.0', title: 'All-in before the flop',
  idea: 'Each new raise before the flop usually means better cards, so the hands you need get better with every step. A-A and K-K are almost always happy to put in all 200 chips, while with Q-Q or A-K it depends on who you are playing.',
  points: [
    'The big blind of 2 counts as the first bet, so the raise to 6 is the second, the raise to 18 is called a 3-bet and the raise to 42 is a 4-bet.',
    'If you made it 42 and somebody goes all-in for 200, it costs you 158 more to win a pot that ends up at 403, so you need to win about 39 times in 100.',
    'Against somebody who only goes that far with Q-Q, K-K, A-A or A-K, your Q-Q or A-K wins about that often, so calling and folding come to nearly the same.',
    'When they also do it with J-J, 10-10 or A-Q, Q-Q wins about 55 times in 100 and A-K about 49, so then you can call gladly.',
    'Most players in a friendly game make a 4-bet only with their very best cards, which means that hands such as J-J and A-Q can often fold to it.',
  ],
  example: { hole: ['Ah', 'Ad'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']] }, text: 'Make it 42, which is your 4-bet. If the BTN then goes all-in for 200, call at once, because no other starting hand is ahead of two aces.' },
  spots: [
    { kind: 'hand', ask: 'The BTN makes it 18 over your raise. What do you do?', pos: 'CO', hole: ['Ks', 'Kh'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']], options: [
      { do: 'folds', g: 'blue', why: 'Only A-A is ahead of your kings, and it is much more likely that the BTN holds something worse, so this throws away a great hand.' },
      { do: 'raises to 42', g: 'green', why: 'You are very likely ahead, and 42 lets a worse pair or A-K call or come back at you while the pot grows.' },
      { do: 'is all-in for 200', g: 'blue', why: 'You would push 194 more chips into a pot of 27, so most worse hands fold and you miss what they would have paid to a smaller raise.' },
    ] },
    { kind: 'choice', ask: 'A careful player makes it 42. What do you do?', hole: ['Ad', 'Qc'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds', 'CO raises to 42']] }, steps: ['You have only seen the CO raise this far with Q-Q, K-K, A-A or A-K.'], options: [
      { label: 'Call 24', why: 'The price looks small, but every one of those hands is ahead of you, and a queen or an ace on the flop can cost you a lot more.' },
      { label: 'Fold', right: true, why: 'Your A-Q is behind all four hands, so you give up the 18 chips and keep the other 182.' },
      { label: 'Go all-in for 200', why: 'The hands that this player raises with are not going to fold, so you put in 200 chips while you are far behind.' },
    ] },
    { kind: 'choice', ask: 'The BTN is all-in. What do you do with your queens?', hole: ['Qs', 'Qh'], hand: { pos: 'CO', acts: [ALLIN] }, steps: ['The BTN is very quiet, and you have only seen them do this with A-A or K-K.'], options: [
      { label: 'Call, queens are too good to fold', why: 'Queens are a great hand on most nights, but against A-A or K-K they win only about 18 times in 100.' },
      { label: 'Call, they could have A-K', why: 'Anybody could in theory, but you have only seen this player do it with A-A or K-K, and a hope is not enough to pay 158.' },
      { label: 'Fold', right: true, why: 'You need to win 39 times in 100 and you would win far less than that, so keeping 158 chips is much better.' },
    ] },
    { kind: 'choice', ask: 'A loose player is all-in. What do you do with A-K?', hole: ['As', 'Kd'], hand: { pos: 'CO', acts: [ALLIN] }, steps: ['The BTN goes all-in often, and you have seen them do it with 10-10 and with A-Q.'], options: [
      { label: 'Call 158', right: true, why: 'This player has many hands that you beat or that are close to you, so you win about half of the time when you only need 39 in 100.' },
      { label: 'Fold, you do not even have a pair', why: 'You have no pair yet, but five cards are still to come, and A-K is far ahead of A-Q.' },
      { label: 'Fold, and wait for aces', why: 'Aces come about once in 221 hands, and a player this loose gives you good spots long before that.' },
    ] },
  ],
  tryIt: 'The next time you see a 4-bet at your table, remember the cards if they are shown, so you know what that player does it with.',
};

export const MORE: More[] = [
  { head: 'How it gets to all-in', steps: ['CO raises to 6.', 'BTN raises to 18, the 3-bet.', 'CO raises to 42, the 4-bet.', 'BTN is all-in for 200.'],
    text: 'Each raise is around 2 or 3 times the one before, until the only big step left is all your chips.',
    points: ['A normal raise over 42 would be around 100, half your stack, so many players just put in everything.', 'Few people risk that much with a medium hand, so each step leaves fewer weak hands.'],
    key: 'The more raises there are, the better your cards need to be.' },
  { head: 'A-K against three players', bars: [{ label: 'Only A-A or K-K', v: 0.19, tone: 'bad' }, { label: 'Q-Q or better, and A-K', v: 0.39 }, { label: '10-10 or better, A-Q, A-K', v: 0.49, tone: 'good' }],
    text: 'These are examples of what a player can go all-in with, and you need about 39 in 100 to call.',
    points: ['Your ace and king leave only 3 ways each to hold A-A or K-K, where there are normally 6.', 'That helps, but against somebody who only has those two pairs it is still a clear fold.'],
    key: 'With A-K, ask what else they would do this with.' },
  { head: 'When the answer changes', pay: [245, 158],
    text: 'You made it 42 and they are all-in, so you pay 158 to win the 245 that is out there.',
    points: ['With 100 chips each you would pay 58 to win 145, and then 29 wins in 100 are enough.', 'So with short stacks, or against a loose player, Q-Q and A-K go all-in much more happily.'],
    key: 'Look at the stacks and the player before you decide.' },
];
