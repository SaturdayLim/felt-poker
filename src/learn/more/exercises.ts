/* The longer explanation of each Exercises lesson. */
import type { More } from '../more';

export const EXERCISES_MORE: Record<string, More[]> = {
  made: [
    { head: 'Your hand can move down', hole: ['Js', 'Td'], board: ['Jc', '7d', '2s', 'Ks'], text: 'On the flop you had top pair, which is a good hand. The king makes it the second highest pair, so now it is a medium hand and you want a small pot. Name your hand again on each street, because the name from the flop may no longer be true.' },
    { head: 'When two names fit', hole: ['Qh', 'Jh'], board: ['Qc', '8h', '4h'], text: 'You have top pair and a flush draw at the same time. Even if somebody has a better queen, 9 hearts and the 3 other jacks can still save you. Play a hand like this one step higher than its name, so treat it as strong and bet it.' },
    { head: 'What each name asks you to do', steps: ['Strong: bet on each street.', 'Good: bet two streets and look at the third.', 'Medium: check, or call one small bet.', 'A draw: compare the price with your outs.', 'Nothing: fold when somebody bets.'], text: 'This is a first plan and not a law. It gives you a quick answer in most hands, so you have more time for the few that are difficult.' },
  ],
  mental: [
    { head: 'Count one pot together', steps: ['The blinds put in 3.', 'The CO raises to 6 and the BTN calls, and both blinds fold, so there are 15.', 'On the flop the CO bets 8 and the BTN calls, so there are 31.', 'On the turn the CO bets 20 and the BTN folds.'], text: 'Add a round only when it is over, because then you add each bet once for each player who paid it. Here the CO wins 31 chips and takes the last 20 back.' },
    { head: 'Three hands for each raise', text: 'When UTG raises, you might name A-K, J-J and A-Q. When the BTN raises after everybody has folded, K-9 of one suit, 5-5 and A-7 fit just as well. The list should get weaker as the seat gets later, and if yours does not, look at the starting chart again.' },
    { head: 'Do one at a time', text: 'If you try to count, guess and remember all at once, you will do none of it well. Take one exercise for a round. After a few evenings the first one runs by itself, and then you have room for the second.' },
  ],
};
