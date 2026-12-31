/* Two players dealt in: the BTN has the SB, both ranges are wide and one pair gains value. */
import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'headsup', part: 'Your table', since: '1.31.0', title: 'Only two players left',
  idea: 'With only two players, both of you play many weak hands, so you raise much more on the BTN, fold much less in the BB and trust one pair more.',
  points: [
    'The BTN puts in the SB of 1 chip, so they act first before the flop and last on the flop, the turn and the river.',
    'On the BTN you can raise about 7 or 8 hands in every 10, and fold the worst ones, such as 8-3 or 9-2 of two suits.',
    'In the BB, stay in against a raise to 6 with around half of your hands, because the call is only 4.',
    'One pair is worth much more than at a full table, so bet your top pair even when your other card is low.',
    'All of this is for a table with two players. At a table of six, a player who raised from an early seat still has strong cards, even when only you are left against them.',
  ],
  example: { hole: ['Kd', '7c'], board: ['Ks', '9d', '4h'], hand: { pos: 'BTN', seats: 2, acts: [['BTN raises to 6', 'BB calls'], ['BB checks']] }, text: 'You raised K-7, which you would fold in an early seat at a full table, and now you have top pair. Bet 6 into the 12 in the pot, because a 9, a 4 or a worse king can all call you.' },
  spots: [
    { kind: 'choice', ask: 'Two players are at the table and you are on the BTN. What do you do?', hole: ['Qd', '6d'], hand: { pos: 'BTN', seats: 2, acts: [[]] }, options: [
      { label: 'Raise to 6', right: true, why: 'A queen with a second card of the same suit is better than most hands that the BB can have, and you will act last after the flop.' },
      { label: 'Fold', why: 'This would be a normal fold in an early seat with six players. With two you give up your SB and the best seat while you hold a fair hand.' },
      { label: 'All-in for 200', why: 'You would risk your whole stack to win 3 chips, and the BB mostly calls with hands that are far ahead of yours.' },
    ] },
    { kind: 'choice', ask: 'The BTN raises, and you are in the BB. What do you do?', hole: ['Kc', '9h'], hand: { pos: 'BB', seats: 2, acts: [['BTN raises to 6']] }, options: [
      { label: 'Fold', why: 'The BTN raises most hands here, so K-9 is often ahead. If you fold hands this good, they can raise every time and collect your blind.' },
      { label: 'All-in for 200', why: 'The weak hands fold and the ones that call are mostly better than yours, such as A-K or a big pair.' },
      { label: 'Call 4', right: true, why: 'You pay 4 into a pot that becomes 12, so you need to win 1 time in 3, and a king with a 9 does better than that against a wide set of hands.' },
    ] },
    { kind: 'choice', ask: 'The BB called your raise and now checks. What do you do?', hole: ['Js', '6c'], board: ['Jh', '7d', '2c'], hand: { pos: 'BTN', seats: 2, acts: [['BTN raises to 6', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Check, since the 6 is low', why: 'A low side card matters less here, because the BB can have so many hands without a jack. A check also lets them see the next card for free.' },
      { label: 'Bet 6', right: true, why: 'You are very likely ahead, and a 7, a 2 or a hand such as 10-9 that needs an 8 can call you.' },
      { label: 'All-in for 194', why: 'The hands that you beat will mostly fold to such a big bet, while a better jack is happy to call.' },
    ] },
    { kind: 'choice', ask: 'Now it is a table of six. UTG raises and everybody else folds to you. What do you do?', hole: ['Kh', '9s'], hand: { pos: 'BB', acts: [['UTG raises to 6', 'HJ folds', 'CO folds', 'BTN folds', 'SB folds']] }, options: [
      { label: 'Call 4', why: 'The price is about the same as with two players, but this time the hands that you face are much stronger, and you still have to act first on every street.' },
      { label: 'Raise to 20', why: 'Somebody who raises from the first seat does not fold much, and the hands that stay in are mostly well ahead of K-9.' },
      { label: 'Fold', right: true, why: 'Only two of you are left, but UTG raised with five players still to act, so they mostly have big cards and pairs. If you hit your king, they can easily have a king with a better side card.' },
    ] },
  ],
  tryIt: 'The next time only two of you are at the table, count how often you fold on the BTN, and try to keep it near 2 or 3 hands in 10.',
};

export const MORE: More[] = [
  { head: 'The BTN raises most hands', sum: [['Your SB', 1], ['The BB', 2]],
    text: 'A raise to 6 costs you 5 more and can win the 3 chips that are already there.',
    points: ['Even with nothing it pays when the BB folds more than 5 times in 8.', 'When they call, you still act last, and their two cards pair nothing on about 2 flops in 3.'],
    key: 'On the BTN against one player, raise most hands and fold only the worst.' },
  { head: 'A cheap call in the BB', sum: [['The raise', 6], ['Your blind', 2], ['Your call', 4]],
    text: 'You add 4 to a pot that becomes 12, which is a good price, but you act first on every street after that.',
    points: ['Keep aces, kings and pairs, and also cards that are close together or of one suit.', 'Low cards that are far apart can go, and with A-A or A-K you raise again.'],
    key: 'Defend more hands in the BB, since the price is good.' },
  { head: 'A small pair goes a long way', hole: ['As', '5d'], board: ['9h', '5c', '2s'], hand: { pos: 'BB', seats: 2, acts: [['BTN raises to 6', 'BB calls'], ['BB checks', 'BTN bets 6']] },
    text: 'You called with A-5 and hit the middle card, and now the BTN bets 6.',
    points: ['At a full table this pair would worry you, but here the BTN raised with many hands and often missed.', 'A third 5 or an ace can also make your hand much better on the next card.'],
    key: 'Against one player with many hands, call one bet with a pair.' },
];
