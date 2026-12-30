/* Your table: a pot with no raise before the flop. */
import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'limped', part: 'Your table', since: '1.30.0', title: 'Pots with no raise',
  idea: 'When nobody raised before the flop, a player can have almost any two cards, so odd two pairs and straights turn up more often. Bet your strong hands, and be ready to give up one pair when somebody raises.',
  points: [
    'A pot with no raise is called a limped pot, because the players only paid the 2 chips of the big blind (BB) or checked.',
    'Most players raise their big pairs, so you will seldom be up against A-A or K-K here.',
    'The danger comes from hands such as 9-4 or 7-5, which the BB can hold because they saw the flop for free.',
    'With two pair or better, bet most of the pot so that it grows while you are ahead.',
    'With one pair, make one small bet or call one, and fold to a raise from a player who does not raise much.',
  ],
  example: {
    hole: ['9h', '4d'], board: ['9s', '4c', 'Kh'],
    hand: { pos: 'BB', acts: [['UTG folds', 'HJ calls', 'CO calls', 'BTN folds', 'SB calls', 'BB checks'], ['SB checks']] },
    text: 'You saw this flop for free and made two pair with a hand that nobody will expect you to have. Bet 6 into the 8 chips, because a player with a king will often call you.',
  },
  spots: [
    { kind: 'hand', ask: 'Nobody raised, and the two players before you check. What do you do?', pos: 'CO', hole: ['8s', '7s'], board: ['8d', '7c', '2h'], acts: [['UTG folds', 'HJ calls', 'CO calls', 'BTN calls', 'SB folds', 'BB checks'], ['BB checks', 'HJ checks']], options: [
      { do: 'checks', g: 'blue', why: 'A check feels clever, but it gives a free card to anyone who holds a 9, a 6 or a high card, and the pot stays tiny.' },
      { do: 'bets 6', g: 'green', why: 'Players with an 8, a 7 or a straight draw will call, and you are ahead of them now.' },
      { do: 'bets 30', g: 'blue', why: 'A bet of more than three times the pot sends away the single pairs, which are the hands that would have paid you.' },
    ] },
    { kind: 'choice', ask: 'You bet your top pair and the BB raises. What do you do?', hole: ['Ac', 'Th'], board: ['Td', '7s', '4h'], steps: ['The BB is a quiet player who has not raised all night.'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ calls', 'CO calls', 'BTN folds', 'SB calls', 'BB checks'], ['SB checks', 'BB checks', 'HJ checks', 'CO bets 5', 'SB folds', 'BB raises to 20', 'HJ folds']] }, options: [
      { label: 'Call 15 and see the turn', why: 'You pay 15 now and you will probably face a bigger bet on the next card, while your pair is most likely behind.' },
      { label: 'Raise to 60', why: 'A worse hand will seldom call that much, so you only get action from the hands that already beat you.' },
      { label: 'Fold', right: true, why: 'This player saw the flop for free and can have 10-7, 10-4 or 7-4, and a quiet player who raises usually has one of those or three of a kind.' },
    ] },
    { kind: 'hand', ask: 'UTG bets the flop and the others fold to you. What do you do?', pos: 'BB', hole: ['Jc', '6d'], board: ['Kh', '8s', '6c'], acts: [['UTG calls', 'HJ folds', 'CO calls', 'BTN folds', 'SB calls', 'BB checks'], ['SB checks', 'BB checks', 'UTG bets 6', 'CO folds', 'SB folds']], options: [
      { do: 'folds', g: 'green', why: 'A pair of 6s is the lowest pair on this board, and somebody who bets into several players most often has a king or better.' },
      { do: 'calls', g: 'red', why: 'You pay 6 to win 14, and only a 6 or a jack improves you, so most of the time you pay again on the next card or give up.' },
      { do: 'raises to 20', g: 'blue', why: 'A king will usually call you, and the hands that fold are mostly the ones you were already beating.' },
    ] },
    { kind: 'choice', ask: 'When would you stop folding your top pair to a raise?', options: [
      { label: 'When the pot is bigger because you bet more', why: 'A bigger pot does not make one pair any better, and it only means that the mistake costs more.' },
      { label: 'When the player raises with draws a lot and the board has some', right: true, why: 'Now many of the raises are hands that still need a card, and your pair is ahead of those.' },
      { label: 'When you have folded a few times in a row', why: 'The cards do not know what you did before, so your earlier folds are no reason to call.' },
    ] },
  ],
  tryIt: 'In the next pot with no raise, look at the flop and name two odd hands that could make two pair on it.',
};

export const MORE: More[] = [
  { head: 'Why the odd hands are there', board: ['9c', '6d', '3s'],
    text: 'On this flop there are 27 ways to hold two pair, as 9-6, 9-3 or 6-3, and 9 ways to hold three of a kind.',
    points: ['After a raise, most players have already thrown away 9-3 and 6-3.', 'With no raise the BB still has every one of them, because the flop was free.'],
    key: 'No raise means that nobody has told you anything yet.' },
  { head: 'Start building on the flop', sum: [['Bet the flop, turn and river', 120], ['Check the flop, then bet twice', 50]],
    text: 'There are 8 chips in the pot, and one player calls each of your bets.',
    points: ['Bets of 6, 15 and 35 take the pot to 20, then 50, then 120.', 'If you check the flop and then bet 6 and 15, you finish with only 50.'],
    key: 'With a strong hand in a small pot, start betting right away.' },
  { head: 'When a straight is not enough', hole: ['5d', '4c'], board: ['6h', '7s', '8c'],
    text: 'You have a straight from 4 to 8, but 9-5 makes a higher one and 10-9 an even higher one.',
    points: ['Players can easily hold both, because nobody raised before the flop.', 'Bet when nobody else has, but call rather than raise when somebody bets.'],
    key: 'With the low end of a straight, fold if the betting gets very big.' },
];
