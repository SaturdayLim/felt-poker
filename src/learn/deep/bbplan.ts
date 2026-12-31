import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'bbplan', part: 'Each kind of pot', since: '1.31.0', title: 'You called in the BB',
  idea: 'After you call a raise in the BB, check the flop to the player who raised and wait for their bet. The bigger that bet is, the better your hand has to be to go on.',
  points: [
    'Check even when the flop is good for you, because the player who raised will often bet, also with cards that missed.',
    'Against one player who bets about a third of the pot, call with any pair, a flush draw or a straight draw that is open at both ends.',
    'Against a bet as big as the pot, fold your weak pairs and most draws, and go on with top pair or better. A draw to the best flush can still call when you both have a lot of chips left to win.',
    'With two pair or better you can raise their bet, so that the pot grows while you are ahead.',
    'When they check after you, bet on the turn if your pair is likely to be the best hand.',
  ],
  example: { hole: ['Ac', '9c'], board: ['9d', '6h', '2s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4']] }, text: 'You have top pair with an ace beside it, so call the 4. A raise would mostly send away the cards that missed, and those are the ones you want to keep in.' },
  spots: [
    { kind: 'hand', ask: 'The CO bets a small amount after your check. What do you do?', pos: 'BB', hole: ['Jd', '9d'], board: ['Ks', '9s', '4c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 4']], options: [
      { do: 'folds', g: 'blue', why: 'You pay only 4 to play for a pot of 21, and your pair of 9s is ahead whenever they bet with cards that missed.' },
      { do: 'calls', g: 'green', why: 'The price is small and your pair beats the hands that missed, so you stay in and see what they do on the next card.' },
      { do: 'raises to 14', g: 'blue', why: 'The hands that you beat would mostly fold, while a king is happy to carry on, so you put in more chips when you are behind.' },
    ] },
    { kind: 'hand', ask: 'This time the CO bets the whole pot. What do you do?', pos: 'BB', hole: ['Ts', '8s'], board: ['Qd', '8c', '3h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 13']], options: [
      { do: 'calls', g: 'red', why: 'You would pay 13 with the second pair, and players who bet this much often have a queen or better.' },
      { do: 'raises to 40', g: 'blue', why: 'A queen will seldom fold to this, so the raise mostly gets called when you are far behind.' },
      { do: 'folds', g: 'green', why: 'A bet this big asks a lot from a pair of 8s, and you give up only the chips that are already in the pot.' },
    ] },
    { kind: 'hand', ask: 'You check two pair and the BTN bets. What do you do?', pos: 'BB', hole: ['9c', '7c'], board: ['9h', '7d', '2s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6']], options: [
      { do: 'raises to 18', g: 'green', why: 'You are far ahead of one pair, and a player who has a 9 with a good side card will often pay you.' },
      { do: 'calls', g: 'green', why: 'A call keeps their weak hands in, which is fine, but the pot grows more slowly than after a raise.' },
      { do: 'raises to 60', g: 'blue', why: 'A raise this big sends almost every single pair away, and the hands that stay are often the few that beat you.' },
    ] },
    { kind: 'hand', ask: 'The CO checked the flop too. The turn is a 4, and you act first.', pos: 'BB', hole: ['Jh', 'Tc'], board: ['Jd', '6s', '2c', '4h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], []], options: [
      { do: 'checks', g: 'blue', why: 'They have now had one chance to bet and passed, so a second check often gives weaker hands another free card.' },
      { do: 'bets 7', g: 'green', why: 'This is about half of the pot, and a lower pair or two high cards may well call it.' },
      { do: 'bets 30', g: 'blue', why: 'A bet far bigger than the pot sends the weaker hands away, and the ones that stay tend to have you beaten.' },
    ] },
  ],
  tryIt: 'The next time you call a raise in the BB, check the flop and compare their bet with the pot before you decide.',
};

export const MORE: More[] = [
  { head: 'Why you check to them', hole: ['Ah', 'Qd'], board: ['Jc', '7s', '3d'],
    text: 'Say the player who raised holds these cards. They have found nothing on this flop.',
    points: ['Two cards of different ranks find no pair on the flop about 2 times in 3, so there is often little to fear.', 'Many players still bet after your check, so you can let them put in chips with a hand like this.'],
    key: 'Check first, and let the player who raised show what they want to do.' },
  { head: 'The size sets the price', bars: [{ label: 'Bet of 4 into 13', v: 0.19 }, { label: 'Bet of 13 into 13', v: 0.33 }],
    text: 'The bars show how often you need to win for your call to pay, when no more bets come.',
    points: ['You pay 4 for a pot of 21 after a small bet, but 13 for a pot of 39 after a big one.', 'Most players also bet big with better hands, so your weak pair wins less often just when you need more.'],
    key: 'The bigger the bet, the better your hand has to be.' },
  { head: 'They check after you', hole: ['Qs', 'Tc'], board: ['Ts', '7d', '3h', '2c'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], []] },
    text: 'You called before the flop, the flop was checked, and your pair of 10s acts first on the turn.',
    points: ['Bet 7 into the 13, because most players bet a strong hand on the flop, so your 10s are often the best hand.', 'Some players check a strong hand as a trap, so if one of those raises you now, you should slow down.'],
    key: 'A check from the player who raised often means it is your turn to bet.' },
];
