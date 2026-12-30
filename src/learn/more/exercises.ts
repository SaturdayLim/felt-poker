/* The longer explanation of each Exercises lesson. */
import type { More } from '../more';

export const EXERCISES_MORE: Record<string, More[]> = {
  made: [
    { head: 'Your hand can move down', hole: ['Js', 'Td'], board: ['Jc', '7d', '2s', 'Ks'],
      text: 'On the flop you had top pair. The king makes it the second highest pair.',
      points: ['A good hand is now a medium hand, so you want a small pot.', 'The name from the flop may no longer be true.'],
      key: 'Name your hand again on each street.' },
    { head: 'When two names fit', hole: ['Qh', 'Jh'], board: ['Qc', '8h', '4h'],
      text: 'You have top pair and a flush draw at the same time.',
      points: ['Even if somebody has a better queen, 9 hearts and the 3 other jacks can save you.', 'Play it one step higher than its name, so treat it as strong and bet it.'],
      key: 'Two names together make a stronger hand.' },
    { head: 'What each name asks you to do', steps: ['Strong: bet on each street.', 'Good: bet two streets and look at the third.', 'Medium: check, or call one small bet.', 'A draw: compare the price with your outs.', 'Nothing: fold when somebody bets.'],
      text: 'Each name gives you a first plan.',
      points: ['It is not a law, but it answers most hands quickly.', 'You have more time left for the few that are difficult.'],
      key: 'Name the hand, and you know the plan.' },
  ],
  mental: [
    { head: 'Count one pot together', sum: [['The blinds', 3], ['Two players pay 6', 12], ['Two players pay 8', 16]],
      text: 'Add a round only when it is over.',
      points: ['Before the flop there are 15, and the flop adds 8 from each of two players, which makes 31.', 'On the turn the CO bets 20 and the BTN folds, so the CO wins 31 and takes the 20 back.'],
      key: 'Count each bet once for each player who paid it.' },
    { head: 'Three hands for each raise', sets: [['UTG', ['Ah', 'Kd']], ['BTN', ['Ks', '9s']]],
      text: 'Name three hands for each raise, and let them get weaker as the seat gets later.',
      points: ['For UTG you might say A-K, J-J and A-Q.', 'For the BTN, K-9 of one suit, 5-5 and A-7 fit just as well.'],
      key: 'If your list does not change with the seat, look at the chart again.' },
    { head: 'Do one at a time',
      text: 'If you count, guess and remember all at once, you will do none of it well.',
      points: ['Take one exercise for a round.', 'After a few evenings it runs by itself, and then you have room for the second.'],
      key: 'Practise one thing at a time.' },
  ],
};
