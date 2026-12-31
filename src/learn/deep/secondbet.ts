import type { Lesson } from '../lessons';
import type { More } from '../more';

// you raised in the CO, the BB called, and the BB checks and calls 8 on the flop
const PRE = ['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'];
const FLOP = ['BB checks', 'CO bets 8', 'BB calls'];
const TURN = { pos: 'CO', acts: [PRE, FLOP, ['BB checks']] };

export const LESSON: Lesson = {
  id: 'secondbet', part: 'Turn and river', since: '1.31.0', title: 'Which turn cards to bet again',
  idea: 'When your flop bet is called, ask who the new card helps. Bet again when worse hands can still call or better hands may now fold, and otherwise check.',
  points: [
    'An ace or a king that is higher than the whole flop usually fits your raise better than their call.',
    'A low card that changes nothing is good for betting a strong hand again, but poor for a bluff.',
    'A card that can finish a flush or a straight often helps the player who called, and so does a card that pairs the middle card of the flop.',
    'When the new card is higher than your pair, such as an ace when you hold 10-10, you should check more often.',
    'A bluff is better when some river cards can still give you the best hand after they call.',
  ],
  example: { hole: ['Qd', 'Jd'], board: ['9d', '6s', '2c', 'Ad'], hand: TURN, text: 'The ace may make a pair of 9s or 6s fold, and you now have four diamonds. Bet 18 into 29, because even after a call a diamond on the river gives you a flush.' },
  spots: [
    { kind: 'hand', ask: 'A low card comes and the BB checks. What do you do with your kings?', pos: 'CO', hole: ['Kc', 'Ks'], board: ['Qh', '7d', '3c', '2s'], acts: [PRE, FLOP, ['BB checks']], options: [
      { do: 'checks', g: 'blue', why: 'The 2 changed nothing, so a queen or a 7 would still have paid you, and now they see the river for free.' },
      { do: 'bets 15', g: 'green', why: 'This is about half of the pot, and a queen, a 7 or a smaller pair can still call it.' },
      { do: 'bets 60', g: 'blue', why: 'This is about twice the pot, so most of the worse hands fold and you are left playing against the better ones.' },
    ] },
    { kind: 'choice', ask: 'A third heart comes and the BB checks. What do you do with your aces?', hole: ['Ac', 'Ad'], board: ['9h', '8h', '3c', '7h'], hand: TURN, options: [
      { label: 'Check', right: true, why: 'This card can finish a flush and a straight, and you have no heart, so fewer worse hands can pay you. Keep the pot small and see the river.' },
      { label: 'Bet 58, twice the pot', why: 'A single 9 or 8 would mostly fold to this, while a flush or a straight will call or raise.' },
      { label: 'All-in for 186', why: 'You risk your whole stack with one pair, and the hands that call so much have mostly passed you.' },
    ] },
    { kind: 'choice', ask: 'The turn brings a second 9. You have nothing. What do you do?', hole: ['7c', '6c'], board: ['Ks', '9d', '4h', '9c'], hand: TURN, steps: ['This player seldom folds a king or a 9.'], options: [
      { label: 'Bet 15', why: 'A 9 now has three of a kind and a king is not going anywhere, so the hands that called you are likely to call again.' },
      { label: 'Bet 58', why: 'The big bet loses far more chips when they have the king or the 9 that they will not fold.' },
      { label: 'Check', right: true, why: 'The card helps a 9 and takes nothing from a king, you have no draw, and stopping here costs you nothing more.' },
    ] },
    { kind: 'choice', ask: 'An ace comes, but this player never folds a pair. You have nothing. What now?', hole: ['6h', '5h'], board: ['Ts', '8c', '2d', 'Ac'], hand: TURN, steps: ['This player calls with any pair and almost never folds it, even when a higher card comes.'], options: [
      { label: 'Bet 15, because the ace fits your raise', why: 'Against a player who folds a 10 to an ace this can work, but this one calls, and you have no draw to fall back on.' },
      { label: 'Check', right: true, why: 'A scary card only helps a bluff when the other player can be scared, so save your chips for a hand that they can pay.' },
      { label: 'Bet 58', why: 'A bigger bet does not move a player who never folds a pair, and it only makes the mistake more expensive.' },
    ] },
  ],
  tryIt: 'When your flop bet gets a call, sort the turn card into good for you, no change or good for them.',
};

export const MORE: More[] = [
  { head: 'Ask who the card helps', sets: [['Helps you', ['Kc']], ['Changes little', ['3s']], ['Helps them', ['7s']]],
    text: 'The flop was J-7-2, you bet and one player called. Here are three turn cards.',
    points: ['The king fits your raise, and it is higher than a pair of jacks, so a player with a jack starts to worry.', 'The 3 leaves their pair as it was, while the 7 gives three of a kind to anybody who called with a 7.'],
    key: 'Bet again when the card helps you, and check more when it helps them.' },
  { head: 'A quiet card, a good hand', hole: ['Ac', 'Jc'], board: ['Jh', '7c', '2d', '3s'], hand: TURN,
    text: 'Your flop bet got one call, and the turn is a 3 that changes little.',
    points: ['Bet 18 into the 29, because a worse jack, a 7 or a pair of 9s can still call and pay you.', 'With no pair and no draw you would mostly check, because a pair that liked the flop still likes it now.'],
    key: 'On a card that changes nothing, bet a strong hand again.' },
  { head: 'The caller and your hand count too', steps: ['They call with any pair: bet your good hands and stop bluffing.', 'Two players called: bet only your better hands.', 'You picked up a draw: a bluff can still be fine.'],
    text: 'The card is only half of it, because the players and your own hand count too.',
    points: ['With two callers it is more likely that the card helped one of them, and both have to fold to a bluff.', 'A draw of your own gives you a second way to win, since the river can still help you after a call.'],
    key: 'Against a player who never folds a pair, bet good hands only.' },
];
