import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'weakpairs', part: 'Your hand and the board', since: '1.32.0', title: 'Second pair and small pairs',
  idea: 'A middle pair or a small pair is often the best hand while the pot is small, so try to reach the showdown without paying much. One fair bet is often worth a call, but when a second big bet comes, you can mostly let it go.',
  points: [
    'When nobody has bet, a check is often best, because most worse hands fold to a bet and better hands call it.',
    'Against one player, a flop bet of half of the pot or less is usually worth a call.',
    'When they bet big again on the turn, fold most of the time, since two bets often mean a better pair or more.',
    'A raise seldom helps, because the hands that you beat leave and the hands that beat you stay.',
    'A small pocket pair below the board gets better on only about 1 next card in 24, so do not pay to wait for it.',
  ],
  example: { hole: ['Ts', '9s'], board: ['Kd', '9h', '4s', '2c', '7d'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO checks'], []] }, text: 'You called one bet with your pair of 9s and they checked the turn, so check the river as well. Many hands that you beat will now show down with you, and if they bet big you can still fold.' },
  spots: [
    { kind: 'choice', ask: 'The BB checks to you. What is best?', hole: ['8s', '8c'], board: ['Kh', '6d', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Bet 40', why: 'A bet of about three times the pot makes almost every worse hand fold, and a king will often call, so you risk a lot to win a little.' },
      { label: 'Fold', why: 'It costs nothing to stay in, so a fold gives away a hand that is often the best one.' },
      { label: 'Check', right: true, why: 'Your 8s are often ahead, and a check keeps the pot small while you move toward the showdown.' },
    ] },
    { kind: 'hand', ask: 'The CO bets 6 into 13. What do you do?', pos: 'BB', hole: ['9d', '8d'], board: ['Qs', '8h', '3c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6']], options: [
      { do: 'folds', g: 'blue', why: 'Many players bet this flop with no pair after they raised, so a fold to one small bet gives up too often.' },
      { do: 'calls', g: 'green', why: 'You pay 6 for a pot of 25, and your pair of 8s beats the hands that missed, so one call is a good price.' },
      { do: 'raises to 24', g: 'blue', why: 'The hands with no pair fold to this and a queen stays, so the extra chips mostly go in when you are behind.' },
    ] },
    { kind: 'choice', ask: 'They bet again, 18 into 25. What now?', hole: ['Th', '9h'], board: ['Kc', 'Td', '4h', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 18']] }, options: [
      { label: 'Call 18', why: 'The second bet is much bigger, and a player who makes it often has a king, while a third bet may still come on the river.' },
      { label: 'Fold', right: true, why: 'You called once to see what they would do, and a big second bet says that your pair of 10s is often behind.' },
      { label: 'Raise to 54', why: 'A king will seldom fold to this, so you put many more chips in with the weaker hand.' },
    ] },
    { kind: 'choice', ask: 'They bet the turn again. What do you do?', hole: ['Jc', 'Tc'], board: ['Ah', 'Jd', '6s', '3c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 12']] }, steps: ['Tonight this player has often bet the flop and the turn and then shown no pair at all.'], options: [
      { label: 'Fold', why: 'Against most players this is fine, but this one often bets twice with nothing, so you would give away the pot when you are ahead.' },
      { label: 'Call 12', right: true, why: 'You have seen them bet with nothing many times, so your pair of jacks is ahead often enough for the price.' },
      { label: 'Raise to 40', why: 'Their empty hands fold to a raise and an ace stays, so you lose the bluffs that you wanted to catch.' },
    ] },
  ],
  tryIt: 'When you call a flop bet with a middle pair, decide at once what you will do if they bet the turn.',
};

export const MORE: More[] = [
  { head: 'A raise keeps the wrong hands', sets: [['Folds to your raise', ['Qh', 'Jd']], ['Stays in', ['Ks', 'Td']]],
    text: 'You hold A-7, the flop is K-7-2 and they bet. Look at who goes on after a raise.',
    points: ['Q-J has no pair and mostly folds, so a raise wins no more chips from the hand that you beat.', 'A king mostly stays, so your extra chips go in against a hand that is ahead of you.'],
    key: 'With a middle pair, call or fold, and leave the raise alone.' },
  { head: 'A cheap road to the showdown', hole: ['7h', '7d'], board: ['Kc', '9s', '4d', '2h', 'Jc'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5', 'BB calls'], ['BB checks', 'BTN checks'], []] },
    text: 'You called one small bet with 7-7, and then the turn was checked.',
    points: ['A check on the turn often means that they have little, so your 7s can well be the best hand.', 'Check the river too, because a bet from you would mostly be called by hands that beat you.'],
    key: 'If the pot has stayed small, check the river and show your cards.' },
  { head: 'Some players bet every street', steps: ['They often bet with nothing: call a second time.', 'A very big bet, or two other players still in: fold sooner.', 'Nobody has bet and draws are possible: a small bet of your own can be good.'],
    text: 'One call and then a fold fits players who mostly bet twice with a good hand.',
    points: ['Some players bet every street, and against them a second call wins more than a fold does.', 'With two players still in, it is much more likely that one of them has you beaten.'],
    key: 'Call a second bet only from players who often bet with nothing.' },
];
