import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'bubble', part: 'Tournaments', since: '1.35.0', title: 'Close to the prizes',
  idea: 'When one more player has to go out before the prizes, going out costs much more than doubling your chips earns. So the big stack can go all-in a lot, while the middle stacks should seldom call them.',
  points: [
    'This time is called the bubble, and the examples here have four players left with prizes of 50, 30 and 20 for the first three.',
    'As the big stack, keep putting the others all-in when nobody has entered the pot, because they need a very strong hand to call you.',
    'With a middle stack, fold almost everything against a big all-in, even hands such as A-Q or J-J, unless that player does it with nearly any two cards.',
    'As the shortest stack, go all-in first with a fair hand, because waiting lets the blinds make your stack smaller and easier to call.',
    'Once that one player is out and all who are left have a prize, you can call with more hands again.',
  ],
  example: { hole: ['Jd', '8c'], hand: { pos: 'BTN', seats: 4, stacks: { UTG: 30, BTN: 80, SB: 10, BB: 30 }, acts: [['UTG folds']] }, text: 'You have the most chips, so raise to 30, which is all that the BB has. They would need a very strong hand to risk going out now, and so you mostly take the 3 chips even with J-8.' },
  spots: [
    { kind: 'choice', ask: 'Four are left and three get a prize. The big stack puts you all-in. What do you do?', hole: ['Ah', 'Qd'], hand: { pos: 'BB', seats: 4, stacks: { UTG: 30, BTN: 80, SB: 10, BB: 30 }, acts: [['UTG folds', 'BTN raises to 30', 'SB folds']] }, options: [
      { label: 'Call 28, as A-Q is a strong hand', why: 'It is strong, but it wins about 6 times in 10 against this player, and going out now asks for much more than that.' },
      { label: 'Call 28, since the price is good', why: 'In chips the price is fine, but chips you win are worth less here than the chips you can lose, because losing leaves you with no prize.' },
      { label: 'Fold', right: true, why: 'You would need to win about 73 times in 100, and A-Q does not get there, so you keep 28 chips and leave the SB with 10 chips to worry first.' },
    ] },
    { kind: 'choice', ask: 'Four are left, three get a prize, and you have the fewest chips. What is best?', hole: ['Ac', '8d'], hand: { pos: 'UTG', seats: 4, stacks: { UTG: 10, BTN: 80, SB: 30, BB: 30 }, acts: [[]] }, options: [
      { label: 'All-in for 10', right: true, why: 'An ace is good enough, and going first gives you the 3 chips whenever all of them fold, which they often do.' },
      { label: 'Fold and wait for someone to go out', why: 'The blinds are about to reach you and take 3 of your 10 chips, and later you may have to go all-in with a worse hand.' },
      { label: 'Call 2', why: 'A call leaves 8 chips behind and lets the others see cards cheaply, so you lose the chance that they fold.' },
    ] },
    { kind: 'choice', ask: 'Four are left, three get a prize, and you have the most chips. What do you do?', hole: ['Kh', '5h'], hand: { pos: 'BTN', seats: 4, stacks: { UTG: 30, BTN: 80, SB: 10, BB: 30 }, acts: [['UTG folds']] }, options: [
      { label: 'Fold', why: 'This gives up the best moment to collect chips, since the others are afraid of going out and mostly fold.' },
      { label: 'Raise to 30', right: true, why: 'The BB would be putting all their chips in, so they can only call with their best hands, and your king still has a chance when somebody does.' },
      { label: 'Call 2', why: 'A call lets the two blinds play cheaply, so your big stack puts no fear in anybody.' },
    ] },
    { kind: 'choice', ask: 'One player is out, so all three of you have a prize. The BTN puts you all-in. What now?', hole: ['As', 'Qc'], hand: { pos: 'BB', seats: 3, stacks: { BTN: 80, SB: 40, BB: 30 }, acts: [['BTN raises to 30', 'SB folds']] }, options: [
      { label: 'Call 28', right: true, why: 'You already have at least 20 in prize money, so you only need about 55 times in 100, and A-Q beats that against a player who does this often.' },
      { label: 'Fold, as with four players', why: 'The fear is much smaller now, because losing still pays you the third prize.' },
      { label: 'Fold and wait for the SB to go out', why: 'The SB has more chips than you, so waiting for them is a long wait while the blinds take your chips.' },
    ] },
  ],
  tryIt: 'The next time one more player has to go out before the prizes, look at who has fewer chips than you before you call an all-in.',
};

export const MORE: More[] = [
  { head: 'The middle stack and a big all-in', bars: [{ label: 'Chips ask you to win', v: 0.46 }, { label: 'Prize money asks you to win', v: 0.73, tone: 'bad' }],
    text: 'You have 30 chips in the BB and the big stack on the BTN puts you all-in.',
    points: ['A fold is worth about 25 of the 100 in prizes, winning the call about 34, and losing it nothing.', 'So you risk 25 to gain about 9, and that only pays when you win about 3 times in 4.'],
    key: 'Fold J-J and A-Q to a big all-in while one more has to go out.',
    note: 'Against a player who does it with any two cards, J-J is enough.' },
  { head: 'The big stack presses', hole: ['7h', '2d'], hand: { pos: 'BTN', seats: 4, stacks: { UTG: 30, BTN: 80, SB: 10, BB: 30 }, acts: [['UTG folds', 'BTN raises to 30', 'SB folds', 'BB folds']] },
    text: 'You have 80 chips, and even with 7-2 you raise to 30, all that the BB has.',
    points: ['Both blinds mostly have to fold, because losing to you would cost them their place in the prizes.', 'Small wins of 3 chips add up, and the others get shorter while they wait for a big hand.'],
    key: 'As big stack, keep putting the middle stacks all-in.',
    note: 'Stop doing it with weak cards against a player who calls a lot.' },
  { head: 'The shortest stack goes first', hole: ['Ks', 'Td'], hand: { pos: 'UTG', seats: 4, stacks: { UTG: 10, BTN: 80, SB: 30, BB: 30 }, acts: [['UTG is all-in for 10', 'BTN folds', 'SB folds', 'BB folds']] },
    text: 'You have 10 chips with K-10 and the blinds are about to reach you.',
    points: ['You have less to lose than the others, and waiting costs 3 chips each time the blinds come round.', 'So it pays to take the first turn with a fair hand instead of being forced in later with any two cards.'],
    key: 'With 10 chips, go all-in first with any pair, any ace or two high cards.',
    note: 'With a stack even shorter than yours about to go out, wait.' },
];
