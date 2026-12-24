/* The lessons of Learn (owner, 23 Dec 2026: teach new players techniques and strategies step by step). Each lesson has one
   idea, a few points, one example, practice questions and one thing to try at the next game. The levels build on each
   other, but no lesson is locked. Blinds are 1 and 2 chips all through.
   Hand answers carry the grade that the gameplay critique gives (src/learn/lessons.test.ts holds them together), so Learn
   and the report never disagree. Copy: CLAUDE.md, UI copy (short sentences, SB and BB, no contractions). */
import type { Card } from '../types';
import type { Spot } from './spots';

export type Figure = 'ranks' | 'seats' | 'opens';
export interface Lesson {
  id: string; title: string;
  /** The one thing to remember. */
  idea: string;
  points: string[];
  figure?: Figure;
  example?: { hole?: [Card, Card]; board?: Card[]; text: string };
  spots: Spot[];
  /** One habit to practise at the table. */
  tryIt: string;
}
export interface Level { id: string; title: string; goal: string; lessons: Lesson[] }

export const LEVELS: Level[] = [
  {
    id: 'basics', title: 'The game', goal: 'Follow a hand from the deal to the showdown.',
    lessons: [
      {
        id: 'hands', title: 'What beats what', idea: 'The best five cards win, out of your two and the five on the board.',
        points: [
          'You can use both of your cards, one of them, or none.',
          'Same hand on both sides? The highest side card (the kicker) decides.',
          'If the five cards on the board are the best hand for both players, they split the pot.',
        ],
        figure: 'ranks',
        spots: [
          { kind: 'showdown', ask: 'Which hand wins?', board: ['9h', '8h', '7c', '2h', 'Kd'], a: ['Jd', 'Tc'], b: ['Ah', '4h'], why: 'Hand 1 has a straight, 7 to J. Hand 2 has five hearts, a flush. A flush beats a straight.' },
          { kind: 'showdown', ask: 'Both hands have a pair of kings. Which one wins?', board: ['Ks', '9d', '5c', '3h', '2s'], a: ['Kd', 'Qc'], b: ['Kc', 'Td'], why: 'The pairs are equal, so the kicker decides. Hand 1 plays K-K-Q-9-5. Hand 2 plays K-K-10-9-5.' },
          { kind: 'showdown', ask: 'Which hand wins?', board: ['As', 'Kd', 'Qh', 'Jc', 'Ts'], a: ['9s', '9d'], b: ['4c', '4h'], why: 'The board is a straight up to the ace. Neither pair improves it, so both players play the board and split the pot.' },
        ],
        tryIt: 'At each showdown, name the winning five cards before the table does.',
      },
      {
        id: 'streets', title: 'How a hand runs', idea: 'A hand has four rounds of betting. You can leave at each one.',
        points: [
          'The SB and the BB put in forced bets before the cards come. Here the SB is 1 chip and the BB is 2 chips.',
          'Betting rounds: before the flop, the flop (3 cards), the turn (1 card), the river (1 card).',
          'No bet yet: check (stay in for free) or bet.',
          'Facing a bet: call (match it), raise (make it bigger) or fold (give up the hand).',
        ],
        example: { board: ['Kc', '7d', '2s', '9h', '4c'], text: 'The first three cards are the flop. The 9 is the turn and the 4 is the river. Then the players still in show their cards.' },
        spots: [
          { kind: 'choice', ask: 'You are in the BB. Two players call and no player raises. What do you do with a weak hand?', options: [
            { label: 'Check', right: true, why: 'Your 2 chips already match the bet. A check shows you the flop for free.' },
            { label: 'Fold', why: 'A fold gives the pot away when a check costs nothing.' },
            { label: 'Call 2 more', why: 'You have paid the 2 chips already. There is nothing to call.' },
          ] },
          { kind: 'choice', ask: 'A player bets 10 on the flop. What can you do?', options: [
            { label: 'Check, call or fold', why: 'You cannot check after a bet. You must match it, raise it or leave.' },
            { label: 'Call, raise or fold', right: true, why: 'A bet takes the free check away. Match it, raise it or fold.' },
            { label: 'Call or fold', why: 'You can also raise, if you have the chips.' },
          ] },
          { kind: 'choice', ask: 'You are in the SB. No player raised. What does a call cost?', options: [
            { label: '2 chips', why: 'Your forced bet of 1 chip counts. You pay only the difference.' },
            { label: '1 chip', right: true, why: 'The BB is 2 and you have 1 in already, so you add 1.' },
            { label: 'Nothing', why: 'You have 1 chip in and the bet is 2. You still owe 1.' },
          ] },
        ],
        tryIt: 'Say the price before you act: how many chips to call, and how many are in the pot.',
      },
      {
        id: 'position', title: 'Act last', idea: 'The later you act, the more you know. Play more hands from the late seats.',
        points: [
          'The button (BTN) acts last on the flop, the turn and the river.',
          'UTG acts first before the flop, with the whole table still to come. Play only strong hands there.',
          'The SB acts first after the flop. It is the hardest seat.',
        ],
        figure: 'seats',
        spots: [
          { kind: 'choice', ask: 'Which seat acts last on the river?', options: [
            { label: 'UTG', why: 'UTG acts third after the flop, after the SB and the BB.' },
            { label: 'BB', why: 'The BB acts last before the flop. After the flop it acts second.' },
            { label: 'BTN', right: true, why: 'The button sees what every other player does before it acts.' },
          ] },
          { kind: 'hand', ask: 'You are first to act. What do you do?', pos: 'UTG', hole: ['Ad', '9c'], acts: [[]], options: [
            { do: 'raises to 6', g: 'red', why: 'Five players act after you. When one of them calls or raises, an A with a small kicker is often behind.' },
            { do: 'calls', g: 'blue', why: 'A call costs little, but you act early for the whole hand with a weak kicker.' },
            { do: 'folds', g: 'green', why: 'A-9 is too weak with five players still to act.' },
          ] },
          { kind: 'hand', ask: 'Same cards, new seat. What do you do?', pos: 'BTN', hole: ['Ad', '9c'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
            { do: 'raises to 6', g: 'green', why: 'Only the SB and the BB are left, and you act after them on every later street. A-9 is ahead of most hands they hold.' },
            { do: 'calls', g: 'blue', why: 'A call lets the BB see the flop for free. A raise can win the blinds at once.' },
            { do: 'folds', g: 'blue', why: 'Too careful. With two players left, A-9 is a good hand.' },
          ] },
        ],
        tryIt: 'Before you look at your cards, count the players who act after you.',
      },
    ],
  },
  {
    id: 'preflop', title: 'Before the flop', goal: 'Choose good hands and enter with a raise.',
    lessons: [
      {
        id: 'starting', title: 'Hands to play', idea: 'Most hands are folds. Your seat decides how many you can play.',
        points: [
          'Pairs from 7-7 up, A-K and A-Q are good in all seats. From UTG, a fold with 7-7, 8-8 or 9-9 is fine too.',
          'Suited cards (one suit) can make a flush. Connected cards (8-7) can make a straight.',
          'One high card with a low card of another suit, such as K-7, looks good and loses chips.',
        ],
        figure: 'opens',
        spots: [
          { kind: 'hand', ask: 'One player folds. What do you do?', pos: 'HJ', hole: ['8s', '8d'], acts: [['UTG folds']], options: [
            { do: 'folds', g: 'blue', why: 'Too careful. A pair of 8s is ahead of most hands behind you.' },
            { do: 'raises to 6', g: 'green', why: 'A middle pair is good enough to raise from the middle. You can win the blinds, or hit a third 8.' },
            { do: 'calls', g: 'blue', why: 'A call invites the players behind you to join, and more players make a pair of 8s weaker.' },
          ] },
          { kind: 'hand', ask: 'You are first to act. What do you do?', pos: 'UTG', hole: ['Qh', 'Jc'], acts: [[]], options: [
            { do: 'raises to 6', g: 'red', why: 'Q-J looks strong, but A-Q, K-Q and A-J call you and are ahead. Raise it from a later seat.' },
            { do: 'folds', g: 'green', why: 'From the first seat, Q-J of two suits meets too many better hands.' },
          ] },
          { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'CO', hole: ['Kd', '7c'], acts: [['UTG folds', 'HJ folds']], options: [
            { do: 'calls', g: 'blue', why: 'The price is small, but you make a pair of kings with a weak kicker and pay off a better king.' },
            { do: 'folds', g: 'green', why: 'One high card is not enough. The 7 gives no straight, no flush and a weak kicker.' },
            { do: 'raises to 6', g: 'red', why: 'K-7 of two suits is too weak, even from a late seat.' },
          ] },
        ],
        tryIt: 'Count your hands for one round of the table. Two or three hands out of ten is a good start.',
      },
      {
        id: 'open', title: 'Raise first', idea: 'First to enter the pot? Raise to 3 BB (6 chips), or fold.',
        points: [
          'A raise can win the blinds at once. A call never can.',
          'A call of only the BB is a limp. It tells the table that your hand is not strong.',
          'Limpers before you? Add 1 BB for each one. With two limpers, raise to 10.',
          'Use the same size with all your hands, so the size tells nothing.',
        ],
        example: { hole: ['As', 'Tc'], text: 'You are in the CO and all players before you fold. Raise to 6. If the BTN and the blinds fold, you win 3 chips with no flop.' },
        spots: [
          { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'CO', hole: ['Ah', 'Th'], acts: [['UTG folds', 'HJ folds']], options: [
            { do: 'calls', g: 'blue', why: 'A limp cannot win the blinds, and it lets weak hands in for a small price.' },
            { do: 'raises to 20', g: 'blue', why: 'A raise is right, but 20 chips risk a lot to win 3. Only very strong hands call.' },
            { do: 'raises to 6', g: 'green', why: '3 BB is enough to make weak hands fold, and it risks little.' },
          ] },
          { kind: 'hand', ask: 'Two players limp. What do you do?', pos: 'BTN', hole: ['Ac', 'Qd'], acts: [['UTG calls', 'HJ calls', 'CO folds']], options: [
            { do: 'raises to 10', g: 'green', why: '3 BB plus 1 BB for each limper. Your hand is ahead of theirs, so make them pay to see the flop.' },
            { do: 'raises to 4', g: 'blue', why: 'Too small. Both limpers call 2 more chips with all their hands.' },
            { do: 'calls', g: 'blue', why: 'Too passive. You are ahead now, and up to five players would see the flop.' },
          ] },
        ],
        tryIt: 'For one whole game, do not limp when you are first to enter. Raise or fold.',
      },
      {
        id: 'facing', title: 'Facing a raise', idea: 'A raise says "I am strong". You need a better hand to call it than to make it.',
        points: [
          'Raise back (3-bet) with your best hands: Q-Q, K-K, A-A and A-K. About 3 times the raise is a good size.',
          'Call with pairs when you can win a big pot later. You hit a third card on about 1 flop in 8.',
          'Fold hands such as K-10 and A-9 of two suits. The raiser often holds the same high card with a better kicker.',
          'In the BB you have 2 chips in already, so you can call a small raise with more hands.',
        ],
        spots: [
          { kind: 'hand', ask: 'The CO raises. What do you do?', pos: 'BTN', hole: ['Kh', 'Kc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], options: [
            { do: 'calls', g: 'green', why: 'A call is fine and hides your hand. A raise is better: weaker hands pay more, and fewer players see the flop.' },
            { do: 'folds', g: 'blue', why: 'Only A-A is ahead of you before the flop.' },
            { do: 'raises to 18', g: 'green', why: 'The best play. You are ahead, so make the pot bigger now. 18 is 3 times the raise.' },
          ] },
          { kind: 'hand', ask: 'The first player raises. What do you do?', pos: 'BTN', hole: ['Kd', 'Ts'], acts: [['UTG raises to 6', 'HJ folds', 'CO folds']], options: [
            { do: 'folds', g: 'green', why: 'A raise from the first seat shows a strong hand. Against A-K or K-Q your king does not help you.' },
            { do: 'calls', g: 'red', why: 'You pay 6 chips to be behind most of the hands that raise from the first seat.' },
          ] },
          { kind: 'hand', ask: 'The CO raises. What do you do?', pos: 'BTN', hole: ['6s', '6h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6']], options: [
            { do: 'folds', g: 'blue', why: 'Too careful at this price. A third 6 on the flop can win a big pot.' },
            { do: 'calls', g: 'green', why: 'You act last and the price is fair. No third 6 and a high flop? Let the hand go.' },
          ] },
          { kind: 'hand', ask: 'The BTN makes a small raise. What do you do?', pos: 'BB', hole: ['Td', '8d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 5', 'SB folds']], options: [
            { do: 'calls', g: 'green', why: 'You add 3 chips for a pot of 8. A raise from the button is often a medium hand, and yours can make a straight or a flush.' },
            { do: 'folds', g: 'blue', why: 'Too careful. Your 2 chips are in already, so the price is low.' },
          ] },
        ],
        tryIt: 'When a player raises, ask which seat it came from. Trust a raise from UTG more than one from the BTN.',
      },
    ],
  },
  {
    id: 'postflop', title: 'After the flop', goal: 'Know where you stand, then bet, call or let go.',
    lessons: [
      {
        id: 'made', title: 'Name your hand', idea: 'After the flop, say what you have: strong, medium, a draw, or nothing.',
        points: [
          'Strong: two pair or better. Build a big pot.',
          'Good: a pair with the highest board card (top pair), or a pocket pair higher than the board (overpair). Bet it.',
          'Medium: any other pair. Keep the pot small.',
          'Draw: one card short of a straight or a flush. Look at the price.',
          'Nothing: check, fold, or bluff with a reason.',
        ],
        example: { hole: ['8s', '8d'], board: ['Kc', '8h', '3d'], text: 'Three 8s with a pair in your hand is a set. It is very strong and hard to see, so it wins big pots.' },
        spots: [
          { kind: 'choice', ask: 'What do you have?', hole: ['Ah', 'Kd'], board: ['Kc', '8s', '3d'], options: [
            { label: 'Two pair', why: 'You have one pair, the kings. The ace is your kicker.' },
            { label: 'Top pair, best kicker', right: true, why: 'Your K pairs the highest board card, and no kicker beats an ace. Bet this hand.' },
            { label: 'An overpair', why: 'An overpair is a pocket pair higher than the board, for example A-A here.' },
          ] },
          { kind: 'choice', ask: 'What do you have?', hole: ['Qs', 'Qh'], board: ['Jc', '7d', '2s'], options: [
            { label: 'An overpair', right: true, why: 'Your pair is higher than all three board cards. It beats every pair of jacks.' },
            { label: 'Top pair', why: 'Top pair uses a board card. A player with a jack has it, and you beat that player.' },
            { label: 'A set', why: 'A set needs a third queen.' },
          ] },
          { kind: 'choice', ask: 'What do you have?', hole: ['8h', '7h'], board: ['Kh', '9d', '2h'], options: [
            { label: 'A flush', why: 'A flush needs five hearts. You have four.' },
            { label: 'Nothing', why: 'You have no pair, but two more cards come. One heart makes a flush.' },
            { label: 'A flush draw', right: true, why: 'Four hearts, one short of a flush. You have no pair yet, and a good chance to improve.' },
          ] },
        ],
        tryIt: 'On each flop, say to yourself: strong, good, medium, draw or nothing.',
      },
      {
        id: 'board', title: 'Read the board', idea: 'Look at what the board gives the other players, not only you.',
        points: [
          'A dry board has few draws, for example K-7-2 of three suits. The best hand now is often the best hand later.',
          'A wet board has two or three cards of one suit, or cards close together, for example J-10-6 with two hearts.',
          'On a wet board, bet more. Players with draws must pay to see the next card.',
          'Read the board again after the turn and the river. One card can change it.',
        ],
        example: { board: ['Jh', 'Th', '6c'], text: 'Two hearts: a flush can come. J and 10 together: Q-9, K-Q and 9-8 can make a straight. This board is wet.' },
        spots: [
          { kind: 'choice', ask: 'Is this board wet or dry?', board: ['Kc', '7d', '2s'], options: [
            { label: 'Wet', why: 'Three suits, and the cards are far apart. No player has four cards to a flush or a straight.' },
            { label: 'Dry', right: true, why: 'Three suits and three cards far apart. Few hands can improve much.' },
          ] },
          { kind: 'choice', ask: 'You have A-A. Which turn card helps the other players the most?', board: ['9h', '8h', '3c'], options: [
            { label: 'Jh', right: true, why: 'It completes the flush. It also gives Q-10 and 10-7 a straight.' },
            { label: '2d', why: 'This card changes very little. Bet again.' },
            { label: 'Kc', why: 'It can give a player a pair of kings. Your aces still beat that.' },
          ] },
          { kind: 'choice', ask: 'The board shows a pair. Which strong hand is now possible?', board: ['Qd', 'Qs', '6h'], options: [
            { label: 'A straight', why: 'A straight needs three cards close together on the board. Q and 6 are too far apart.' },
            { label: 'A flush', why: 'A flush needs three cards of one suit on the board.' },
            { label: 'A full house', right: true, why: 'With a pair on the board, 6-6 or Q-6 makes a full house. Take care when a quiet player raises.' },
          ] },
        ],
        tryIt: 'Before you look at your cards again, name one hand that loves the flop.',
      },
      {
        id: 'value', title: 'Bet your good hands', idea: 'When worse hands can call, bet. Most of your winnings come from this.',
        points: [
          'This is a value bet. Ask: which worse hands call?',
          'Dry board: bet about a third of the pot. Few cards can hurt you.',
          'Wet board: bet a half to three quarters. Draws must pay.',
          'Only better hands would call? Then check.',
        ],
        example: { hole: ['As', 'Qd'], board: ['Qh', 'Jh', '5c'], text: 'The pot is 13. Bet 8. A worse queen, a jack and a flush draw all call, and each one is behind you.' },
        spots: [
          { kind: 'hand', ask: 'The BB checks to you. What do you do?', pos: 'CO', hole: ['Ah', 'Kd'], board: ['Kc', '7d', '2s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
            { do: 'checks', g: 'blue', why: 'Too passive. A worse king or a pair of 7s calls a bet now.' },
            { do: 'bets 5', g: 'green', why: 'About a third of the pot. The board is dry, so a small bet gets calls from worse hands.' },
            { do: 'bets 26', g: 'blue', why: 'Twice the pot makes all worse hands fold. Only a better hand calls.' },
          ] },
          { kind: 'hand', ask: 'The BB checks to you. What do you do?', pos: 'CO', hole: ['As', 'Qd'], board: ['Qh', 'Jh', '5c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
            { do: 'bets 8', g: 'green', why: 'About 60% of the pot. Two hearts and Q-J give many draws, and this size makes them pay.' },
            { do: 'bets 2', g: 'blue', why: 'Too small. A flush draw pays 2 chips for a chance at a pot of 17.' },
            { do: 'checks', g: 'blue', why: 'A check gives a free card to the draws, and you are ahead now.' },
          ] },
          { kind: 'hand', ask: 'It is the river. The BB checks to you. What do you do?', pos: 'BTN', hole: ['9s', '8s'], board: ['Kd', '9c', '4h', '2d', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
            { do: 'bets 8', g: 'blue', why: 'A king or a jack calls and beats you. Hands worse than a pair of 9s fold.' },
            { do: 'checks', g: 'green', why: 'A pair of 9s can win the showdown for free. A bet gets calls only from better hands.' },
          ] },
        ],
        tryIt: 'Before each bet, name one worse hand that calls. No answer? Check.',
      },
      {
        id: 'price', title: 'Count your outs', idea: 'Compare your chance to hit with the price of the call.',
        points: [
          'Outs are the cards that complete your hand. A flush draw has 9. A straight draw open on both ends has 8.',
          'Your chance on the next card: outs x 2, as a percentage. A flush draw: 9 x 2 = 18%.',
          'The price: your call, divided by the pot after your call. Call 5 to win 25: 5 / 30 = 17%.',
          'Chance about equal to the price, or higher? Call. Much lower? Fold.',
        ],
        example: { hole: ['8h', '7h'], board: ['Kh', '2h', '4c'], text: '13 hearts in the deck, and you see 4 of them. 9 are left, so you have 9 outs: about 18% on the next card.' },
        spots: [
          { kind: 'choice', ask: 'Which cards complete your straight?', hole: ['Jc', 'Ts'], board: ['9d', '8h', '2c'], options: [
            { label: 'Four queens: 4 outs', why: 'A 7 works too: 7-8-9-10-J.' },
            { label: 'Four queens and four 7s: 8 outs', right: true, why: 'Q makes 8 to Q, and 7 makes 7 to J. 8 outs x 2 = about 16% on the next card.' },
            { label: 'All J, 10, Q and 7: 14 outs', why: 'A jack or a 10 gives you a pair. It does not complete the straight.' },
          ] },
          { kind: 'hand', ask: 'The CO bets 5. What do you do?', pos: 'BTN', hole: ['8h', '7h'], board: ['Kh', '2h', '4c'], acts: [['UTG folds', 'HJ calls', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds', 'HJ calls'], ['HJ checks', 'CO bets 5']], options: [
            { do: 'folds', g: 'blue', why: 'Too careful. 9 outs give about 18%, and the price is lower.' },
            { do: 'calls', g: 'green', why: 'You pay 5 for a pot of 31 after your call: 16%. 9 outs give about 18%, so the call is good.' },
          ] },
          { kind: 'hand', ask: 'It is the turn. The CO bets the size of the pot. What do you do?', pos: 'BTN', hole: ['8h', '7h'], board: ['Kh', '2h', '4c', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN checks'], ['CO bets 15']], options: [
            { do: 'calls', g: 'red', why: 'You pay 15 for a pot of 45 after your call: 33%. Your chance is about 18%.' },
            { do: 'folds', g: 'green', why: 'The price is 33% and your chance is about 18%. A good draw at a bad price is a fold.' },
          ] },
        ],
        tryIt: 'When you have a draw, say the outs and double them before you call.',
      },
      {
        id: 'letgo', title: 'Let it go', idea: 'A fold saves chips. The chips in the pot are not yours any more.',
        points: [
          'A weak pair against a big bet: fold. It beats only bluffs.',
          'A-K that misses the flop is only a high card. Fold it to a bet from a crowd.',
          'Do not call because you have put chips in. Look only at the price now and your chance now.',
        ],
        example: { hole: ['8s', '8d'], board: ['Kc', 'Qh', '5d'], text: 'Before the flop, 8-8 was good. Now every K and every Q beats it, and two cards in the deck can help you. The hand changed, so the plan changes.' },
        spots: [
          { kind: 'hand', ask: 'The CO bets 10 into a pot of 15. What do you do?', pos: 'BTN', hole: ['8s', '8d'], board: ['Kc', 'Qh', '5d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10']], options: [
            { do: 'folds', g: 'green', why: 'The board fits the hands that raise: A-K, A-Q, K-Q. You have 2 outs. Save the 10 chips.' },
            { do: 'calls', g: 'red', why: 'You beat only a bluff, and a second bet may come on the turn.' },
            { do: 'raises to 30', g: 'blue', why: 'A raise makes the bluffs fold and gets calls from the hands that beat you.' },
          ] },
          { kind: 'hand', ask: 'Four players see the flop and the HJ bets. What do you do?', pos: 'CO', hole: ['Ah', 'Kc'], board: ['9d', '8s', '6d'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ bets 25']], options: [
            { do: 'calls', g: 'red', why: 'You have no pair and no draw. The board fits the hands that called you: pairs, straights and draws.' },
            { do: 'folds', g: 'green', why: 'A-K missed, and three players are in. A strong start does not mean a strong hand now.' },
          ] },
        ],
        tryIt: 'Make one good fold at your next game, and be happy with it.',
      },
    ],
  },
  {
    id: 'techniques', title: 'Techniques', goal: 'Win pots without the best hand, and win more with it.',
    lessons: [
      {
        id: 'cbet', title: 'Keep the lead', idea: 'You raised before the flop, so the table expects a bet. A small one often wins.',
        points: [
          'This is a continuation bet (c-bet): the raiser bets the flop too.',
          'It works because a hand with two different cards misses about 2 flops out of 3.',
          'Best spot: one other player, a dry board with a high card, a bet of about a third of the pot.',
          'Three players in, or a low wet board? Check without a pair or a draw.',
        ],
        example: { hole: ['Ad', 'Qc'], board: ['Kh', '7s', '2d'], text: 'You raised and only the BB called. Bet 4 into 13. If the BB folds 1 time in 4, the bet pays for itself.' },
        spots: [
          { kind: 'choice', ask: 'You raised with A-Q and missed. Which flop is best for a c-bet?', options: [
            { label: 'K-7-2, one player called', right: true, why: 'One player, a dry board, and the K fits your raise. The caller missed most of the time too.' },
            { label: '9-8-7, one player called', why: 'Middle cards fit the hands that call a raise. This board is wet too.' },
            { label: 'K-7-2, four players called', why: 'The board is good, but with four players one of them often has a pair.' },
          ] },
          { kind: 'hand', ask: 'You raised and three players called. They check to you. What do you do?', pos: 'CO', hole: ['Ad', 'Qc'], board: ['9h', '8h', '7c'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
            { do: 'bets 20', g: 'red', why: 'Three players must all fold. On 9-8-7, one of them has a pair, a draw or a straight.' },
            { do: 'checks', g: 'green', why: 'You missed and the board fits the callers. Take the free card.' },
          ] },
          { kind: 'hand', ask: 'You raised and the BB called. The BB checks. What do you do?', pos: 'CO', hole: ['Ks', 'Qs'], board: ['Kh', '7s', '2d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
            { do: 'checks', g: 'blue', why: 'You have the hand your raise showed. A check lets a pair of 7s see the turn for free.' },
            { do: 'bets 5', g: 'green', why: 'The same small bet as with A-Q. The BB cannot tell your good hands from your bluffs.' },
          ] },
        ],
        tryIt: 'Raise before the flop, get one caller, and bet a third of the pot on a dry flop.',
      },
      {
        id: 'semibluff', title: 'Bet your big draws', idea: 'A bet with a strong draw wins in two ways: they fold now, or you hit later.',
        points: [
          'This is a semi-bluff. You need about 8 outs or more.',
          'A straight draw with a flush draw has about 15 outs. It is one of the best hands to bet.',
          'With 4 outs, check when it is free and fold to a big bet.',
          'On the river no card is left to come. A draw that missed is now only a bluff.',
        ],
        example: { hole: ['9h', '8h'], board: ['Th', '7c', '2h'], text: 'Nine hearts, plus three jacks and three 6s of other suits: 15 outs. You hit on the next card about 1 time in 3.' },
        spots: [
          { kind: 'choice', ask: 'Why is a bet with a flush draw better than a bet with nothing?', options: [
            { label: 'The other players can see that you have a draw', why: 'They cannot. To them, your bet looks like a made hand.' },
            { label: 'When they call, you can still make the best hand', right: true, why: 'With nothing, a call almost always beats you. With 9 outs, you hit about 1 time in 5 on each card.' },
            { label: 'A draw beats one pair', why: 'A draw is only four cards. It loses to a pair until it hits.' },
          ] },
          { kind: 'hand', ask: 'The BB bets 6. What do you do?', pos: 'CO', hole: ['9h', '8h'], board: ['Th', '7c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB bets 6']], options: [
            { do: 'raises to 18', g: 'green', why: 'Strong. The BB can fold now, and with 15 outs you are in good shape when the BB calls.' },
            { do: 'folds', g: 'blue', why: 'Far too careful. 15 outs give about 30%, and the price is 24%.' },
            { do: 'calls', g: 'green', why: 'Good. 15 outs give about 30%, and you pay 24%. A raise can win the pot now.' },
          ] },
          { kind: 'hand', ask: 'The CO bets 12 into a pot of 15. What do you do?', pos: 'BTN', hole: ['Jc', 'Td'], board: ['7s', '8h', '2c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 12']], options: [
            { do: 'calls', g: 'red', why: 'Only a 9 makes your straight: 4 outs, about 8%. The price is 31%.' },
            { do: 'folds', g: 'green', why: 'Four outs are not enough for a big bet. This draw needs a free card.' },
          ] },
        ],
        tryIt: 'Find one draw with 8 outs or more, and bet it.',
      },
      {
        id: 'bluff', title: 'Bluff with a story', idea: 'A bluff works when your bets fit one strong hand from start to end.',
        points: [
          'Before you bluff, name the hand you show. Would you bet it the same way?',
          'Bluff one player. Two or more rarely all fold.',
          'All players checked the last street? Nobody showed strength. A bet of about half the pot (a stab) often wins.',
          'A bet of half the pot must work 1 time in 3 to pay for itself.',
        ],
        example: { board: ['Ac', '8d', '3s', 'Kh'], text: 'You raised before the flop, bet this flop and bet again on the K. The story is A-K or A-Q. It fits each step, so a pair of 8s folds.' },
        spots: [
          { kind: 'choice', ask: 'You only called before the flop, and checked the flop and the turn. The river is an ace. What does a big bet show?', options: [
            { label: 'A strong hand from the start', why: 'A strong hand bets earlier. The checks do not fit that story.' },
            { label: 'A hand that hit the ace, or a bluff', right: true, why: 'It is the only story that fits, and good players doubt it. A smaller pot and one player make it better.' },
          ] },
          { kind: 'hand', ask: 'You and the BB both checked the flop. The BB checks the turn. What do you do?', pos: 'BTN', hole: ['Qc', 'Jd'], board: ['8h', '4s', '2c', '8d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
            { do: 'folds', g: 'blue', why: 'Never fold when you can check for free.' },
            { do: 'bets 7', g: 'green', why: 'The best play. The BB checked twice, so the BB seldom has much. Half the pot wins here often.' },
            { do: 'checks', g: 'green', why: 'A free card is fine. But the BB showed weakness twice, and a bet of 7 can win 13 now.' },
          ] },
          { kind: 'hand', ask: 'Three players check to you. What do you do?', pos: 'BTN', hole: ['7d', '6d'], board: ['Kc', 'Qs', '3h'], acts: [['UTG calls', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB checks'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
            { do: 'checks', g: 'green', why: 'You have no pair and no draw against three players. Take the free card.' },
            { do: 'bets 6', g: 'red', why: 'All three must fold, and K-Q-3 gives many hands a pair. You also showed no strength before the flop.' },
          ] },
        ],
        tryIt: 'Bluff once, against one player, after you name the hand you show.',
      },
      {
        id: 'trap', title: 'Check, then raise', idea: 'With a very strong hand against a player who bets, check first and raise the bet.',
        points: [
          'This is a check-raise. It builds a bigger pot than a bet from you.',
          'It needs a player behind you who bets often, such as the raiser from before the flop.',
          'A check with a strong hand is a trap only when a bet comes. No bet came? Bet the next street yourself.',
          'When a quiet player check-raises you, believe it. One pair is often behind.',
        ],
        example: { hole: ['8s', '8d'], board: ['Kc', '8h', '3d'], text: 'The CO raised and you called in the BB. Check. The CO bets 5, and you raise to 15. A pair of kings has a hard time folding.' },
        spots: [
          { kind: 'hand', ask: 'You check three 8s and the CO bets. What do you do?', pos: 'BB', hole: ['8s', '8d'], board: ['Kc', '8h', '3d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6']], options: [
            { do: 'raises to 18', g: 'green', why: 'The best play. The CO may have a king and will pay. The pot grows for the turn and the river.' },
            { do: 'calls', g: 'green', why: 'A call keeps the trap hidden. The risk: the CO checks the turn and the pot stays small.' },
            { do: 'folds', g: 'blue', why: 'Only K-K is ahead of you here.' },
          ] },
          { kind: 'hand', ask: 'You trapped on the turn, but no bet came. It is the river, and the BB checks. What do you do?', pos: 'BTN', hole: ['Ah', '6h'], board: ['Kh', '9h', '4c', '2h', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
            { do: 'checks', g: 'blue', why: 'The best flush wins only 13 chips. A pair of kings would call a bet.' },
            { do: 'bets 8', g: 'green', why: 'This is the last chance to get paid. You have the best flush, and worse hands can call 8.' },
          ] },
          { kind: 'choice', ask: 'You bet top pair. A player who seldom raises checks, then raises you. What does it show most often?', options: [
            { label: 'Two pair or better', right: true, why: 'Quiet players raise with real hands. Fold one pair to a big raise from them.' },
            { label: 'A bluff', why: 'Some players do this as a bluff. A player who seldom raises is not one of them.' },
            { label: 'A weaker pair', why: 'A weaker pair calls or folds. A raise with it gets calls only from better hands.' },
          ] },
        ],
        tryIt: 'Hold two pair or better, with the raiser behind you? Check, and raise the bet.',
      },
    ],
  },
  {
    id: 'table', title: 'Your table', goal: 'Change your play for the people and the rules in the room.',
    lessons: [
      {
        id: 'players', title: 'Read the players', idea: 'Watch what a player does with most hands. Then do what that player handles worst.',
        points: [
          'Calls with almost all hands (a calling station): bet your good hands bigger, and do not bluff.',
          'Folds to most bets: bluff more, and believe a raise.',
          'Raises and bets all the time: check your strong hands and let that player bet.',
          'Wait for a few hands. One hand tells you little, and players change when they lose.',
        ],
        spots: [
          { kind: 'hand', ask: 'The BB calls almost every bet. It is the river, and the BB checks. What do you do?', pos: 'BTN', hole: ['Ac', '5c'], board: ['Kd', '9h', '7s', '3d', '2h'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
            { do: 'bets 8', g: 'red', why: 'A bluff needs a fold, and this player does not fold. You pay 8 chips to be called by a pair.' },
            { do: 'checks', g: 'green', why: 'A bluff does not work on a player who calls. Your ace can still win the showdown for free.' },
          ] },
          { kind: 'hand', ask: 'The same player. Now you have two pair on the river. What do you do?', pos: 'BTN', hole: ['Kc', '9c'], board: ['Kd', '9h', '7s', '3d', '2h'], read: { pos: 'BB', is: 'station' }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 12', 'BB calls'], ['BB checks']], options: [
            { do: 'checks', g: 'blue', why: 'This player calls with any pair. A check leaves chips behind.' },
            { do: 'bets 10', g: 'blue', why: 'A bet is right, but 10 into 49 is small for a player who calls anyway.' },
            { do: 'bets 36', g: 'green', why: 'About three quarters of the pot. A player who calls too much pays the full price.' },
          ] },
          { kind: 'choice', ask: 'A player folds to almost every bet. This time the player raises your bet. You have top pair. What now?', options: [
            { label: 'Raise again', why: 'Only hands that beat top pair stay in.' },
            { label: 'Fold to a big raise', right: true, why: 'A player who folds that often raises only with a very strong hand.' },
            { label: 'Call to the end, because the player may bluff', why: 'Some players bluff like this. This one showed the opposite all night.' },
          ] },
        ],
        tryIt: 'Pick one player. After ten hands, say in three words how that player plays.',
      },
      {
        id: 'allin', title: 'All-in', idea: 'All-in ends the choices. Call one with a hand that is ahead, not with a hope.',
        points: [
          'You can lose only as many chips as you have. With 20 chips you play for 20 from each other player.',
          'Chips you cannot match go to a side pot between the other players.',
          'Many chips all-in before the flop: most often a big pair or A-K.',
          'Few chips all-in: the player is short and takes more chances, so you can call with more hands.',
        ],
        spots: [
          { kind: 'choice', ask: 'You have 20 chips and go all-in. A player with 300 chips calls. How many chips can you lose?', options: [
            { label: '300', why: 'The other player can match only your 20.' },
            { label: '20', right: true, why: 'Your stack is the limit for both of you. The rest of the 300 stays with the other player.' },
          ] },
          { kind: 'hand', ask: 'UTG is all-in for 80 chips. What do you do?', pos: 'BTN', hole: ['Kd', 'Qs'], acts: [['UTG is all-in for 80', 'HJ folds', 'CO folds']], stacks: { UTG: 80, BTN: 200 }, options: [
            { do: 'calls', g: 'red', why: 'A-A, K-K, Q-Q, A-K and A-Q are all ahead of you, and it costs 80 chips.' },
            { do: 'folds', g: 'green', why: 'K-Q is good for a first raise and poor for a call of 80. Wait for a hand that is ahead.' },
          ] },
          { kind: 'hand', ask: 'A short player is all-in for 12. What do you do?', pos: 'BB', hole: ['Js', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO is all-in for 12', 'BTN folds', 'SB folds']], stacks: { CO: 12, BB: 200 }, options: [
            { do: 'folds', g: 'blue', why: 'Too careful. A player with 12 chips goes all-in with many worse hands.' },
            { do: 'calls', g: 'green', why: 'You add 10 for a pot of 25 after your call. J-J is ahead of most hands that a short player plays.' },
          ] },
        ],
        tryIt: 'Before you call an all-in, name two hands you beat that would play this way.',
      },
      {
        id: 'bounty', title: 'The 7-2 bounty', idea: '7-2 is the worst hand. With the bounty on, a win with it pays extra.',
        points: [
          'Each other player dealt in pays the bounty. With 6 players and 10 chips each, that is 50 chips.',
          'Under the Winning rule, 7-2 must win chips from the pot. So 7-2 plays as a bluff.',
          'Under the Revealed rule, the bounty pays when 7-2 is shown, win or lose. So go to the showdown for a low price.',
          'The other side: with the bounty on, a sudden raise can be 7-2. Call a little more often.',
          'No bounty in the game? Fold 7-2 in every seat.',
        ],
        example: { hole: ['7h', '2c'], text: 'Check the rule before the first hand. The host sets the win rule, the suits and the chips for each game.' },
        spots: [
          { kind: 'hand', ask: 'The bounty is on: 10 chips from each player when 7-2 wins the pot. All players before you fold. What do you do?', pos: 'CO', hole: ['7h', '2c'], bounty: { win: 'won', suited: false, amount: 10 }, acts: [['UTG folds', 'HJ folds']], options: [
            { do: 'raises to 6', g: 'green', why: 'You risk 6 to win 3 from the blinds and 50 from the bounty. Three folds are enough.' },
            { do: 'folds', g: 'blue', why: 'Safe, but the prize is 50 chips and only three players are left.' },
          ] },
          { kind: 'hand', ask: 'The same hand in a game with no bounty. What do you do?', pos: 'CO', hole: ['7h', '2c'], acts: [['UTG folds', 'HJ folds']], options: [
            { do: 'raises to 6', g: 'red', why: 'With no prize, 7-2 is the worst start in poker.' },
            { do: 'calls', g: 'blue', why: 'Two low cards, far apart, of two suits. Most flops give you nothing.' },
            { do: 'folds', g: 'green', why: 'No straight, no flush, and a pair of 7s at best.' },
          ] },
        ],
        tryIt: 'Ask the host for the bounty rule before the first hand.',
      },
    ],
  },
];

export const LESSONS: Lesson[] = LEVELS.flatMap((l) => l.lessons);
export const levelOf = (id: string) => LEVELS.find((l) => l.lessons.some((x) => x.id === id));
export const nextAfter = (id: string): Lesson | undefined => LESSONS[LESSONS.findIndex((l) => l.id === id) + 1];
