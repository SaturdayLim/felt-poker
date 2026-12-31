import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'raiserlast', part: 'Each kind of pot', since: '1.31.0', title: 'You raised and act last',
  idea: 'When the BB calls your raise and you act last, decide on the flop how many bets your hand can win. Bet when worse hands can call or better hands can fold, and otherwise take the free card.',
  points: [
    'On a flop with one high card and nothing close, such as K-7-2, a bet of about a third of the pot works with most of your hands, even the ones that missed.',
    'When you have a strong top pair or better and draws are possible, bet about two thirds of the pot, so that the draws pay to stay in.',
    'On a low flop with close cards, such as 8-7-6, check the hands that missed, because the BB often has a pair or a draw there.',
    'Because you act last, you can check after the BB on the flop or the turn and see the next card for free.',
    'On the river, bet a good hand when worse hands can still call, and check when the hands that would call are mostly better than yours.',
  ],
  example: {
    hole: ['8h', '7h'], board: ['Kh', '9h', '2c', '3s', '4h'],
    hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 4', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']] },
    text: 'You bet 4 on the flop with a heart draw, and when the turn missed you checked, so you saw the river for free. It brought your flush, so now bet about 14 into the 21 and let a pair of kings pay you.',
  },
  spots: [
    { kind: 'hand', ask: 'You flopped three 10s and two spades are out. The BB checks. What do you do?', pos: 'CO', hole: ['Th', 'Tc'], board: ['Ts', '9s', '6d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
      { do: 'checks', g: 'blue', why: 'It is tempting to hide a hand this big, but a spade, a 7 or an 8 can give the BB a better one for free, and the pot stays small.' },
      { do: 'bets 3', g: 'blue', why: 'A bet this small lets every draw see the next card cheaply, and a pair would have paid you more.' },
      { do: 'bets 9', g: 'green', why: 'Pairs and draws can all call about two thirds of the pot, so your strong hand gets paid and the draws do not get a cheap card.' },
    ] },
    { kind: 'choice', ask: 'The flop has two queens and you missed. The BB checks. What is best?', hole: ['Jd', 'Ts'], board: ['Qh', 'Qc', '4s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Check', why: 'A check is not a disaster, but you have only the pair on the board and a jack, and a small bet often wins at once.' },
      { label: 'Bet 4 into the 13', right: true, why: 'Only two queens are left that you cannot see, so the BB seldom has one, and a small bet often takes the pot.' },
      { label: 'Bet 13 into the 13', why: 'This has to work half of the time, while the bet of 4 only has to work about 1 time in 4 and folds out nearly the same hands.' },
    ] },
    { kind: 'choice', ask: 'You have a flush draw on the turn and the BB checks. What is best?', hole: ['Ad', '7d'], board: ['Kd', '9d', '4s', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 4', 'BB calls'], ['BB checks']] }, steps: ['This BB likes to check and then raise on the turn.'], options: [
      { label: 'Bet 14 into the 21', why: 'Betting a draw is often good, but if this player raises you will probably have to fold and never see the river.' },
      { label: 'Check', right: true, why: 'You see the river for free and nobody can raise you off your draw, which fills with a diamond about 1 time in 5.' },
      { label: 'All-in for 190', why: 'You would risk a whole stack to win 21 chips, and the hands that call you are ahead of your ace high.' },
    ] },
    { kind: 'hand', ask: 'You bet the flop, checked the turn, and the BB checks the river. What do you do with your 8s?', pos: 'BTN', hole: ['9c', '8c'], board: ['Kd', '8h', '4s', '2c', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 4', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
      { do: 'checks', g: 'green', why: 'A king or a jack beats you and would call, so take the showdown, where your 8s still beat a pair of 4s or 2s and each hand that missed.' },
      { do: 'bets 12', g: 'blue', why: 'Worse hands mostly fold to this, while a king or a jack calls, so you win little when ahead and pay when behind.' },
      { do: 'folds', g: 'blue', why: 'Nobody has bet, so you can see the cards for nothing, and a pair of 8s wins often enough to be worth a look.' },
    ] },
  ],
  tryIt: 'After your next raise from the BTN or the CO that only the BB calls, say on the flop how many bets your hand can win.',
};

export const MORE: More[] = [
  { head: 'Three bets make a big pot', sum: [['Before the flop', 13], ['Flop, 8 each', 16], ['Turn, 20 each', 40], ['River, 40 each', 80]],
    text: 'Each bet that is called makes the next one bigger, so count the bets before you start.',
    points: ['Three big bets take the pot from 13 to 149 chips, which mostly suits two pair or better.', 'One small bet and then two checks leave it at 21, which suits one weak pair.'],
    key: 'Two pair can bet three times, while one weak pair can bet once.' },
  { head: 'A second pair likes a free card', hole: ['As', '8s'], board: ['Qd', '8c', '3h', '2s'],
    hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 4', 'BB calls'], ['BB checks']] },
    text: 'You have a pair of 8s under a queen, the BB called your flop bet, and now they check again.',
    points: ['Check too, because after another bet a queen stays and many of the hands that you beat fold.', 'You see the river for free, and there you can still call one fair bet with your pair.'],
    key: 'Check when a bet would mostly be called by better hands.' },
  { head: 'Callers who change the plan', steps: ['The BB calls almost any bet: stop bluffing, and bet your good hands bigger.', 'The BB raises your small bet: let your misses go.', 'Two players called you: bet less often, with a real hand or a big draw.'],
    text: 'This plan is made for one caller who folds when the flop misses them.',
    points: ['Your small bet earns its money from folds, so it needs a player who can fold.', 'With more players still in, somebody has usually found a pair or a draw.'],
    key: 'Against a caller who does not fold, leave out the bluffs.' },
];
