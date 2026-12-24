/* Exercises: name your hand, and mental training at the table. The endless exercises are in drills.ts. */
import type { Lesson } from '../lessons';

export const EXERCISES: Lesson[] = [
  {
    id: 'made', title: 'Name your hand', idea: 'After the flop, say what you have: strong, medium, a draw, or nothing.',
    points: [
      'Strong: two pair or better. Build a big pot.',
      'Good: a pair with the highest board card (top pair), or a pocket pair higher than the board (overpair). Bet it.',
      'Medium: any other pair. Keep the pot small.',
      'Draw: one card short of a straight or a flush. Look at the price.',
      'Nothing: check, fold, or bluff with a reason.',
    ],
    example: { hole: ['8s', '8d'], board: ['Kc', '8h', '3d'], text: 'Three 8s with a pair in your hand is a set. It is very strong and hard to see, so it wins big pots.' },
    spots: [
      { kind: 'choice', ask: 'What do you have?', hole: ['Ah', 'Kd'], board: ['Kc', '8s', '3d'], options: [
        { label: 'Two pair', why: 'You have one pair, the kings. The ace is your kicker.' },
        { label: 'Top pair, best kicker', right: true, why: 'Your K pairs the highest board card, and no kicker beats an ace. Bet this hand.' },
        { label: 'An overpair', why: 'An overpair is a pocket pair higher than the board, for example A-A here.' },
      ] },
      { kind: 'choice', ask: 'What do you have?', hole: ['Qs', 'Qh'], board: ['Jc', '7d', '2s'], options: [
        { label: 'An overpair', right: true, why: 'Your pair is higher than all three board cards. It beats every pair of jacks.' },
        { label: 'Top pair', why: 'Top pair uses a board card. A player with a jack has it, and you beat that player.' },
        { label: 'A set', why: 'A set needs a third queen.' },
      ] },
      { kind: 'choice', ask: 'What do you have?', hole: ['8h', '7h'], board: ['Kh', '9d', '2h'], options: [
        { label: 'A flush', why: 'A flush needs five hearts. You have four.' },
        { label: 'Nothing', why: 'You have no pair, but two more cards come. One heart makes a flush.' },
        { label: 'A flush draw', right: true, why: 'Four hearts, one short of a flush. You have no pair yet, and a good chance to improve.' },
      ] },
    ],
    tryIt: 'On each flop, say to yourself: strong, good, medium, draw or nothing.',
  },
  {
    id: 'mental', title: 'Exercises for the table', idea: 'You fold most hands. Use that time to train.',
    points: [
      'Guess: after each first raise, name three hands that the player can have.',
      'Count: say the pot to yourself on each street.',
      'Predict: before each player acts, say check, bet or fold.',
      'Look back: at the showdown, play the hand again in your head with the cards that you now see.',
      'Reset: before each hand, breathe out once and name your seat.',
    ],
    spots: [
      { kind: 'choice', ask: 'You folded before the flop. What helps your game most now?', options: [
        { label: 'Follow the hand, and guess the cards', right: true, why: 'You learn from each hand, and it costs nothing.' },
        { label: 'Look at my phone', why: 'You rest, but you miss most of what the table shows you.' },
        { label: 'Think about the hand I folded', why: 'It is gone. The hand in play teaches more.' },
      ] },
      { kind: 'choice', ask: 'Your guess at the showdown was wrong. What do you do?', options: [
        { label: 'Forget it', why: 'A wrong guess is the best lesson of the night.' },
        { label: 'Find the action that I read wrong', right: true, why: 'Go back street by street. Most often it is one action.' },
      ] },
    ],
    tryIt: 'Do one exercise for a full round of the table. Then take the next one.',
  },
];
