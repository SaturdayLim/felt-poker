import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'regulars', part: 'Know your players', since: '1.31.0', title: 'The same friends every month',
  idea: 'Friends who play together often learn your habits, and they can change their own. Write down what you see, and keep checking that it is still true.',
  points: [
    'After the game, write a line or two about each player, with what they did, how big the bet was and which cards they showed.',
    'Keep adding to your notes over several nights, because one or two hands can easily mislead you.',
    'Change one thing in your own play at a time, so that you can see how your friends answer it.',
    'Some friends never change and others catch on fast, so watch for the night when somebody who used to fold starts to call.',
    'Keep advice and teasing away from the table, because a game is only good while people want to come back to it.',
  ],
  example: { hole: ['Ah', 'Kc'], board: ['Ks', '9d', '4c', '7h', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 16', 'BB calls'], ['BB checks']] }, text: 'Your notes say that the BB used to fold to big river bets, but over the last few game nights they have called most of them. Bet 40 into the pot of 57, because a weaker king or a 9 may well call you now.' },
  spots: [
    { kind: 'choice', ask: 'Your straight did not come and the BB checks. What do you do?', hole: ['Js', 'Tc'], board: ['Qh', '9d', '4s', '3c', '2h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO bets 16', 'BB calls'], ['BB checks']] }, steps: ['Your notes from the spring say that the BB often folded to a big river bet.', 'Since they saw you bluff, they have called that bet 5 times out of 6, over three game nights.'], options: [
      { label: 'Bet 40, as that used to work', why: 'It worked on the player in your old notes, but what they do now says that you will usually be called, and you have no pair.' },
      { label: 'Check', right: true, why: 'A bet only wins here when they fold, and they have mostly stopped folding, so you keep your chips even though you will often lose this pot.' },
      { label: 'Go all-in for 172, to scare them off', why: 'You would risk the rest of your stack on a guess that they fold to a bigger bet, and nothing you have seen says so.' },
    ] },
    { kind: 'choice', ask: 'Same friend and same board, but now you have a pair of queens. What do you do?', hole: ['Ad', 'Qs'], board: ['Qh', '9d', '4s', '3c', '2h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO bets 16', 'BB calls'], ['BB checks']] }, steps: ['The BB has called your big river bet 5 times out of 6, over three game nights.'], options: [
      { label: 'Check, because they have caught on to you', why: 'They have caught on to your bluffs, which is good news when you hold a real hand, and a check wins nothing extra from a weaker queen.' },
      { label: 'Go all-in for 172', why: 'You know that they call 40, but this is about three times the pot, so weaker hands may well fold and the better ones stay.' },
      { label: 'Bet 40', right: true, why: 'A friend who calls more often will pay you with a weaker queen or a 9, so the change in them now earns you chips.' },
    ] },
    { kind: 'choice', ask: 'Your friends seem to fold whenever you raise. What is a good way to change?', options: [
      { label: 'Add one new thing and watch how they answer', right: true, why: 'You might raise a few more hands from the BTN for some nights, and if their folding changes you know what they are reacting to.' },
      { label: 'Change your raises, your bluffs and your calls tonight', why: 'When several things change at once you cannot tell which one made the difference, and it is easy to lose track of your own plan.' },
      { label: 'Change after each pot that you lose', why: 'One lost pot says very little, so your changes would follow the cards more than anything that your friends do.' },
    ] },
    { kind: 'choice', ask: 'A friend makes a bad call and wins a big pot from you. What do you say?', options: [
      { label: 'Explain why the call was wrong', why: 'They may feel small in front of the others, and if they listen they will also stop making a call that pays you over time.' },
      { label: 'Say "nice hand" and deal the next one', right: true, why: 'It costs you nothing, your friend enjoys the win, and a person who has a good night is likely to come back.' },
      { label: 'Say that they only got lucky', why: 'It may well be true, but it sounds sore, and people stop enjoying a game where each win is argued about.' },
    ] },
  ],
  tryIt: 'After your next game, write one line about one friend, and read it again before the game after that.',
};

export const MORE: More[] = [
  { head: 'Your friends stop folding', bars: [{ label: 'They folded before', v: 0.6, tone: 'good' }, { label: 'Your bluff needs', v: 0.4 }, { label: 'They fold now', v: 0.3, tone: 'bad' }],
    text: 'You bluff 20 into a pot of 30, so they must fold 4 times in 10 for you to break even.',
    points: ['With 6 folds in 10, ten such bluffs win 180 chips and lose 80, which leaves you 100 ahead.', 'With 3 folds in 10, they win 90 chips and lose 140, which leaves you 50 behind.'],
    key: 'A bluff that won for months can start to lose when your friends catch on.' },
  { head: 'Mixed signs from a friend', hole: ['8c', '7c'], board: ['Th', '9s', '3d', 'Kh', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 16', 'BB calls'], ['BB checks']] },
    text: 'The BB called your river bet last month and folded to it last week. Your straight did not come.',
    points: ['You have no pair, so a bet wins only if they fold, and you do not know if they will.', 'A check risks nothing more, and if they show their cards you have something new to write down.'],
    key: 'When you do not know how they will answer, let the bluff go.' },
  { head: 'Two hands prove little', bars: [{ label: 'One river bet is a bluff', v: 1 / 3 }, { label: 'Two real hands in a row', v: 4 / 9 }],
    text: 'Your notes say that a friend bluffs 1 river bet in 3, but tonight you saw two real hands.',
    points: ['A player with that habit still shows two real hands in a row 4 times in 9, which is often.', 'So your note can still be right, and you need many more hands before you say they changed.'],
    key: 'Change a note only when you have seen the same thing on several nights.' },
];
