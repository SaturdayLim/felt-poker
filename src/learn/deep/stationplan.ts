import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'stationplan', part: 'Know your players', since: '1.31.0', title: 'The player who calls it all',
  idea: 'A player who calls nearly everything will pay you for a good hand, but they will seldom fold to a bluff. So bet your good hands on street after street, give up your bluffs, and believe them when they raise.',
  points: [
    'People call this player a calling station, and before the flop you can raise your good hands to 10 instead of 6 against them, while you let the weak ones go.',
    'On the flop and the turn, bet your top pair or better, often about two thirds of the pot, for as long as worse hands can call you.',
    'When you have missed, check, and if you hold a draw be happy to see the next card for free, because your bet will seldom make them fold.',
    'On the river, bet top pair again when your other card is good, choose a smaller size when your hand is only a little better than theirs, and mostly check a weak pair.',
    'This player rarely raises, so when they make a big raise on the turn or the river, one pair is usually beaten.',
  ],
  example: { hole: ['Ac', 'Qd'], board: ['Qh', '7h', '3s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN raises to 10', 'SB folds', 'BB folds', 'HJ calls'], ['HJ checks']] }, text: 'This player called 2 and then called your raise too. Bet 16, about two thirds of the pot, because a weaker queen, a 7 or two hearts will often pay it.' },
  spots: [
    { kind: 'hand', ask: 'The HJ calls almost everything, and they have just called 2. What do you do?', pos: 'BTN', hole: ['Ah', 'Jh'], read: { pos: 'HJ', is: 'station' }, acts: [['UTG folds', 'HJ calls', 'CO folds']], options: [
      { do: 'calls', g: 'blue', why: 'A call keeps the pot tiny and lets the blinds in cheaply, although your hand is likely to be well ahead of what this player holds.' },
      { do: 'raises to 10', g: 'green', why: 'They will often call with weaker aces, weaker jacks and much worse, so you put more chips in while you are ahead and you act last afterwards.' },
      { do: 'folds', g: 'blue', why: 'An ace and a jack of one suit is a strong hand against somebody who plays nearly any two cards, so folding it gives up a good chance.' },
    ] },
    { kind: 'hand', ask: 'The BB called your flop bet, as they nearly always do, and checks the turn. What do you do?', pos: 'CO', hole: ['Kh', 'Jc'], board: ['Kd', '8s', '4c', '2h'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 14', 'BB calls'], ['BB checks']], options: [
      { do: 'checks', g: 'blue', why: 'It feels safe, but a weaker king or an 8 would have paid you here, and you do not get this street back.' },
      { do: 'bets 32', g: 'green', why: 'This is about two thirds of the pot, and the 2 is unlikely to have helped them, so the hands that called the flop can pay again.' },
      { do: 'bets 100', g: 'blue', why: 'This is about twice the pot, and even a player who likes to call may let a small pair go, which leaves mostly the better hands.' },
    ] },
    { kind: 'hand', ask: 'The same kind of player checks this flop to you. You have missed. What do you do?', pos: 'CO', hole: ['Jc', 'Tc'], board: ['Kh', '7d', '2s'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
      { do: 'checks', g: 'green', why: 'You have no pair and no real draw, and this player is unlikely to fold, so you save your chips and see a free card.' },
      { do: 'bets 10', g: 'red', why: 'Many players bet here out of habit after raising, but a player who calls with any pair or any ace makes this an expensive habit.' },
      { do: 'bets 40', g: 'red', why: 'A bigger bet does not help much when they have something they like, and it costs far more each time they call.' },
    ] },
    { kind: 'hand', ask: 'You raise their 2 to 10, and this time they raise to 40. What do you do?', pos: 'BTN', hole: ['As', 'Jd'], read: { pos: 'HJ', is: 'station' }, acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN raises to 10', 'SB folds', 'BB folds', 'HJ raises to 40']], options: [
      { do: 'calls', g: 'red', why: 'You would pay 30 more with a hand that is usually far behind here, because somebody who nearly always calls seldom raises again without a very big hand.' },
      { do: 'folds', g: 'green', why: 'Your raise was good a moment ago, but their answer has changed the picture, and giving up now costs you only the 10.' },
      { do: 'raises to 120', g: 'red', why: 'This player does not like folding, so a big pair or an ace with a king stays in and you are far behind with much more in the pot.' },
    ] },
  ],
  tryIt: 'At your next game, pick the player who calls the most, and do not bluff them at all for the first hour.',
};

export const MORE: More[] = [
  { head: 'Why a bluff stops working', bars: [{ label: 'Folds that you need', v: 1 / 3 }, { label: 'Folds that you get', v: 0.1, tone: 'bad' }],
    text: 'You bet 10 into a pot of 20 with nothing, and say this player folds 1 time in 10.',
    points: ['You risk 10 to win 20, so this bet only breaks even when they fold 1 time in 3.', 'In ten tries you win 20 once and lose 10 nine times, which leaves you 70 chips worse off.'],
    key: 'A bet with nothing needs folds, and this player gives you few.' },
  { head: 'Let the bets grow', hole: ['Ad', 'Kc'], board: ['Kh', '9s', '4c', '6h', '2d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ calls', 'CO folds', 'BTN raises to 10', 'SB folds', 'BB folds', 'HJ calls'], ['HJ checks', 'BTN bets 16', 'HJ calls'], ['HJ checks', 'BTN bets 40', 'HJ calls'], ['HJ checks']] },
    text: 'They called you on the flop and the turn, the pot is 135 and they check again.',
    points: ['A weaker king or a 9 can still call, so bet again, and 90 is a good size here.', 'You bet 16, then 40 and now 90, and each call made the pot ready for a bigger bet.'],
    key: 'Keep betting while a worse hand can pay, and stop if they raise.' },
  { head: 'A raise, or a careful player', steps: ['They only call: keep betting while worse hands can pay.', 'They make a big raise late in the hand: fold one pair.', 'A careful player is in too: bet your medium hands less often.'],
    text: 'The plan is for a player who calls a lot and raises very little, so watch for both.',
    points: ['If you have seen them raise with weak pairs, their raise tells you less and you can call more.', 'A careful player folds the weak hands and stays with the good ones, so a medium hand earns less.'],
    key: 'Their call tells you little, and their raise tells you a lot.' },
];
