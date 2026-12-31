import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'probe', part: 'Turn and river', since: '1.31.0', title: 'They checked, so take it',
  idea: 'When you called in the BB and the player who raised checked the flop, a bet on the turn can often take the pot. A bet of half the pot has to work only a little more than 1 time in 3.',
  points: [
    'A bet on the turn into the player who raised but checked the flop is called a probe bet, and you make it before they act.',
    'Bet your top pair or better, because many players would have bet their strongest hands on the flop, so worse hands can call you.',
    'Bet your flush draws and your straight draws as well, since they may fold now and your card may still come if they call.',
    'With nothing, you can try a bluff on a low card because they have shown no strength yet, but seldom on an ace, since many players check the flop with one.',
    'When they raise your turn bet, their check on the flop was often a trap, so let your bluffs and weak pairs go.',
  ],
  example: { hole: ['Qd', 'Td'], board: ['8h', '5c', '2s', 'Tc'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], []] }, text: 'The turn gave you top pair, so bet 7 into the pot of 13, because a pair of 8s or an ace may well call you.' },
  spots: [
    { kind: 'choice', ask: 'You bet 9 into a pot of 13 with nothing. How often must they fold for this to pay, if you never win after a call?', chips: { pot: 13, bet: 9 }, options: [
      { label: 'About 24 times in 100', why: 'That would be enough for a bet of 4, but you are putting in 9, so you need them to give up much more often.' },
      { label: 'About 41 times in 100', right: true, why: 'You risk 9 and the pot after your bet is 22, and 9 out of 22 is about 41 in 100.' },
      { label: 'About 69 times in 100', why: 'That is the bet divided by the pot before your bet, so you left your own 9 chips out of the total.' },
    ] },
    { kind: 'choice', ask: 'The flop was checked and you want to bet the turn. Which card would you like most?', hole: ['Th', '9h'], board: ['Qs', '7d', '2c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks']] }, options: [
      { label: 'An 8', right: true, why: 'Now any jack or 6 gives you a straight, so you can win when they fold, and when they call you still make it about 17 times in 100.' },
      { label: 'An ace', why: 'Many players check the flop with an ace in their hand, so this card often gives them a pair and makes them call.' },
      { label: 'A 3', why: 'This card changes very little, so a bet can work, but you have almost nothing to fall back on when they call.' },
    ] },
    { kind: 'hand', ask: 'The CO has called almost every bet tonight and checked this flop. What do you do on the turn?', pos: 'BB', hole: ['Jc', 'Tc'], board: ['Kd', '6h', '2s', '4h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], []], read: { pos: 'CO', is: 'station' }, options: [
      { do: 'bets 7', g: 'red', why: 'A bluff only pays when they fold, and this player seldom does, so your jack high is likely to be called and beaten.' },
      { do: 'bets 20', g: 'red', why: 'A bigger bluff costs more chips and still runs into the same player, who likes to call and see what you have.' },
      { do: 'checks', g: 'green', why: 'You save your chips, and you can bet later against this player when you have a pair that worse hands will call.' },
    ] },
    { kind: 'hand', ask: 'You bet the turn and the CO raises to 24. What do you do?', pos: 'BB', hole: ['Jd', '9d'], board: ['Qs', '6d', '2c', '9h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB bets 7', 'CO raises to 24']], options: [
      { do: 'folds', g: 'green', why: 'A check followed by a raise often means a strong hand that was waiting for you, and your pair of 9s is behind even a single queen.' },
      { do: 'calls', g: 'red', why: 'You would pay 17 and need to win about 28 times in 100, and more chips are likely to go in on the river.' },
      { do: 'raises to 70', g: 'blue', why: 'The hands that you beat would mostly fold, and a player who trapped you with a strong hand will be happy to go on.' },
    ] },
  ],
  tryIt: 'The next time the player who raised checks the flop after you, look at the turn card and ask what it gives you before you bet.',
};

export const MORE: More[] = [
  { head: 'How often it has to work', pay: [13, 7, 'It'],
    text: 'The pot is 13, the flop was checked, and you make a probe bet of 7 on the turn with nothing.',
    points: ['You risk 7 to win 13, so the bet pays for itself when they fold more than 35 times in 100.', 'A bet of 4 only needs 24 times in 100, but it is also cheaper for them to call.'],
    key: 'A bluff of half the pot has to work about 1 time in 3.' },
  { head: 'A turn card that helps you', hole: ['9d', '8d'], board: ['Qc', '6h', '2s', '7c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], []] },
    text: 'The 7 means that any 10 or 5 now makes you a straight, so bet 7 into the pot of 13.',
    points: ['If they call, 8 of the 46 cards you have not seen still make your straight, about 17 in 100.', 'Small and middle cards like this one tend to suit a player who called from the BB more than the player who raised.'],
    key: 'A draw makes a good bet, because it has two ways to win.' },
  { head: 'When their check is a trap', steps: ['They raise your turn bet: fold your bluffs and weak pairs.', 'They often check strong hands: bet your bluffs less often.', 'They call almost everything: bet good pairs and skip the bluffs.'],
    text: 'A check on the flop often means a weak hand, but some players check a very strong one on purpose.',
    points: ['A set on a dry flop has little to fear, so a player may check it and wait for you to bet.', 'You cannot see this coming, but a raise from them on the turn tells you to slow down.'],
    key: 'Believe a raise on the turn, even after they checked the flop.' },
];
