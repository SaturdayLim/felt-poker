import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'solver', part: 'Balance', since: '1.32.0', title: 'What a solver can teach you',
  idea: 'A solver shows how two perfect players would play one exact spot. Take the reasons from it, and change the play when your table is different.',
  points: [
    'A solver is a program that works out a balanced way to play a spot, which means that neither player can gain by changing their own plan.',
    'It only knows what somebody types in, such as the stacks, the pot, the hands each player can have and the bet sizes that are allowed.',
    'Most answers that you will see are for two players, so a pot with four callers is a very different problem.',
    'Look at the bet sizes it uses, which hands share a size and why, because you can use those ideas at your table, while its exact figures seldom fit.',
    'Some solvers are free to try, although you can learn a lot by asking those same questions after a hand.',
  ],
  example: { hole: ['Ah', '5h'], board: ['Kc', '7d', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks']] },
    text: 'This is one player against one on a dry board, which is the kind of spot people study with a solver. A bet of 4 into 13 is a sensible play, because you can have big kings here and it only needs a fold about 24% of the time.' },
  spots: [
    { kind: 'choice', ask: 'A solver bets a hand 6 times in 10 and checks it the other 4. What do you take from that?', options: [
      { label: 'Betting is the only good play', why: 'It bets a bit more often than it checks, but that does not make the check a mistake in its answer.' },
      { label: 'Both plays are worth about the same', right: true, why: 'When a solver mixes two plays with one hand, they earn about the same against a perfect player, so your table can decide which you pick.' },
      { label: 'Count your hands and bet 6 of 10', why: 'You will not meet this exact spot often enough to count it, and your friends are not the perfect player it had in mind.' },
    ] },
    { kind: 'hand', ask: 'You read that a small bet works well against one caller. Tonight four players call your raise, and the two before you check. What now?', pos: 'HJ', hole: ['Ad', 'Qc'], board: ['9h', '8h', '5c'], acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']], options: [
      { do: 'bets 10', g: 'red', why: 'All four have to fold before this wins, and on a board like this one of them will often have a pair or a draw.' },
      { do: 'bets 30', g: 'red', why: 'A bigger bet folds more hands, but you risk 30 chips with no pair while four players can still have one.' },
      { do: 'checks', g: 'green', why: 'You missed and the board suits the callers, so you keep your chips and maybe see a free card.' },
    ] },
    { kind: 'choice', ask: 'On the river you bet big with three of a kind. Which other hand belongs in that same bet?', board: ['Ah', '9h', '5c', '3d', 'Jc'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 4', 'BB calls'], ['BB checks', 'BTN bets 12', 'BB calls'], ['BB checks']] }, steps: ['The BB is a player who can fold a good pair.'], options: [
      { label: 'K-J, a pair of jacks', why: 'Worse hands mostly fold to a big bet and better ones call it, so this pair does better with a check or a small bet.' },
      { label: 'Only other very strong hands', why: 'Then a big bet from you always means strength, and a player who notices can fold everything else.' },
      { label: '8-7, which missed', right: true, why: 'It can hardly win a showdown, so it gains when they fold, and it keeps them guessing when you have the strong hand.' },
    ] },
    { kind: 'choice', ask: 'The answer you studied was for 200 chips each. Tonight you both have 600. What do you take along?', options: [
      { label: 'The reasons, with more care', right: true, why: 'Ideas about which hands are strong still help, but with three times the chips, one pair should be much slower to play for all of them.' },
      { label: 'The same plan, move for move', why: 'The cards may match, but the answer was worked out for 200 chips, and deeper stacks change what is worth a big bet.' },
      { label: 'Nothing at all from it', why: 'You would throw away good ideas about sizes and hands, when only the exact plan stops fitting.' },
    ] },
  ],
  tryIt: 'After one hand at the next game, ask why you chose your bet size and which other hands you would bet the same way.',
};

export const MORE: More[] = [
  { head: 'The facts you type in', steps: ['Somebody types in the stacks, the pot and the hands each player can have.', 'They pick which bet sizes are allowed.', 'The program adjusts both players until neither can gain by changing.'],
    text: 'The answer is only as good as the facts that the program was given.',
    points: ['It assumes that both players play perfectly, so nobody in it calls out of habit or shows nerves.', 'Other stacks, hands or sizes give another answer, even with the very same cards.'],
    key: 'Check that the stacks and the number of players match your own table.' },
  { head: 'Two hands, one bet size', board: ['Kd', '9c', '4s', '7h', '2d'], sets: [['Three 4s', ['4c', '4h']], ['Missed Q-J', ['Qs', 'Jh']]],
    text: 'A solver often gives the same river bet size to hands as different as these two.',
    points: ['Ask what each one wants, which is a call for the three 4s and a fold for the Q-J that missed.', 'A-9 wants neither very much, so it often checks and hopes to win when the cards are shown.'],
    key: 'First learn which hands share a bet, and leave the exact figures for later.' },
  { head: 'Four callers, not one', hole: ['As', 'Ts'], board: ['Qd', '7h', '4c'], hand: { pos: 'HJ', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] },
    text: 'Four players called and you missed. Say each one folds to a bet 6 times in 10.',
    points: ['Against one of them a bet of half the pot easily pays, because it only has to win 1 time in 3.', 'All four fold only about 13 times in 100 if each decides alone, so check this one.'],
    key: 'With four callers, check many of the hands that you would bet against one.' },
];
