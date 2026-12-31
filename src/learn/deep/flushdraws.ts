import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'flushdraws', part: 'Your hand and the board', since: '1.31.0', title: 'Good and bad flush draws',
  idea: 'A flush draw with the ace of the suit makes the best flush, so you can play it with confidence. A low one can hit and still lose, so keep the pot smaller and let it go when the action gets heavy.',
  points: [
    'With the ace of the suit in your hand, nobody can make a higher flush than yours when the card comes.',
    'When the ace of that suit is on the board, the king in your hand does the same job.',
    'A low flush draw can still bet against one player, because they may fold now and your flush is often good later.',
    'With a low draw, several players and a raise in front of you, fold, because somebody may well have a higher draw.',
    'A backdoor flush draw needs your suit on both the turn and the river, so it only comes in about 4 times in 100.',
  ],
  example: { hole: ['As', '6s'], board: ['Qs', '9s', '4d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet 9 into the pot of 13, because they may fold right now. If they call and a spade comes, you have the best flush, so you can keep betting while worse flushes pay you.' },
  spots: [
    { kind: 'hand', ask: 'The BB bets 5. What do you do?', pos: 'CO', hole: ['Ad', '8d'], board: ['Jd', '6d', '2s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB bets 5']], options: [
      { do: 'folds', g: 'blue', why: 'The price is small and your flush would be the best one, so folding gives away a hand that can win a big pot.' },
      { do: 'calls', g: 'green', why: 'You need 22 in 100. The 9 diamonds give you 19, the 3 other aces may well win too, and a flush can earn more chips later.' },
      { do: 'raises to 18', g: 'green', why: 'This is good as well, because they may fold now, and when they call you are drawing to the best flush.' },
    ] },
    { kind: 'hand', ask: 'The BB bets 16 and the HJ raises to 50. What do you do?', pos: 'BTN', hole: ['5h', '4h'], board: ['Kh', 'Th', '8c'], acts: [['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN calls', 'SB folds', 'BB calls'], ['BB bets 16', 'HJ raises to 50']], options: [
      { do: 'calls', g: 'red', why: 'You pay 50 for a heart that comes about 19 times in 100 on the next card, and when it does, a higher heart flush may be waiting.' },
      { do: 'folds', g: 'green', why: 'You need 37 in 100 to call. A heart comes only about 35 times even if you see both cards, and some of those still lose to a higher flush.' },
      { do: 'raises to 150', g: 'red', why: 'A player who raised this flop seldom folds now, so you put a lot of chips in with nothing but a low draw.' },
    ] },
    { kind: 'choice', ask: 'Your low flush arrived and the BB checks. What is best?', hole: ['7c', '6c'], board: ['Kc', '9c', '2d', '3c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Check', why: 'A higher flush is unlikely against one player who only checked and called, and a free fourth club could spoil yours.' },
      { label: 'Bet all 188', why: 'A pair of kings will fold to a bet this big, and the hands that call it are mostly higher flushes.' },
      { label: 'Bet 14', right: true, why: 'A pair of kings can pay about half of the pot, and if they raise you still have room to think, because the pot is not huge.' },
    ] },
    { kind: 'choice', ask: 'You have two hearts and the flop has one. How often will you make a flush?', hole: ['Qh', '9h'], board: ['7h', 'Ks', '2c'], options: [
      { label: 'About 4 times in 100', right: true, why: 'The turn and the river must both be hearts, so this is a small bonus and never enough to call a bet with on its own.' },
      { label: 'About 19 times in 100', why: 'That is the chance on one card when you already have four hearts, and here you only have three.' },
      { label: 'About 35 times in 100', why: 'That is a full flush draw on the flop with two cards to come, which needs two hearts on the board.' },
    ] },
  ],
  tryIt: 'The next time you have a flush draw, ask where the ace of that suit is before you decide how big the pot can get.',
};

export const MORE: More[] = [
  { head: 'Same draw, very different hand', sets: [['Ace draw', ['Ac', 'Jc']], ['Low draw', ['6c', '5c']], ['Flop', ['Kc', '8c', '2d']]],
    text: 'Each of these hands is waiting for a club, but only one of them can make the best flush.',
    points: ['If both are in, a third club gives both a flush, and the ace takes the chips.', 'On this flop 6-5 wins only about 1 time in 5 against the ace draw.'],
    key: 'Two flush draws in one suit are very bad news for the lower one.' },
  { head: 'When your low flush arrives', hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 8', 'BTN calls'], ['CO bets 18']] }, hole: ['7h', '6h'], board: ['Ah', 'Jh', '4c', '2h'],
    text: 'They bet 18 on the turn after the third heart came, so just call.',
    points: ['A raise sends away many weaker hands, and higher flushes are happy to put more chips in.', 'A call keeps their weaker hands betting, and you lose less when yours is second best.'],
    key: 'With a low flush, aim for a medium pot.' },
  { head: 'The draw that needs two cards', bars: [{ label: 'Flush draw on the flop', v: 0.35 }, { label: 'Backdoor draw on the flop', v: 0.04 }],
    text: 'With only three of one suit after the flop you have a backdoor draw, which needs turn and river.',
    points: ['Alone it is too small to pay for, but it can tip a close choice when you have something else.', 'If the turn brings your suit, you then have 9 cards that finish the flush on the river.'],
    key: 'A backdoor draw is a bonus, and never the whole reason.' },
];
