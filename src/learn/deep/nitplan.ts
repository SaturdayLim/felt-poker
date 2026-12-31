import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'nitplan', part: 'Know your players', since: '1.31.0', title: 'The quiet, careful player',
  idea: 'A quiet player gives up often and fights mostly with good hands. Take the small pots that they leave, and let go when they fight back.',
  points: [
    'When quiet players sit in the blinds, raise more hands from the CO or the BTN, because they mostly fold.',
    'If one of them calls and then checks the flop, bet about half of the pot once, even when you missed.',
    'When they call that bet they usually have something, so stop betting unless your own hand is strong.',
    'When they raise after the flop, believe them and fold one pair in most cases, even a good one.',
  ],
  example: { hole: ['9s', '8s'], board: ['Kd', '7c', '2h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'The BB is a quiet player, and two different cards miss a flop about 2 times in 3, so bet 6 into 13. If they call, do not bet again unless the turn helps you, and if they raise, fold.' },
  spots: [
    { kind: 'choice', ask: 'Two quiet players have the blinds. What do you do?', hole: ['Qd', '6c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds']] }, steps: ['The SB and the BB have folded to almost every raise tonight, and they never raise back with a weak hand.'], options: [
      { label: 'Fold', why: 'With unknown players this is a fine fold, but here you give away 3 chips that these two would mostly let you have.' },
      { label: 'Call 2', why: 'A call gives nobody a reason to fold, so the BB sees the flop for free and your weak hand has to win it the hard way.' },
      { label: 'Raise to 6', right: true, why: 'Your raise needs both of them to fold about 2 times in 3, and they fold more often than that, so your cards hardly matter.' },
    ] },
    { kind: 'hand', ask: 'The BB now calls almost every raise. What do you do?', pos: 'BTN', hole: ['9d', '4c'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
      { do: 'folds', g: 'green', why: 'This BB does not give up, so your raise would be called and you would play a hand that seldom wins at the end.' },
      { do: 'raises to 6', g: 'red', why: 'The quiet SB may fold, but the BB will not, and 9-4 of two suits is a poor hand to take to a flop.' },
      { do: 'calls', g: 'blue', why: 'It is cheap, but a call cannot win the blinds, and you will often be behind when you do hit a pair.' },
    ] },
    { kind: 'choice', ask: 'The quiet BB called your flop bet and checks again. What now?', hole: ['Qc', 'Jc'], board: ['Kh', '7d', '2s', '4h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks']] }, steps: ['This player folds at once when they miss the flop.', 'When they do call a flop bet, they almost never fold later in the hand.'], options: [
      { label: 'Bet 19 to finish the job', why: 'You need them to fold about 43 times in 100, but this player has a king or a smaller pair by now and seldom lets it go.' },
      { label: 'Check', right: true, why: 'Your one bet did its work against the hands that missed, and you have no pair against the hands that are left.' },
      { label: 'Go all-in for 188', why: 'You would risk 188 to win 25, and a careful player with a good king may well call you.' },
    ] },
    { kind: 'choice', ask: 'They check and then raise the turn. What do you do?', hole: ['Ad', 'Kc'], board: ['Ks', '8d', '4h', '6c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 9', 'BB calls'], ['BB checks', 'CO bets 20', 'BB raises to 70']] }, steps: ['The BB is very quiet and has not raised after a flop all night.'], options: [
      { label: 'Call 50 and see the river', why: 'You would pay 50 now and probably face a bigger bet on the river, all with one pair against a player who seems to have more.' },
      { label: 'Go all-in', why: 'Worse kings will fold and two pair or three of a kind will call, so only better hands would pay you.' },
      { label: 'Fold', right: true, why: 'A player like this mostly raises here with two pair or three of a kind, so your good pair is very likely beaten.' },
    ] },
  ],
  tryIt: 'At your next game, find the quietest player, and raise one extra hand from the BTN when they are in the BB.',
};

export const MORE: More[] = [
  { head: 'Their blinds fold a lot', bars: [{ label: 'The SB folds', v: 0.85 }, { label: 'The BB folds', v: 0.85 }, { label: 'Both fold', v: 0.72, tone: 'good' }],
    text: 'Say each quiet blind folds to a raise 85 times in 100, and you raise to 6.',
    points: ['Both of them fold about 72 times in 100, and your raise of 6 to win 3 needs only 67.', 'So the raise earns chips even if you give up every time that one of them calls.'],
    key: 'Against quiet blinds, raise more hands from the late seats.' },
  { head: 'One bet, then believe them', hole: ['Jd', 'Td'], board: ['Kc', '8h', '3s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB raises to 22']] },
    text: 'You bet 6 with nothing, and a quiet BB who called before the flop now raises to 22.',
    points: ['Your bet of 6 into 13 only had to work about 32 times in 100, so it was a fair try.', 'A quiet player seldom raises without a good hand, so fold and lose only the 12 that you put in.'],
    key: 'Bet once, and give up when they raise.' },
  { head: 'Signs to drop the plan', steps: ['A player who calls a lot is in a blind: go back to your normal hands.', 'The quiet player starts to raise back often: stop raising weak hands.', 'You have a very strong hand: keep betting it.'],
    text: 'The plan works only while the blinds stay quiet, so look at who is there before you raise.',
    points: ['A player who does not fold takes away the chips that your raise was meant to win.', 'People change after a big win or loss, so keep watching how often they give up.'],
    key: 'If a caller sits in the blinds, raise only your normal hands.' },
];
