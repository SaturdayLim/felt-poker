/* Exercises: name your hand, and mental training at the table. The endless exercises are in drills.ts. */
import type { Lesson } from '../lessons';

export const EXERCISES: Lesson[] = [
  {
    id: 'made', title: 'Name your hand', idea: 'After the flop, tell yourself how good your hand is, because that decides how you play it.',
    points: [
      'If you have two pair or better, your hand is strong and you want a big pot.',
      'If you have a pair with the highest board card (top pair), or a pocket pair above the whole board (overpair), your hand is good, so bet it.',
      'Any other pair is a medium hand, so keep the pot small.',
      'With a draw you are one card short of a straight or a flush, so look at the price.',
      'If you have nothing, check or fold, or bluff if you have a reason.',
    ],
    example: { hole: ['8s', '8d'], board: ['Kc', '8h', '3d'], text: 'You have a set, three 8s with a pair of them in your own hand. It is very strong and hard for the others to see, so it wins big pots.' },
    spots: [
      { kind: 'choice', ask: 'What do you have?', hole: ['Ah', 'Kd'], board: ['Kc', '8s', '3d'], options: [
        { label: 'Two pair', why: 'You have only one pair, the kings, and the ace is your kicker.' },
        { label: 'Top pair, best kicker', right: true, why: 'You pair the highest card on the board, and no kicker is better than an ace, so bet this hand.' },
        { label: 'An overpair', why: 'For an overpair you need a pocket pair higher than the board, which would be A-A here.' },
      ] },
      { kind: 'choice', ask: 'What do you have?', hole: ['Qs', 'Qh'], board: ['Jc', '7d', '2s'], options: [
        { label: 'An overpair', right: true, why: 'Your pair is higher than all three board cards, so you beat anybody with a pair of jacks.' },
        { label: 'Top pair', why: 'Somebody with a jack has top pair here, and you beat them.' },
        { label: 'A set', why: 'You would need a third queen for a set.' },
      ] },
      { kind: 'choice', ask: 'What do you have?', hole: ['8h', '7h'], board: ['Kh', '9d', '2h'], options: [
        { label: 'A flush', why: 'You have four hearts, and a flush needs five.' },
        { label: 'Nothing', why: 'You have no pair yet, but there are two more cards to come, and one heart gives you a flush.' },
        { label: 'A flush draw', right: true, why: 'You have four hearts and need one more. There is no pair yet, but you have a good chance to improve.' },
      ] },
    ],
    tryIt: 'On each flop, decide if your hand is strong, good, medium, a draw or nothing.',
  },
  {
    id: 'mental', title: 'Exercises for the table', idea: 'You will fold most of your hands, and you can use that time to train.',
    points: [
      'After each first raise, name three hands that the player could have.',
      'Keep count of the pot on each street.',
      'Before each player acts, try to predict if they will check, bet or fold.',
      'At the showdown, go through the hand again in your head, now that you can see the cards.',
      'Before the next hand, breathe out once and name your seat.',
    ],
    spots: [
      { kind: 'choice', ask: 'You folded before the flop. What helps your game most now?', options: [
        { label: 'Follow the hand, and guess the cards', right: true, why: 'You can learn from every hand that others play, and it costs you nothing.' },
        { label: 'Look at my phone', why: 'You get a rest, but you miss most of what the table is showing you.' },
        { label: 'Think about the hand I folded', why: 'That hand is over, and you will learn more from the one they are playing now.' },
      ] },
      { kind: 'choice', ask: 'Your guess at the showdown was wrong. What do you do?', options: [
        { label: 'Forget it', why: 'You can learn a lot from a wrong guess, so do not throw it away.' },
        { label: 'Find the action that I read wrong', right: true, why: 'Go back one street at a time. Most often you misread a single action.' },
      ] },
    ],
    tryIt: 'Do one of these for a full round of the table, then move on to the next one.',
  },
];
