import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'straightdraws', part: 'Your hand and the board', since: '1.31.0', title: 'Straight draws, good and bad',
  idea: 'Count the cards that complete your straight before you pay for it. Then ask how many of those cards give you a straight that is likely to be the best one.',
  points: [
    'A draw is open-ended when a card at either end completes it, as with 9-8-7-6, and its 8 outs give you the straight about 17% of the time on the next card.',
    'A gutshot has one gap in the middle and only 4 outs, which is about 9%, so it is rarely worth calling a big bet.',
    'Some hands have two gaps at once and also get 8 outs, and because this is harder to see, they often get paid.',
    'The low end of a straight, or a board with two cards of one suit, makes a draw worth less, because you can complete it and still lose.',
    'When nobody has bet, a strong draw with 8 outs can bet, since they may fold now and you can still hit if they call.',
  ],
  example: { hole: ['Qs', 'Ts'], board: ['Ah', 'Jd', '8c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks']] }, text: 'You have two gaps here, so a king or a 9 gives you the best straight there can be. The CO checks, and you can bet 8, because they may fold now and you still have 8 outs if they call.' },
  spots: [
    { kind: 'choice', ask: 'How many outs do you have for a straight?', hole: ['Ah', 'Kd'], board: ['Qs', 'Jc', '4h'], options: [
      { label: '8 outs, as it is open-ended', why: 'It looks that way with four cards in a row, but nothing goes above an ace, so only one end is open.' },
      { label: '4 outs: the four 10s', right: true, why: 'Only a 10 completes 10-J-Q-K-A. You hit that about 9% of the time on the next card, and when it comes, no other straight can beat yours.' },
      { label: '10 outs: 10s, aces and kings', why: 'An ace or a king gives you a big pair, which may well win, but it does not give you a straight.' },
    ] },
    { kind: 'hand', ask: 'The CO bets 3. What do you do?', pos: 'BTN', hole: ['Tc', '9d'], board: ['Js', '8h', '3c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 3']], options: [
      { do: 'folds', g: 'blue', why: 'Any queen or any 7 gives you the best straight, so a fold is too careful when the bet is this small.' },
      { do: 'calls', g: 'green', why: 'You pay 3 into a pot that becomes 21, so you need about 14%, and your 8 outs give about 17% on the next card.' },
      { do: 'raises to 14', g: 'green', why: 'This works too, because they may fold, and you have 8 good outs when they call. It does cost more if they raise again.' },
    ] },
    { kind: 'hand', ask: 'It is the turn and the CO bets 10. What do you do?', pos: 'BB', hole: ['Js', '9d'], board: ['Kc', 'Th', '4s', '2d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO bets 10']], options: [
      { do: 'folds', g: 'green', why: 'Only the four queens give you a straight, which is about 9%, while you would need about 30% to call.' },
      { do: 'calls', g: 'red', why: 'You pay 10 into a pot that becomes 33 with one card to come, and you will miss more than 9 times in 10.' },
      { do: 'raises to 30', g: 'blue', why: 'A raise may win the pot now and then, but it costs you a lot, and you have only 4 outs each time they call.' },
    ] },
    { kind: 'choice', ask: 'On the turn the HJ is all-in for 18 and the CO calls. What do you do?', steps: ['The HJ, the CO and you each started this hand with 24 chips.'], hole: ['7s', '6s'], board: ['9h', '8h', '3c', '2d'], hand: { pos: 'BTN', stacks: { HJ: 24, CO: 24, BTN: 24 }, acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB folds'], ['HJ checks', 'CO checks', 'BTN checks'], ['HJ is all-in for 18', 'CO calls']] }, options: [
      { label: 'Call, as you have 8 outs', why: 'A 10 gives you only the low end, where J-7 or Q-J beats you, and two of your 8 cards are hearts that may give somebody a flush.' },
      { label: 'Call, as the pot is big', why: 'The pot is big, but you pay 18 for a pot that becomes 75, so you still need to win about 24% of the time.' },
      { label: 'Fold', right: true, why: 'You would need about 24%, and even all 8 outs give only 17%. Everybody is all-in if you call, so there is nothing extra to win later.' },
    ] },
  ],
  tryIt: 'The next time you have a straight draw, name each card that completes it and ask what else that card could give somebody.',
};

export const MORE: More[] = [
  { head: 'One end or two', bars: [{ label: 'Open at both ends', v: 0.17 }, { label: 'One gap', v: 0.09 }],
    text: 'The bars show how often the next card after the flop completes your straight.',
    points: ['With 9-8 on 7-6-2 any 10 or any 5 works, and there are four of each in the deck.', 'With 9-8 on 6-5-K only a 7 works, so you hit half as often and should pay much less.'],
    key: 'A draw that is open at both ends hits twice as often as one with a gap.' },
  { head: 'Two gaps at once', hole: ['7d', '5d'], board: ['9c', '6h', '3s'],
    text: 'You hold 7-5 and the flop is 9-6-3, which looks like very little at first.',
    points: ['A 4 gives you 3 to 7 and an 8 gives you 5 to 9, so 8 cards complete your straight.', 'Other players do not see it easily, so a big pair will often keep paying when you hit.'],
    key: 'Look for a second gap before you throw your cards away.' },
  { head: 'When yours may not be the best', hole: ['8c', '7d'], board: ['Ts', '9s', '2h'],
    text: 'You hold 8-7 and the flop is 10-9-2 with two spades, so a 6 or a jack gives you a straight.',
    points: ['With a jack your straight is the low end, because K-Q and Q-8 both make a higher one.', 'A spade can give somebody a flush, so two of your 8 cards are doubtful even when they complete you.'],
    key: 'Take off the cards that can help them more than they help you.' },
];
