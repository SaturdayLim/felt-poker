import type { Lesson } from '../lessons';
import type { More } from '../more';

/* The preflop action of every hand here: one raise, and only the BB calls. */
const HEADSUP = (pos: 'HJ' | 'CO') => (pos === 'CO'
  ? ['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls']
  : ['UTG folds', 'HJ raises to 6', 'CO folds', 'BTN folds', 'SB folds', 'BB calls']);
const TO_RIVER = { pos: 'CO', acts: [HEADSUP('CO'), ['BB checks', 'CO bets 8', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks']] };

export const LESSON: Lesson = {
  id: 'image', part: 'Know your players', since: '1.32.0', title: 'How the table sees you',
  idea: 'The others judge your next bet by what they have seen you do before. This only works on the players who were watching and who think about what they saw.',
  points: [
    'After a long run of folds, a player who watches expects a good hand when you bet, so a bluff works more often.',
    'When they have just seen you bluff, they call with weaker hands, so bet your good hands and stop bluffing for a while.',
    'They only know what they saw, so a bluff that won without your cards being shown still looks like a good hand.',
    'You can notice it when somebody says that you never play, folds to you quickly, or calls you more than they call others.',
    'A player who was not looking, or who calls with any pair, plays the same way whatever you have shown.',
  ],
  example: { hole: ['Kh', 'Jd'], board: ['Ks', '8d', '4c', '2h', '7s'], hand: { pos: 'CO', acts: [HEADSUP('CO'), ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks']] },
    text: 'The BB saw you show a bluff in the last hand, so bet 20 into the pot of 25 with your kings. A pair of 8s that might fold on another night is more likely to call you now.' },
  spots: [
    { kind: 'choice', ask: 'The BB checks the river. What do you do?', hole: ['Jh', 'Th'], board: ['9h', '4h', '2c', '5d', 'Ks'], hand: TO_RIVER,
      steps: ['You have folded almost every hand for an hour.', 'The BB has been watching, and joked that you only play aces.', 'The BB can fold a pair.'], options: [
        { label: 'Check', why: 'You have no pair, so you will seldom win if the cards are shown, and a check gives up a pot that you could often take.' },
        { label: 'Bet 20', right: true, why: 'The BB thinks that you have a good hand when you bet, and a king is easy to believe, so a pair of 9s will often fold.' },
        { label: 'Bet 90', why: 'This risks far more chips to win the same 29, and a smaller bet is just as easy to believe.' },
      ] },
    { kind: 'choice', ask: 'Your flush did not come. What do you do on the river?', hole: ['Qs', 'Js'], board: ['8s', '7s', '2d', '3h', 'Kc'], hand: TO_RIVER,
      steps: ['Ten minutes ago you showed a big bluff.', 'The BB saw it and laughed about it.'], options: [
        { label: 'Check', right: true, why: 'You have no pair and the BB is waiting to catch you, so let this pot go and save your chips for a good hand.' },
        { label: 'Bet 20', why: 'On a quiet night this might work, but the BB remembers the bluff and will often call with a small pair.' },
        { label: 'Bet 90', why: 'A huge bet can look like another try to push them out, and you lose a lot more when they call.' },
      ] },
    { kind: 'choice', ask: 'The river gives you a third jack. What do you do?', hole: ['Jc', 'Jh'], board: ['Kd', '8s', '3c', '6h', 'Jd'], hand: TO_RIVER,
      steps: ['The BB saw you show a bluff a few hands ago.'], options: [
        { label: 'Check, to look weak', why: 'The BB has already checked, so a check ends the hand and a king pays you nothing.' },
        { label: 'Bet 8', why: 'A king would call this, but it would most often call much more from you tonight.' },
        { label: 'Bet 22', right: true, why: 'You made three jacks and they doubt you, so bet about three quarters of the pot and let a king or a pair of 8s pay it.' },
      ] },
    { kind: 'choice', ask: 'The BB checks the river. What do you do?', hole: ['7d', '6d'], board: ['Ad', '9d', '2c', 'Jh', '3s'], hand: TO_RIVER,
      steps: ['You have folded for an hour.', 'The BB was on the phone for most of it.', 'The BB calls with any pair.'], options: [
        { label: 'Bet 20', why: 'Your quiet hour means nothing to somebody who did not see it, and this player calls with any pair.' },
        { label: 'Bet 90', why: 'A bigger bet may still get a call from an ace, and then you have lost 90 chips without even a pair.' },
        { label: 'Check', right: true, why: 'This player calls whatever you have done before, so bluffing them loses chips and you wait for a good hand instead.' },
      ] },
  ],
  tryIt: 'Before your next bluff, name the last hand of yours that this player saw.',
};

export const MORE: More[] = [
  { head: 'A bluff needs enough folds', pay: [24, 12, 'It'],
    text: 'You bet 12 into a pot of 24 with a hand that cannot win if they call.',
    points: ['The bluff makes chips when they fold more than 1 time in 3, because you risk 12 to win 24.', 'Somebody who saw you fold all night may fold more often than that, and after your bluff, less often.'],
    key: 'Bluff more after a quiet hour, and less after they catch you.' },
  { head: 'A quiet hour, then a bet', hole: ['7h', '6h'], board: ['Kc', '9s', '4d'], hand: { pos: 'HJ', acts: [HEADSUP('HJ'), ['BB checks']] },
    text: 'You have folded for an hour and the BB has noticed. You raise, miss the flop, and bet 6 when checked to.',
    points: ['A king is easy to believe from you now, so a pair of 4s will often fold, and sometimes a 9 does too.', 'If the BB raises, believe them and fold, because they expected a good hand from you and still raised.'],
    key: 'Bluff small, against one player who can fold.' },
  { head: 'Players who do not care', steps: ['They were not looking, or they sat down later.', 'They call with any pair, whatever you have shown.', 'Several players are still in, and one of them may have a hand.'],
    text: 'Your past hands matter only to somebody who saw them and thinks about them.',
    points: ['Watch who looks up when cards are shown, and listen for what they say about the way you play.', 'Each new hand that they see can change their idea of you, so an old bluff counts for less over time.'],
    key: 'If this player was not watching, play your normal game.' },
];
