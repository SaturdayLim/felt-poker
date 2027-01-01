import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'icm', part: 'Tournaments', since: '1.35.0', title: 'Chips are not money',
  idea: 'In a tournament with several prizes, the chips that you can win are worth less money than the chips that you can lose. So calling an all-in takes a better hand than the chips alone ask for.',
  points: [
    'If four players have 20 chips each and the prizes are 50, 30 and 20, each stack is worth 25, and doubling yours makes it worth about 38.',
    'So a coin flip, which you win half the time, loses money in that spot when all your chips are in it.',
    'Players call this count ICM, short for Independent Chip Model, which turns each stack into a share of the prizes from how likely it is to finish in each place.',
    'In the BB in that spot, against a BTN who goes all-in with many hands, call with 10-10 or better and with A-K, treat 9-9 and A-Q as close, and fold weaker hands.',
    'Going all-in first is different from calling, because the other players can fold, and then you win the blinds without a showdown.',
  ],
  example: { hole: ['As', '9h'], hand: { pos: 'BB', seats: 4, stacks: { UTG: 20, BTN: 20, SB: 20, BB: 20 }, acts: [['UTG folds', 'BTN is all-in for 20', 'SB folds']] }, text: 'Four players are left and three get a prize, so fold, although a call for chips alone would be good here. If you call and lose you win nothing, while the other three share all the prizes.' },
  spots: [
    { kind: 'choice', ask: 'Four players have 20 chips each, and the prizes are 50, 30 and 20. You win an all-in and now have 40. What is your share of the prizes now worth?', options: [
      { label: 'About 25', why: 'That was your share before the hand, and it does go up, because a big stack finishes first more often and finishes third less often.' },
      { label: 'About 38', right: true, why: 'Your chips doubled but your share went up by only about 13, because you can win one first prize at most and the others still get paid.' },
      { label: 'About 50', why: 'This would mean that twice the chips is twice the money, and 50 is the whole first prize, which you have not won yet.' },
    ] },
    { kind: 'choice', ask: 'Four players are left, the prizes are 50, 30 and 20, and the BTN goes all-in with many hands. What do you do?', hole: ['Kc', 'Qd'], hand: { pos: 'BB', seats: 4, stacks: { UTG: 20, BTN: 20, SB: 20, BB: 20 }, acts: [['UTG folds', 'BTN is all-in for 20', 'SB folds']] }, options: [
      { label: 'Call 18, the price is good', why: 'The price is good for chips, but for the prize money you need to win about 6 times in 10, and K-Q does not get there.' },
      { label: 'Call 18, it is only 18 chips', why: 'Those 18 chips are your whole tournament, and if you lose them you leave without a prize while three others get one.' },
      { label: 'Fold', right: true, why: 'You keep 18 chips and a good chance of a prize, and that is worth more than the gamble, even with a hand as nice as this.' },
    ] },
    { kind: 'choice', ask: 'The BTN goes all-in with many hands, but this time the winner gets all the prize money. What do you do?', hole: ['Ah', 'Td'], hand: { pos: 'BB', seats: 4, stacks: { UTG: 20, BTN: 20, SB: 20, BB: 20 }, acts: [['UTG folds', 'BTN is all-in for 20', 'SB folds']] }, options: [
      { label: 'Call 18', right: true, why: 'With one prize your chips count like money, you need to win only 44 times in 100, and A-10 wins about half the time or more here.' },
      { label: 'Fold and let others go out first', why: 'Going out second or third pays nothing in this game, so waiting for others to leave earns you no money.' },
      { label: 'Fold, a loss puts you out', why: 'A loss does put you out, but a win gives you at least as many chips as a loss takes, because only the chips count toward the one prize.' },
    ] },
    { kind: 'choice', ask: 'In which of these games should you fold the most close calls for all your chips?', options: [
      { label: 'One prize and four players left', why: 'With one prize the chips count like money, so you can call whenever the price in chips is right.' },
      { label: 'Three prizes and ten players left', why: 'A few close calls should go, but with this many players still in you are far from the money and the change is small.' },
      { label: 'Three prizes and four players left', right: true, why: 'One more player has to go before all who remain are paid, so losing your stack costs you the most here.' },
    ] },
  ],
  tryIt: 'At your next tournament, ask what the prizes are before you sit down, and near the prizes fold one close call that you would make in a cash game.',
};

export const MORE: More[] = [
  { head: 'Double the chips, less money', bars: [{ label: 'Your prize share with 20 chips', v: 0.25 }, { label: 'Your prize share with 40 chips', v: 0.38 }],
    text: 'Four players have 20 chips each and the prizes are 50, 30 and 20. You win an all-in.',
    points: ['Winning adds about 13 to your share, but losing takes all 25, because you leave with no prize.', 'Some of the money moves to the two players who folded, since one rival for a prize is gone.'],
    key: 'Four left and three prizes: risk all your 20 chips only when you are well ahead.' },
  { head: 'A pair of sevens facing an all-in', hole: ['7s', '7h'], hand: { pos: 'BB', seats: 4, stacks: { UTG: 20, BTN: 20, SB: 20, BB: 20 }, acts: [['UTG folds', 'BTN is all-in for 20', 'SB folds']] },
    text: 'Four players have 20 chips each, three get a prize, and the BTN is all-in.',
    points: ['Your pair wins about 56 times in 100 and chips alone need 44, so a call would gain chips.', 'For the prize money you need about 60, so fold, because you leave with nothing each time you lose.'],
    key: 'With four left and three prizes, call all-in only if you win 6 times in 10.' },
  { head: 'Many players or only a few', steps: ['One prize: call by the price in chips.', 'Ten players and three prizes: call almost as for chips.', 'Four players and three prizes: fold many close calls.'],
    text: 'Ten players are left in one game and four in another, and both pay three prizes.',
    points: ['Early on, with many players, you need to win only a little more often than the chips ask for.', 'With only a few players left near the prizes, a call for all your chips needs a much better hand.'],
    key: 'Count the players left and the prizes, then pick your calls.' },
];
