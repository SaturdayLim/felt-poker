/* The end of a tournament, two players left: second prize is paid already, so a chip is worth the same won or lost, and a short stack goes all-in or folds. */
import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'winheadsup', part: 'Tournaments', since: '1.36.0', title: 'The last two play for first',
  idea: 'With two players left, second prize is already yours, so only the difference to first prize is still open and a chip you win is worth as much as a chip you lose. Play many more hands than before, and go all-in or fold when your stack is short.',
  points: [
    'Take a close all-in when the price is right, because going out still pays you second prize and there is no third player to wait for.',
    'The BTN puts in 1 chip and acts first before the flop, and because only one other hand can beat you, far more of your cards are worth playing.',
    'With 16 chips, which is 8 BB, a simple plan on the BTN is to go all-in with any pair, any ace, any king or a queen with a 9 or better, although cards as weak as 7-3 should fold if the BB calls a lot.',
    'In the BB, call that all-in with any pair, any ace and a king with a 10 or better, unless the other player only does it with big hands.',
    'With a deep stack you go back to normal raises, because there is no reason to risk 100 BB to win the blinds.',
  ],
  example: { hole: ['Kd', '6c'], hand: { pos: 'BTN', seats: 2, stacks: { BTN: 16, BB: 48 }, acts: [[]] }, text: 'Go all-in for 16, because the BB often folds and gives you 2 chips. When they call, you see all five cards, and your king can still win.' },
  spots: [
    { kind: 'hand', ask: 'Two players are left and you have 16 chips on the BTN. What is best?', hole: ['Ad', '4c'], seats: 2, pos: 'BTN', stacks: { BTN: 16, BB: 48 }, acts: [[]], options: [
      { do: 'raises to 6', g: 'blue', why: 'If they go all-in after this, you have put in more than a third of your stack and face a hard call with a small side card.' },
      { do: 'is all-in for 16', g: 'green', why: 'Any ace is a strong hand against one player, and they will often fold cards that have a fair chance against you.' },
      { do: 'folds', g: 'blue', why: 'You give up your blind with a hand that is well ahead of most of what the BB can hold.' },
    ] },
    { kind: 'choice', ask: 'The BTN, who goes all-in with many hands, puts in 16. What do you do?', hole: ['Kh', 'Td'], hand: { pos: 'BB', seats: 2, stacks: { BTN: 16, BB: 48 }, acts: [['BTN is all-in for 16']] }, options: [
      { label: 'Fold', why: 'K-10 is ahead of many of their hands, and folding hands this good lets them collect your blind again and again.' },
      { label: 'Raise to 48', why: 'They are already all-in, so the extra chips have nobody to play against and come back to you.' },
      { label: 'Call 14', right: true, why: 'You need to win 44 times in 100, and K-10 does better than that against a player with many hands.' },
    ] },
    { kind: 'choice', ask: 'This BTN waits for big hands and now puts in all 16. What do you do?', steps: ['You have seen them go all-in only with big pairs and big aces.'], hole: ['Ks', '8h'], hand: { pos: 'BB', seats: 2, stacks: { BTN: 16, BB: 48 }, acts: [['BTN is all-in for 16']] }, options: [
      { label: 'Fold', right: true, why: 'Against big pairs and big aces your K-8 wins only about 3 times in 10, and the call needs 44 in 100.' },
      { label: 'Call 14', why: 'This would be fine against a player who goes all-in with almost anything, but this one has shown you strong hands only.' },
      { label: 'Call, since second prize is safe', why: 'A safe second prize makes a close call fine, but this call is not close, and the chips you lose still make first much harder.' },
    ] },
    { kind: 'choice', ask: 'Three are left, with 16, 16 and 32 chips. Is a coin flip for your 16 against the 32 still fair?', options: [
      { label: 'Yes, the chances are even', why: 'That holds with two players. With three, going out means third prize, and somebody else moves up while you leave.' },
      { label: 'No, you lose money on it', right: true, why: 'With prizes of 50, 30 and 20 your 16 chips are worth about 31. A win lifts that to about 38, while a loss leaves you 20.' },
      { label: 'It only costs you if you are behind', why: 'Even at exactly even chances it costs you, because the win adds less prize money than the loss takes away.' },
    ] },
  ],
  tryIt: 'At your next game for two prizes, say the difference between them out loud when the last two players remain.',
};

export const MORE: More[] = [
  { head: 'Second prize is already yours', steps: ['Second place pays 30, and you have it.', 'First place pays 50, so 20 is still open.', '16 of 64 chips is a quarter, so you are worth 35.'],
    text: 'Two players are left with 64 chips, you have 16 of them, and the prizes are 50 and 30.',
    points: ['Each chip is worth the same slice of the 20, so winning or losing a chip moves your money equally.', 'An even all-in is therefore fair here, although it can cost you money with more players left.'],
    key: 'Judge each all-in by the chips alone once two players are left.' },
  { head: 'Short on the BTN', hole: ['Qd', '9c'], hand: { pos: 'BTN', seats: 2, stacks: { BTN: 16, BB: 48 }, acts: [[]] },
    text: 'You have 16 chips and go all-in with Q-9, and the BB calls with about 1 hand in 3.',
    points: ['They fold about 7 times in 10 and you pick up their blind, which adds up fast with a stack this small.', 'After a call you win only about 36 times in 100, but the folds more than make up for it.'],
    key: 'With 16 chips or fewer, all-in or fold is a good simple plan.',
    note: 'With a deep stack, raise to 6 in place of going all-in.' },
  { head: 'The price of a call', pay: [18, 14],
    text: 'The BTN goes all-in for 16 and you are in the BB with 2 chips already in.',
    points: ['You pay 14 for a pot of 32, so you need to win 44 times in 100.', 'Any pair or ace manages that against a player who does this with many hands.'],
    key: 'Call with pairs, aces and a king with a 10 or better.',
    note: 'Fold the weaker ones if they only go all-in with big hands.' },
];
