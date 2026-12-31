import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'delayed', part: 'Turn and river', since: '1.31.0', title: 'Check the flop, bet the turn',
  idea: 'When you raised before the flop, checked the flop and get another check on the turn, a bet often wins the pot. For that bet to be believed, some of the hands you check on the flop should be good ones.',
  points: [
    'This is called a delayed bet, and it works because a player who checks twice often has a weak pair or nothing.',
    'Bet about half of the pot with your good pairs, so that worse pairs can call you.',
    'Bet your missed high cards too, above all when the last card could still give you a high pair.',
    'A small pair can often check again, because it may win at the end and a bet mostly gets called by better hands.',
    'When the others pay attention, check some good hands on the flop as well, so that your check does not always tell them you missed.',
  ],
  example: { hole: ['Kd', 'Th'], board: ['Ks', '7h', '2d', '5c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks']] }, text: 'You checked your pair of kings on a quiet flop, and now you bet 7 into 13. A pair of 7s or 5s will often call, because your check made it look as if you had missed.' },
  spots: [
    { kind: 'hand', ask: 'You checked the flop with a pair of queens, and the BB checks again. What do you do?', pos: 'BTN', hole: ['Qd', '9s'], board: ['Qc', '6h', '3s', '2d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
      { do: 'checks', g: 'blue', why: 'You have already given one free card, and if you check again the pairs of 6s and 3s that would have paid you see the last card for nothing.' },
      { do: 'bets 7', g: 'green', why: 'Your pair of queens is very likely ahead after two checks, and half of the pot is a price that a lower pair is willing to pay.' },
      { do: 'bets 30', g: 'blue', why: 'A bet of more than twice the pot sends the lower pairs away, so you risk a lot and mostly get called when you are behind.' },
    ] },
    { kind: 'choice', ask: 'This BB calls with any pair and hates to fold. What is best?', hole: ['Jd', 'Tc'], board: ['8s', '5h', '2c', '4d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks']] }, options: [
      { label: 'Bet 7', why: 'Against most players this bet is fine, but this one calls with a 2 in their hand, and you cannot beat even that.' },
      { label: 'Bet 26', why: 'A player who hates to fold will often call the bigger bet as well, so you mostly lose more chips to the same hands.' },
      { label: 'Check', right: true, why: 'Your bet could only win by making them fold, and they seldom do, so take the free card and hope for a J or a 10.' },
    ] },
    { kind: 'choice', ask: 'The turn is an ace and the BB checks again. What is best?', hole: ['Jh', 'Th'], board: ['7c', '4d', '2s', 'Ah'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']] }, options: [
      { label: 'Bet 7', right: true, why: 'You raised before the flop, so an ace fits you well, and small pairs often give up when you bet it.' },
      { label: 'Check', why: 'This loses nothing extra right now, but jack high seldom wins at the end and the ace was a good chance to take the pot.' },
      { label: 'Bet 40', why: 'The hands that fold to 40 would mostly fold to 7 as well, and a player with an ace is happy to call.' },
    ] },
    { kind: 'choice', ask: 'You only ever check the flop when you have missed. What goes wrong?', options: [
      { label: 'Nothing, since a check gives no chips away', why: 'The check itself is free, but it tells a watchful player what you have, and they use that on the next street.' },
      { label: 'A watchful player bets whenever you check', right: true, why: 'They have learned that your check means a miss, so they bet and you fold, until some of your checks turn out to be good hands.' },
      { label: 'Your raises before the flop get too small', why: 'The size of your first raise has nothing to do with it, because the trouble is what your check on the flop says.' },
    ] },
  ],
  tryIt: 'At your next game, check one good pair on a quiet flop, and bet it if they check the turn too.',
};

export const MORE: More[] = [
  { head: 'What two checks tell you', pay: [13, 7, 'It'],
    text: 'The BB checks the flop, you check too, and they check the turn. You can bet 7 into 13.',
    points: ['Most players have bet a strong hand by now, so two checks often mean a weak pair or nothing.', 'A bet with nothing pays for itself if they fold more than 35 times in 100.'],
    key: 'Two checks invite you to bet, as long as this player can fold.' },
  { head: 'A good hand can check the flop', hole: ['Kc', '9c'], board: ['Kh', '7s', '2d'],
    text: 'You raised, the BB called, and your pair of kings has a 9 as its side card.',
    points: ['This board has no flush or straight draw to speak of, so giving a free card costs you little.', 'Your check looks like a miss, so a lower pair will often call your bet on the turn.'],
    key: 'Check some good hands, so that your check can be trusted.' },
  { head: 'Players and cards that spoil the bet', steps: ['A player who calls with any pair: do not bet a missed hand.', 'Two or three other players: one of them often has something.', 'A turn card that completes a likely draw: check more often.'],
    text: 'A delayed bet with nothing only works when the others are able to fold.',
    points: ['Each extra player is one more person who has to fold before you win the pot.', 'Your good pairs can still bet at a player who calls a lot, because worse hands pay them.'],
    key: 'Bet your missed hands only at somebody who can let go.' },
];
