/* Each kind of pot: everybody folds to the SB, so only the two blinds play. The SB raises a wide set of hands or folds,
   the BB stays in with many hands because they act last, and a middle pair is worth more than at a full table. */
import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'blindwar', part: 'Each kind of pot', since: '1.31.0', title: 'Blind against blind',
  idea: 'When everybody folds to the SB, only the two blinds are left, so both of them can play many more hands than usual. The BB can stay in with even more, because they act last after the flop.',
  points: [
    'In the SB, raise to 6 with any pair, any ace, two high cards, or two cards of one suit that are close or have a king, and fold the rest.',
    'You still act first after the flop in the SB, so do not raise the weakest hands. With only two players at the table you could, because there the SB is also the BTN and acts last.',
    'A limp, which means that you only call the 2, cannot win the blinds at once, and the BB can check for a free flop or raise.',
    'The BB acts last, so call a raise to 6 with most pairs, aces, suited cards and close cards, and re-raise with 10-10 or better and A-K.',
    'A middle pair such as 8-8 is a good hand here, so do not give it up just because one higher card comes on the flop.',
  ],
  example: { hole: ['8h', '8c'], board: ['7s', '4d', '2c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN folds', 'SB raises to 6', 'BB calls'], ['SB bets 6']] }, text: 'Call 6, because your 8s are higher than each card on the board and the SB can bet here with many hands that missed. You act after them on the turn too, so you see what they do before you decide.' },
  spots: [
    { kind: 'hand', ask: 'Everybody folds to you. What do you do?', pos: 'SB', hole: ['Ah', '5d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN folds']], options: [
      { do: 'calls', g: 'blue', why: 'A limp is cheap, but it cannot win the pot now, and the BB gets a free flop and still acts after you.' },
      { do: 'raises to 6', g: 'green', why: 'Only one player is left and an ace is often the best hand against them, so you can win the blinds at once or take the lead into the flop.' },
      { do: 'is all-in for 200', g: 'blue', why: 'You would risk 199 more chips to win 3, and the hands that call you are mostly better than A-5.' },
    ] },
    { kind: 'choice', ask: 'The SB raises. What do you do?', hole: ['7s', '5s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN folds', 'SB raises to 6']] }, options: [
      { label: 'Fold', why: 'The cards look small, but the SB raises with many hands here, and if you fold this much they can collect your blind again and again.' },
      { label: 'Call 4', right: true, why: 'You pay 4 for a pot of 12, your cards can make a flush or a straight, and you act last on each street that follows.' },
      { label: 'All-in for 200', why: 'The weak hands fold, so a player who calls you mostly has a big pair or a big ace, and you risk your whole stack with 7 high.' },
    ] },
    { kind: 'hand', ask: 'This time the SB raises to 30 instead of 6. What do you do?', pos: 'BB', hole: ['9s', '7s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN folds', 'SB raises to 30']], options: [
      { do: 'folds', g: 'green', why: 'You would now pay 28 for a pot of 60, and somebody who makes it this big mostly has a hand that is well ahead of 9-7.' },
      { do: 'calls', g: 'red', why: 'Against a raise to 6 this is a fine hand, but 28 is seven times the old price and your cards miss most flops.' },
      { do: 'raises to 90', g: 'red', why: 'A player who raised this much seldom folds, so you would play a huge pot with 9 high.' },
    ] },
    { kind: 'hand', ask: 'You called the raise, and now the SB bets 6. What do you do?', pos: 'BB', hole: ['9d', '9h'], board: ['Qh', '6c', '3d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN folds', 'SB raises to 6', 'BB calls'], ['SB bets 6']], options: [
      { do: 'folds', g: 'blue', why: 'The queen is a worry, but the SB raised with many hands and most of them have no queen, so you would give up too often.' },
      { do: 'raises to 20', g: 'blue', why: 'Hands with a queen stay in and the hands that missed fold, so you mostly put in more chips when you are behind.' },
      { do: 'calls', g: 'green', why: 'The bet is small, your pair beats the hands that missed, and you get to see what they do on the turn before you put in more.' },
    ] },
  ],
  tryIt: 'The next time everybody folds to you in the SB, choose between a raise to 6 and a fold before you think about calling.',
};

export const MORE: More[] = [
  { head: 'Why the SB raises or folds', seats: ['SB', 'BB'],
    text: 'Only the BB is left to beat, but they act after you on the flop, the turn and the river.',
    points: ['One player is much easier to beat than five, so far more hands are worth a raise than in an early seat.', 'The very weak hands still lose chips, because you have to guess first on every street, so fold those.'],
    key: 'In the SB, raise many hands, fold the weak ones and seldom limp.' },
  { head: 'Playing the flop from the SB', hole: ['Kh', 'Tc'], board: ['Kd', '8s', '3h'], hand: { pos: 'SB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN folds', 'SB raises to 6', 'BB calls'], []] },
    text: 'You raised, the BB called and you hit a king, so you bet 6 into the 12 before they do anything.',
    points: ['A worse king or an 8 can call you, and a hand that missed mostly folds, so both results are fine.', 'If they raise, you must act first again on the turn, so let one pair go against a player who seldom raises.'],
    key: 'The SB has to speak first, so keep the pot small with one pair.' },
  { head: 'A middle pair is worth more', bars: [{ label: 'Against many kinds of hand', v: 0.59 }, { label: 'Against strong hands only', v: 0.4 }],
    text: 'This is how often 8-8 wins when all the cards are dealt, against two kinds of player.',
    points: ['A wide raiser has all sorts of high cards and small pairs, so your 8s are ahead of them more often than not.', 'If the SB almost never raises, believe them when they do, and go on with care.'],
    key: 'The wider they raise, the more your middle pair is worth.' },
];
