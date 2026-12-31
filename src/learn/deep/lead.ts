import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'lead', part: 'Turn and river', since: '1.31.0', title: 'Betting into the raiser',
  idea: 'Against one player who raised, check to them most of the time and see what they do. Bet first when several players are in, or when the new card clearly suits your hands more than theirs.',
  points: [
    'A lead bet is a bet that you make first, into the player who made the last bet or raise on the street before, and some people call it a donk bet.',
    'Against one player, check most of your hands, because the raiser will often bet after your check, also with cards that missed.',
    'With three or more players in, lead a strong hand when draws are possible, because the raiser may well check and give a free card.',
    'A lead can also work when a low flop or turn card fits your call better than their raise, for example when it makes a straight.',
    'When a casual player leads into you, they most often have one pair that is not very strong, or a draw.',
  ],
  example: { hole: ['5h', '5d'], board: ['8c', '5s', '4s'], hand: { pos: 'BB', acts: [['UTG raises to 6', 'HJ folds', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], []] }, text: 'You have three 5s with three players still to act, and both straights and flushes can come. Lead 16 into the 25, because worse hands will pay and a check all round would give the draws a free card.' },
  spots: [
    { kind: 'choice', ask: 'You called the CO and flopped a pair of kings. You act first. What is best?', hole: ['Kd', 'Td'], board: ['Kh', '7s', '2c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], []] }, options: [
      { label: 'Bet 13 into the 13', why: 'A bet this big makes most weaker hands fold, so the players who go on often have a better king or more.' },
      { label: 'Bet 4 to find out where you stand', why: 'The hands that missed can now fold for a small price, and a call does not tell you whether your king is ahead.' },
      { label: 'Check, and call a fair bet', right: true, why: 'The CO can now bet the hands that missed, which you beat, and the pot stays at a size that suits one pair with a medium side card.' },
    ] },
    { kind: 'hand', ask: 'Three others are in the pot and you flopped two pair. You act first. What do you do?', pos: 'BB', hole: ['9c', '7c'], board: ['9h', '7d', '6h'], acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], []], options: [
      { do: 'bets 16', g: 'green', why: 'You are likely to be ahead now, and many cards can change that, so make the draws and the single pairs pay.' },
      { do: 'checks', g: 'blue', why: 'A check to raise is tempting, but the raiser often checks on a flop like this with three players to beat, and then the draws see a free card.' },
      { do: 'bets 3', g: 'blue', why: 'A bet this small lets each straight draw and flush draw see the turn for almost nothing.' },
    ] },
    { kind: 'choice', ask: 'The turn gives you a straight. You act first. What is best?', hole: ['Tc', '9c'], board: ['Qd', '8s', '7c', '6h'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], []] }, steps: ['This CO often checks when the turn makes a straight possible.'], options: [
      { label: 'Bet 17 into the 25', right: true, why: 'This CO would often check behind, so you bet yourself, and a queen or a big pair can still call you.' },
      { label: 'Check, and hope that they bet', why: 'A check to raise works against a player who keeps betting, but this one would often check as well, and then you win nothing more on the turn.' },
      { label: 'All-in for 188', why: 'You would risk 188 to win 25, so almost every hand that you beat would fold.' },
    ] },
    { kind: 'choice', ask: 'You raised, the BB called, and now they bet 4 before you act. What do you do?', hole: ['Jc', 'Jd'], board: ['9s', '6d', '2c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB bets 4']] }, steps: ['This BB likes to bet small with any pair or a draw, and does not fold much.'], options: [
      { label: 'Call 4', why: 'You are not in trouble when you call, but a 9, a 6 or a straight draw would have paid more, and now they see the next card for a small price.' },
      { label: 'Raise to 16', right: true, why: 'Your jacks are ahead of a pair of 9s, a pair of 6s and every draw, and a player who does not fold much will often pay 12 more with one of them.' },
      { label: 'All-in for 194', why: 'Even this player would fold most weaker hands to such a bet, so you would mostly be called by two pair or three of a kind, which are far ahead of you.' },
    ] },
  ],
  tryIt: 'The next time you want to bet into the player who raised, count the players in the hand before you do it.',
};

export const MORE: More[] = [
  { head: 'Why one player gets a check', hole: ['Th', '9h'], board: ['9d', '5c', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], []] },
    text: 'You flopped a pair of 9s against the one player who raised. Check, although a bet looks tempting.',
    points: ['If you bet, cards such as Q-J can give up, although they might have bet after your check.', 'A better pair such as 10-10 stays in, so your lead loses many weaker hands and keeps the ones that beat you.'],
    key: 'Against one player, let the raiser do the betting.' },
  { head: 'What makes a lead good', steps: ['Three or more players: the raiser bets their misses less often.', 'Many draws: a free card can cost you the pot.', 'A low card that fits your call: they may well check.'],
    text: 'A lead pays most when the raiser would have checked and you have a hand that wants chips in the pot.',
    points: ['A check that goes all the way round wins nothing and lets every draw see the next card.', 'An ace or a king suits the raiser, so check those cards to a player who bets nearly every time.'],
    key: 'Before you check, ask yourself whether they are likely to bet.' },
  { head: 'When they lead into you', sets: [['A weak king', ['Kd', '5d']], ['A middle pair', ['Ts', '9s']]],
    text: 'The flop is K, 9 and 4, and a casual player bets small into your raise. Hands like these are common.',
    points: ['Many of them bet to find out where they stand, or because they do not want to give you a free card.', 'A big bet from a player who mostly checks is different, so give it more respect.'],
    key: 'Raise a small lead with a strong hand, and do not fold a good one to it.' },
];
