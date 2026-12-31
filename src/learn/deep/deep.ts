import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'deep', part: 'Stack sizes', since: '1.32.0', title: 'Playing very deep stacks',
  idea: 'With 300 chips or more in front of both players, a hand that can become the best possible one is worth more and one pair is worth less. Keep the pot under control with one pair, and take a big raise very seriously.',
  points: [
    'After a few rebuys a friendly game often has stacks of 300 to 600 chips, which is 150 to 300 BB.',
    'Only the smaller of the two stacks can be won or lost, so look at the other player as well as at your own chips.',
    'Small pairs, and an ace with another card of its suit, gain value, because a set or the highest flush can now win a very big pot.',
    'Top pair and big pairs can still bet, but in a friendly game one pair is usually behind when somebody raises big on the turn or the river.',
    'Acting last is worth more, because the later bets are the big ones and you see what the other player does before each of yours.',
  ],
  example: { hole: ['Ah', '5h'], board: ['Jh', '8h', '2c', '3h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10', 'BTN calls'], ['CO bets 25']], stacks: { CO: 500, BTN: 500 } }, text: 'You both started with 500, and the third heart gives you the best possible hand. Raise to 80 now, because a smaller flush or a set can pay you a lot more on the river.' },
  spots: [
    { kind: 'choice', ask: 'You both started with 500. They raise your turn bet. What do you do?', hole: ['As', 'Ah'], board: ['Jd', '7s', '3c', '6d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO bets 24', 'BB raises to 90']], stacks: { CO: 500, BB: 500 } }, steps: ['This player is quiet and almost never raises without two pair or better.'], options: [
      { label: 'Call 66 and see the river', why: 'You will probably face another big bet on the river, so this call can cost far more than 66 chips when you only have one pair.' },
      { label: 'Fold', right: true, why: 'This player raises with two pair or better, and a pair of aces is behind all of those, so you lose only a small part of your stack.' },
      { label: 'All-in for 485', why: 'A pair would fold and every hand that beats you would call, so you risk a very deep stack in the worst way.' },
    ] },
    { kind: 'choice', ask: 'You both started with 500 and they bet the river. What do you do?', hole: ['Kh', 'Kd'], board: ['Kc', '7d', '2s', '9h', '4c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO bets 24', 'BB calls'], ['BB bets 50']], stacks: { CO: 500, BB: 500 } }, options: [
      { label: 'Call 50', why: 'You win the pot, but no hand can beat your three kings on this board, so two pair or a smaller set would often have paid you much more.' },
      { label: 'Fold', why: 'This is the best possible hand here, so there is nothing at all to be afraid of.' },
      { label: 'Raise to 180', right: true, why: 'You cannot lose, and with stacks this deep they have plenty of chips to call you with when they hold two pair or a set.' },
    ] },
    { kind: 'choice', ask: 'The CO raises and you both have 600. Which hand gains most from stacks this deep?', hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], stacks: { CO: 600, BTN: 600 } }, options: [
      { label: 'A-4 of one suit', right: true, why: 'It can make the highest flush, which wins a big pot from a smaller flush, and you act last after the flop.' },
      { label: 'K-J of two suits', why: 'It mostly makes one pair, and in a very big pot a better king or a better jack is often waiting.' },
      { label: 'A-8 of two suits', why: 'A pair of aces looks good, but the raiser often has an ace with a higher second card, and the deeper you are the more that can cost.' },
    ] },
    { kind: 'hand', ask: 'You have 500, but the BB started with 60 and goes all-in. What do you do?', pos: 'CO', hole: ['Ac', 'Ad'], board: ['Jd', '7s', '3c'], stacks: { CO: 500, BB: 60 }, acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 9', 'BB is all-in for 54']], options: [
      { do: 'folds', g: 'blue', why: 'Your own stack is deep, but theirs is not, and a player this short often goes all-in with just a jack.' },
      { do: 'calls', g: 'green', why: 'You can lose only their 60 chips in this hand, and a pair of aces is ahead often enough to pay 45 into this pot.' },
    ] },
  ],
  tryIt: 'At your next game, when the rebuys start, look for the smaller of the two stacks before you make a big bet with one pair.',
};

export const MORE: More[] = [
  { head: 'Three bets the size of the pot', sum: [['Flop bet', 15], ['Turn bet', 45], ['River bet', 135]],
    text: 'A raise to 6 and your call make a pot of 15, and here each bet is the size of the pot.',
    points: ['A called bet makes the pot 3 times as big, so the bets grow from 15 to 45 and then to 135.', 'With the raise that is 201 chips, so a stack of 200 goes in, but from 500 you would still have 299.'],
    key: 'When stacks are deep, getting it all in takes a raise or bets above the pot.' },
  { head: 'Acting last with 500 chips', hole: ['Ks', 'Qd'], board: ['Qc', '8s', '4h', '2d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN bets 10', 'CO calls'], ['CO checks']], stacks: { CO: 500, BTN: 500 } },
    text: 'You both started with 500, the pot is 35 and they check the turn to you.',
    points: ['If you bet 35 and they call, the pot is 105, and a river bet of that size would be hard to call.', 'You act last, so you can check and keep the pot at a size that one pair can handle.'],
    key: 'If you act last, check one pair when you want the pot to stay small.' },
  { head: 'Deep against one, short against another', sum: [['Their stack', 80], ['Out of their reach', 520]],
    text: 'You have 600 chips, but the other player has only 80, so 80 is the most that you can lose to them.',
    points: ['You are not deep against this player, so a big pair or top pair can often play for all of their chips.', 'A player who often bets huge with weak hands changes things too, and you can call them more.'],
    key: 'Count the smaller stack, because that is all you can win or lose.' },
];
