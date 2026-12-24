/* The lessons of Learn (owner, 23 Dec 2026: teach new players techniques and strategies step by step). Each lesson has one
   idea and a few points to remember. The page shows those first; the chart, the example, the questions and the thing to try
   at the next game open on a tap. No lesson is locked. Blinds are 1 and 2 chips all through.
   Hand answers carry the grade that the gameplay critique gives (src/learn/lessons.test.ts holds them together), so Learn
   and the report never disagree. Copy: CLAUDE.md, UI copy (short sentences, SB and BB, no contractions). */
import type { Card } from '../types';
import type { Spot } from './spots';

export type Figure = 'walk' | 'ranks' | 'table' | 'seats' | 'opens';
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
export interface Topic { id: string; title: string; icon: string; lessons: Lesson[] }

/** The five topics (owner, 24 Dec 2026). The order is the order to learn in: a lesson uses only what the ones before it teach. */
export const TOPICS: Topic[] = [
  {
    id: 'rules', title: 'Rules', icon: 'book',
    lessons: [
      {
        id: 'play', title: 'How to play', idea: 'Win the chips in the middle. Have the best hand at the end, or make all the other players give up.',
        points: [
          'Each player gets two cards. Only you see yours.',
          'Five shared cards come face up in the middle: three (the flop), then one (the turn), then one (the river). This is the board.',
          'Players bet before the flop and after each step. All chips bet go into the pot.',
          'At the end, the players still in show their cards (the showdown). The best five cards win the pot.',
        ],
        figure: 'walk',
        spots: [
          { kind: 'choice', ask: 'All the other players give up their cards. You have a weak hand. Who wins the pot?', options: [
            { label: 'You', right: true, why: 'You are the last player in, so you win. You do not have to show your cards.' },
            { label: 'The player with the best cards', why: 'Cards that a player gave up do not count any more.' },
            { label: 'Nobody. The chips stay for the next hand', why: 'Each pot has a winner. The last player in takes it.' },
          ] },
          { kind: 'choice', ask: 'All five shared cards are out. Which cards make your hand?', options: [
            { label: 'My two cards only', why: 'The shared cards belong to all players, so you can use them too.' },
            { label: 'The best five of my two and the five shared cards', right: true, why: 'You have seven cards to choose from. The best five count, and the other two do nothing.' },
            { label: 'My two cards and three shared cards, always', why: 'You can also use one of your cards, or none.' },
          ] },
          { kind: 'choice', ask: 'How many shared cards does the flop bring?', options: [
            { label: 'One', why: 'The turn and the river bring one card each. The flop is bigger.' },
            { label: 'Three', right: true, why: 'Three at the same time. Then one more on the turn, and one more on the river.' },
            { label: 'Five', why: 'Five is the full board, after the river.' },
          ] },
        ],
        tryIt: 'Watch one hand that you do not play. Name the flop, the turn and the river as they come.',
      },
      {
        id: 'streets', title: 'How a hand runs', idea: 'A hand has four rounds of betting. You can leave at each one.',
        points: [
          'Two players put in forced bets before the cards come. The small blind (SB) puts in 1 chip. The big blind (BB) puts in 2.',
          'These two jobs move one seat to the left after each hand.',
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
        id: 'names', title: 'Pairs, sets and trips', idea: 'Learn five short names, and you can follow the talk at the table.',
        points: [
          'Pocket pair: your own two cards are a pair, such as 8-8.',
          'Set: three of a kind with a pocket pair. You hold 8-8 and the board has an 8.',
          'Trips: three of a kind with a pair on the board. You hold one 8 and the board has 8-8.',
          'Top pair: one of your cards pairs the highest card on the board.',
          'Draw: you are one card short of a straight or a flush.',
        ],
        example: { hole: ['5s', '5h'], board: ['5d', 'Qc', '9s'], text: 'Three 5s, and two of them are in your hand: a set. The other players see only one 5, so a set is hard to see.' },
        spots: [
          { kind: 'choice', ask: 'What do you have?', hole: ['Ah', '7c'], board: ['7d', '7s', 'Kc'], options: [
            { label: 'A set', why: 'For a set, the pair is in your hand. Here the pair is on the board.' },
            { label: 'Trips', right: true, why: 'The board has two 7s and you hold the third one. The ace is your kicker.' },
            { label: 'Two pair', why: 'You have three 7s, which beats two pair.' },
          ] },
          { kind: 'choice', ask: 'What do you have?', hole: ['9s', '9h'], board: ['9d', 'Qs', '4c'], options: [
            { label: 'Trips', why: 'For trips, the pair is on the board. Here the pair is in your hand.' },
            { label: 'A full house', why: 'A full house also needs a pair next to the three 9s.' },
            { label: 'A set', right: true, why: 'A pocket pair, and a third 9 on the board. This is one of the best hands on this flop.' },
          ] },
          { kind: 'choice', ask: 'What do you have?', hole: ['Kd', 'Jd'], board: ['Kc', '8s', '4h'], options: [
            { label: 'Top pair', right: true, why: 'The K is the highest card on the board, and you hold another one.' },
            { label: 'A pocket pair', why: 'A pocket pair is in your own two cards. K and J are not a pair.' },
            { label: 'A draw', why: 'A draw is one card short of a straight or a flush. You have a made pair already.' },
          ] },
        ],
        tryIt: 'After each showdown, give the winning hand its short name.',
      },
      {
        id: 'seats', title: 'The seats', idea: 'Each seat has a name. The name tells you when you act.',
        points: [
          'The button (BTN) is the dealer seat. It moves one seat to the left after each hand.',
          'The two seats to its left are the small blind (SB) and the big blind (BB).',
          'Under the gun (UTG) is the seat after the BB. It acts first before the flop.',
          'The cutoff (CO) is just before the button. The hijack (HJ) is just before the CO.',
        ],
        figure: 'table',
        spots: [
          { kind: 'choice', ask: 'You sit directly to the left of the BB. What is your seat?', options: [
            { label: 'UTG', right: true, why: 'Under the gun is the first seat after the blinds. You act first before the flop.' },
            { label: 'CO', why: 'The CO is on the other side of the table, just before the button.' },
            { label: 'BTN', why: 'The button is two seats before the BB. The SB sits between them.' },
          ] },
          { kind: 'choice', ask: 'You have the button in this hand. Which seat do you have in the next hand?', options: [
            { label: 'The SB', why: 'The button moves away from you to your left. You go the other way through the seats.' },
            { label: 'The CO', right: true, why: 'The button moves to the player on your left. You are now the seat just before it.' },
            { label: 'The button again', why: 'The button moves after each hand, so all players pay the blinds equally often.' },
          ] },
        ],
        tryIt: 'Say the name of your seat before each hand, until you know it at once.',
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
      {
        id: 'manners', title: 'Good table habits', idea: 'Act in turn and say your amount out loud. A clear game is a fair game.',
        points: [
          'Wait for your turn. An early fold or call tells the players before you something for free.',
          'Say the action and the total before your chips move: "Raise to 12".',
          'Most tables hold you to what you say. If you say "call", you cannot raise.',
          'Do not talk about your cards after a fold, while other players are still in the hand.',
        ],
        spots: [
          { kind: 'choice', ask: 'The bet is 4 and you want to raise to 12. What is the clear way?', options: [
            { label: 'Say "raise to 12", then move the chips', right: true, why: 'All players know the action and the total at once. Nobody has to ask.' },
            { label: 'Put in 4, look around, then add 8', why: 'This is a string raise. The first 4 chips look like a call, and most tables hold you to that call.' },
            { label: 'Say "I call your 4, and I raise you 8"', why: 'The word "call" comes first, so it stands. Say "raise" first.' },
          ] },
          { kind: 'choice', ask: 'You folded a 7. The flop is 7-7-2 and two players are still in. What do you do?', options: [
            { label: 'Tell the table that you folded a 7', why: 'This changes the hand for both players. One of them now knows that a third 7 is less likely.' },
            { label: 'Say nothing until the hand ends', right: true, why: 'The hand belongs to the players in it. Tell your story after the showdown.' },
          ] },
          { kind: 'choice', ask: 'You are on the BTN with a bad hand. UTG is still thinking. When do you fold?', options: [
            { label: 'Now, to save time', why: 'UTG then knows that one player fewer is left. That helps UTG and hurts the players between you.' },
            { label: 'When the action comes to you', right: true, why: 'Each player decides with the same facts. Keep your cards on the table until your turn.' },
          ] },
        ],
        tryIt: 'Say each bet and raise as a total, before you touch your chips.',
      },
    ],
  },
  {
    id: 'basic', title: 'Basic strategy', icon: 'cards',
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
      {
        id: 'blinds', title: 'Play the blinds', idea: 'The BB gets a good price to call. The SB pays more and acts first, so it folds more.',
        points: [
          'In the BB, your 2 chips count. A raise to 6 costs you 4 more.',
          'In the SB, the same raise costs 5 more, and the BB can still raise behind you.',
          'After the flop, both blinds act before all the other players. That makes medium hands hard to play.',
          'No raise, and you are in the BB? You can check for free, or raise a strong hand.',
        ],
        example: { hole: ['9s', '7s'], text: 'You are in the SB and two players limp. One more chip lets you see a flop in a pot of 8. At this price, call.' },
        spots: [
          { kind: 'hand', ask: 'You are in the SB and the CO raises. What do you do?', pos: 'SB', hole: ['Kd', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds']], options: [
            { do: 'calls', g: 'red', why: 'You pay 5 for a pot of 14 after your call: 36%. You also act first on every later street.' },
            { do: 'folds', g: 'green', why: 'A-J, A-K and K-Q are all ahead of you, and the seat is bad. Lose 1 chip and wait.' },
          ] },
          { kind: 'hand', ask: 'The same cards and the same raise, but now you are in the BB. What do you do?', pos: 'BB', hole: ['Kd', 'Jc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds']], options: [
            { do: 'folds', g: 'blue', why: 'Too careful. You are the last to act, so your call buys the flop for sure.' },
            { do: 'calls', g: 'green', why: 'You pay 4 for a pot of 13 after your call: 31%. The price is lower, and no player can raise behind you.' },
          ] },
          { kind: 'hand', ask: 'Two players limp and the SB folds. What do you do?', pos: 'BB', hole: ['As', 'Qd'], acts: [['UTG calls', 'HJ calls', 'CO folds', 'BTN folds', 'SB folds']], options: [
            { do: 'raises to 10', g: 'green', why: 'The best play. A-Q is ahead of hands that limp, so make them pay. 3 BB plus 1 BB for each limper is 10.' },
            { do: 'checks', g: 'green', why: 'A free flop is fine and hides your hand. A raise wins more, because you are ahead now.' },
            { do: 'raises to 4', g: 'blue', why: 'Too small. Both limpers call 2 more chips with all their hands.' },
          ] },
        ],
        tryIt: 'In each blind, say how many more chips the call costs you. Then look at your cards.',
      },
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
        example: { hole: ['Ac', 'Js'], board: ['Jd', '9d', '4c'], text: 'The pot is 13. Bet 8. A worse jack, a 9 and a flush draw can all call, and each one is behind you.' },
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
        id: 'letgo', title: 'Let it go', idea: 'A fold saves chips. The chips in the pot are not yours any more.',
        points: [
          'A weak pair against a big bet: fold. It beats only bluffs.',
          'A-K that misses the flop is only a high card. Fold it to a bet from a crowd.',
          'Do not call because you have put chips in. Look only at the price now and your chance now.',
        ],
        example: { hole: ['9c', '9s'], board: ['Ah', 'Kd', '4s'], text: 'Before the flop, 9-9 was good. Now every A and every K beats it, and only the two other 9s can help you. The hand changed, so the plan changes.' },
        spots: [
          { kind: 'hand', ask: 'The CO bets 10 into a pot of 15. What do you do?', pos: 'BTN', hole: ['8s', '8d'], board: ['Kc', 'Qh', '5d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 10']], options: [
            { do: 'folds', g: 'green', why: 'The board fits the hands that raise: A-K, A-Q, K-Q. Only the two other 8s can help you. Save the 10 chips.' },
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
    id: 'math', title: 'Math', icon: 'sigma',
    lessons: [
      {
        id: 'price', title: 'Count your outs', idea: 'Compare your chance to hit with the price of the call.',
        points: [
          'Outs are the cards that complete your hand. A flush draw has 9. A straight draw open on both ends has 8.',
          'Your chance on the next card: outs x 2, as a percentage. A flush draw: 9 x 2 = 18%.',
          'The price: your call, divided by the pot after your call. Call 5 to win 25: 5 / 30 = 17%.',
          'Chance about equal to the price, or higher? Call. Much lower? Fold.',
        ],
        example: { hole: ['6s', '5s'], board: ['Ks', '9s', '3d'], text: '13 spades in the deck, and you see 4 of them. 9 are left, so you have 9 outs: about 18% on the next card.' },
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
        id: 'stacks', title: 'Few chips or many', idea: 'Count your stack in BB. It tells you which hands to play and how.',
        points: [
          'Stack in BB: your chips divided by the BB. 40 chips is 20 BB.',
          'You can win or lose only the smaller of two stacks. This is the effective stack.',
          'About 5 BB or less: go all-in or fold. After a raise to 6, you have too little left to fold.',
          'Many chips on both sides: pairs and suited cards gain, because one big hand can win a whole stack.',
        ],
        example: { hole: ['6h', '6d'], text: 'You are on the BTN with 8 chips, which is 4 BB, and all players fold to you. An all-in now can win the blinds, and it leaves you no hard choice on the flop.' },
        spots: [
          { kind: 'choice', ask: 'You have 200 chips. The only other player in the hand has 30. What is the most you can lose?', options: [
            { label: '200', why: 'The other player can match only 30 of your chips.' },
            { label: '30', right: true, why: 'The smaller stack sets the limit. Play this hand as if you both have 30 chips, which is 15 BB.' },
            { label: '230', why: 'You cannot lose more than you have, and here the limit is lower still.' },
          ] },
          { kind: 'hand', ask: 'You have 8 chips left. All players before you fold. What do you do?', pos: 'CO', hole: ['Ah', 'Td'], acts: [['UTG folds', 'HJ folds']], stacks: { CO: 8, BTN: 200, SB: 200, BB: 200 }, options: [
            { do: 'is all-in for 8', g: 'green', why: 'Strong enough for 4 BB. You win 3 chips when they fold, and you see all five cards when they call.' },
            { do: 'calls', g: 'blue', why: 'A limp costs a quarter of your stack and cannot win the blinds.' },
            { do: 'folds', g: 'blue', why: 'Too careful. The blinds take 3 chips each round, and A-10 is better than most hands you will see.' },
          ] },
          { kind: 'hand', ask: 'You have 8 chips left. All players before you fold. What do you do with this hand?', pos: 'CO', hole: ['Jh', '4d'], acts: [['UTG folds', 'HJ folds']], stacks: { CO: 8, BTN: 200, SB: 200, BB: 200 }, options: [
            { do: 'is all-in for 8', g: 'red', why: 'Few chips do not make a weak hand good. A player who calls is most often ahead of J-4.' },
            { do: 'folds', g: 'green', why: 'You can wait a few hands for an ace, a pair or two high cards.' },
          ] },
        ],
        tryIt: 'At the start of each hour, count your stack in BB.',
      },
      {
        id: 'straddle', title: 'When a player straddles', idea: 'A straddle doubles the price of the hand. Your chips are now worth half as many bets.',
        points: [
          'A straddle is a raise made blind, before the cards. With a BB of 2, the usual straddle is 4.',
          'To call now costs 4, and your first raise is 3 times the straddle: 12.',
          'The player who straddles acts again later, and has not seen the cards. That hand is random.',
          'Play fewer weak hands. Each mistake costs twice as much.',
        ],
        example: { hole: ['As', 'Tc'], text: 'UTG straddles to 4 and all players fold to you on the BTN. Raise to 12. You are ahead of most random hands, and 7 chips are in the pot already.' },
        spots: [
          { kind: 'choice', ask: 'UTG straddles to 4. You are next and have no chips in. What does a call cost?', options: [
            { label: '2 chips', why: 'The BB is 2, but the straddle is a raise on top of it.' },
            { label: '4 chips', right: true, why: 'The straddle is the bet to match now. The flop costs twice as much as in a usual hand.' },
            { label: '6 chips', why: 'You match the highest bet. You do not add the BB to it.' },
          ] },
          { kind: 'choice', ask: 'UTG straddles to 4 and you have A-K. What is a good first raise?', options: [
            { label: 'Raise to 6', why: 'The usual 6 is only 2 more than the straddle. All players get a good price to call.' },
            { label: 'Raise to 12', right: true, why: '3 times the straddle is the same rule as 3 times the BB.' },
            { label: 'Call 4', why: 'A call lets the other players in, and the straddler can check for free.' },
          ] },
          { kind: 'choice', ask: 'You have 100 chips. With a BB of 2, that is 50 BB. How many straddles of 4 is it?', options: [
            { label: '50', why: 'Your chips did not change, but the price of a hand did.' },
            { label: '25', right: true, why: '100 / 4 = 25. You now play with a shorter stack, so big pairs and high cards gain.' },
            { label: '100', why: 'This is your stack in chips. Divide it by the straddle: 100 / 4.' },
          ] },
        ],
        tryIt: 'When a player straddles, say the new raise size to yourself: 3 times the straddle.',
      },
      {
        id: 'lastcall', title: 'The last call', idea: 'On the river no card is left to come. Call when you win often enough for the price.',
        points: [
          'A bet of a quarter of the pot: you must win 1 time in 6. Half of the pot: 1 time in 4. The full pot: 1 time in 3.',
          'A medium pair beats a bluff and little more. Ask if this player has a hand that missed.',
          'Look for draws that missed. If there are none, a bluff is less likely.',
          'Small bet: call with a pair. Big bet: fold a medium pair at most home tables, where big river bets are seldom bluffs.',
        ],
        example: { board: ['Qh', 'Td', '6h', '5c', '2s'], text: 'The hearts on the flop did not become a flush. A player with two hearts has nothing now, and can win only with a bet.' },
        spots: [
          { kind: 'choice', ask: 'The pot is 20 and a player bets 10 on the river. How often must you win for a call to pay for itself?', options: [
            { label: '1 time in 2', why: 'You pay 10 to win 30, so you can lose more often than you win.' },
            { label: '1 time in 3', why: 'Count your own call too: 10 / (20 + 10 + 10).' },
            { label: '1 time in 4', right: true, why: 'You pay 10 for a pot of 40 after your call: 25%. Lose three times and win once, and you are level.' },
          ] },
          { kind: 'hand', ask: 'It is the river, and the BB makes a small bet. What do you do?', pos: 'BTN', hole: ['Ts', '9s'], board: ['Qh', 'Td', '6h', '5c', '2s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB bets 4']], options: [
            { do: 'calls', g: 'green', why: 'You pay 4 for a pot of 21 after your call: 19%. The hearts missed, so a bluff is possible.' },
            { do: 'raises to 12', g: 'blue', why: 'A bluff folds and a queen calls. A raise wins nothing more from the hands you beat.' },
            { do: 'folds', g: 'blue', why: 'Too careful. You need to win only about 1 time in 5.' },
          ] },
          { kind: 'hand', ask: 'The same hand, but the BB bets the size of the pot. What do you do?', pos: 'BTN', hole: ['Ts', '9s'], board: ['Qh', 'Td', '6h', '5c', '2s'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB bets 13']], options: [
            { do: 'calls', g: 'red', why: 'You pay 13 for a pot of 39 after your call: 33%. A big bet shows a queen or better more often than a missed draw.' },
            { do: 'folds', g: 'green', why: 'The cards are the same, but the price is not. A pair of 10s beats only a bluff here.' },
          ] },
        ],
        tryIt: 'On the river, say "1 time in 3" or "1 time in 4" before you call.',
      },
    ],
  },
  {
    id: 'advanced', title: 'Advanced strategy', icon: 'bolt',
    lessons: [
      {
        id: 'reraised', title: 'When they raise back', idea: 'You raise and a player raises again. Now only your best hands go on.',
        points: [
          'A re-raise shows a stronger hand than a first raise. At most home tables it is seldom a bluff.',
          'With Q-Q, K-K, A-A and A-K, raise again or call.',
          'Fold A-10 and K-J of two suits. They were good for a first raise, not for this price.',
          'The 6 chips you put in are part of the pot now. They are not a reason to call.',
        ],
        example: { hole: ['Kh', 'Jd'], text: 'You raise to 6 and the BTN raises to 18. The BTN often holds A-K, A-Q or a big pair. A king on the flop can cost you more chips. Fold.' },
        spots: [
          { kind: 'hand', ask: 'You raise and the BTN raises again. What do you do?', pos: 'CO', hole: ['As', 'Td'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']], options: [
            { do: 'calls', g: 'red', why: 'You pay 12 for a pot of 39 after your call: 31%. The better aces are ahead of you, and the BTN acts after you.' },
            { do: 'folds', g: 'green', why: 'A good raise and a good fold. You lose 6 chips and keep the rest for a better hand.' },
          ] },
          { kind: 'hand', ask: 'The same re-raise, with a big pair. What do you do?', pos: 'CO', hole: ['Qs', 'Qh'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']], options: [
            { do: 'raises to 30', g: 'blue', why: 'A raise is right, but this is the minimum, and few hands fold to 12 chips more. About 2.5 times the re-raise is a good size.' },
            { do: 'raises to 45', g: 'green', why: 'The best play. Only K-K and A-A are ahead of you, and smaller pairs and A-Q can still pay.' },
            { do: 'calls', g: 'green', why: 'A call is fine and keeps the pot smaller. Take care when an ace or a king comes.' },
            { do: 'folds', g: 'blue', why: 'Too careful. Of all starting hands, only A-A and K-K are ahead of you.' },
          ] },
          { kind: 'hand', ask: 'UTG raises and the HJ raises again. What do you do?', pos: 'BTN', hole: ['Ah', 'Jc'], acts: [['UTG raises to 6', 'HJ raises to 18', 'CO folds']], options: [
            { do: 'calls', g: 'red', why: 'Two players show strong hands, and UTG can raise once more. A-J is behind A-K, A-Q and every big pair.' },
            { do: 'folds', g: 'green', why: 'One raise is a warning and two are an alarm. You have no chips in, so the fold is free.' },
          ] },
        ],
        tryIt: 'Before you raise, decide what you do when a player raises back.',
      },
      {
        id: 'steal', title: 'Steal the blinds', idea: 'When all players fold to you in a late seat, a raise can win 3 chips with no flop.',
        points: [
          'Steal from the CO, the BTN or the SB. Few players are left who can hold a strong hand.',
          'Use your usual raise, 3 BB. A different size gives the steal away.',
          'Pick hands that can still win after a call: an ace, a king with a card of its suit, cards close together.',
          'Do not steal from a player in the blinds who calls everything.',
        ],
        example: { hole: ['Ts', '8s'], text: 'You are on the BTN and all players fold to you. Raise to 6. If a blind calls, you act last and your cards can make a straight or a flush.' },
        spots: [
          { kind: 'choice', ask: 'You raise to 6 to win the 3 chips in the blinds. How often must both players fold for the raise to pay for itself?', options: [
            { label: '1 time in 3', why: 'You risk 6 to win 3. You risk more than you win, so you need folds more than half of the time.' },
            { label: '2 times in 3', right: true, why: '6 / (6 + 3) = 67%. A hand that can win after a call needs fewer folds, so choose your steals well.' },
            { label: 'Every time', why: 'Some raises can fail. Two wins of 3 chips pay for one loss of 6.' },
          ] },
          { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'BTN', hole: ['Kh', '9h'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
            { do: 'calls', g: 'blue', why: 'A limp cannot win the blinds, and the BB sees the flop for free.' },
            { do: 'raises to 6', g: 'green', why: 'A good steal. Two players are left, you act last after the flop, and K-9 of one suit can still win.' },
            { do: 'folds', g: 'blue', why: 'Too careful for the best seat at the table.' },
          ] },
          { kind: 'hand', ask: 'The same seat, and all players fold again. What do you do?', pos: 'BTN', hole: ['9h', '5c'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
            { do: 'raises to 6', g: 'red', why: 'When a blind calls, you have two low cards far apart. The seat is good, but the hand gives no help.' },
            { do: 'folds', g: 'green', why: 'A good seat does not make every hand good. The next steal comes soon.' },
          ] },
        ],
        tryIt: 'On the BTN, when all players fold to you, look for a reason to raise first.',
      },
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
        example: { hole: ['Jd', 'Td'], board: ['9d', '8s', '3d'], text: 'Nine diamonds, plus three queens and three 7s of other suits: 15 outs. You hit on the next card about 1 time in 3.' },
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
        example: { hole: ['5c', '5d'], board: ['Ac', '5h', '9s'], text: 'The CO raised and you called in the BB. Check. The CO bets 5, and you raise to 15. A pair of aces has a hard time folding.' },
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
      {
        id: 'second', title: 'Bet again or stop', idea: 'A call on the flop is not the end. Decide on the turn: a second bet, or a check.',
        points: [
          'Each called bet makes the pot grow fast. Count the pot again before you bet the turn.',
          'With top pair or better, bet again. About half of the new pot is a good size.',
          'With a bluff, bet again only when the new card fits your story, such as an ace or a king.',
          'A card that helps the caller is a good card to stop on.',
        ],
        example: { hole: ['Ah', 'Qd'], board: ['Qc', '7h', '3d', '2s'], text: 'You bet the flop and the BB called. The 2 changes little. You still have top pair, so bet again.' },
        spots: [
          { kind: 'choice', ask: 'The pot is 13 on the flop. You bet 5 and one player calls. How big is the pot on the turn?', options: [
            { label: '18', why: 'Your 5 chips are in the pot, and the call adds 5 more.' },
            { label: '23', right: true, why: '13 + 5 + 5 = 23. A bet of 5 is now small, so half of the pot is about 12.' },
            { label: '26', why: 'The pot does not double. It grows by your bet and by the call.' },
          ] },
          { kind: 'hand', ask: 'The BB called your flop bet and checks the turn. What do you do?', pos: 'CO', hole: ['Kd', 'Qs'], board: ['Kc', '8h', '3d', '5s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks']], options: [
            { do: 'checks', g: 'blue', why: 'Too passive. A worse king, a pair of 8s and 7-6 all call a bet now.' },
            { do: 'bets 3', g: 'blue', why: 'Too small. The pot is 23, so 3 chips is almost a free card.' },
            { do: 'bets 12', g: 'green', why: 'About half of the pot. Worse hands call, and draws must pay for the river.' },
          ] },
          { kind: 'choice', ask: 'You raised with Q-J, bet this flop and got one call. Which turn card is best for a second bluff?', hole: ['Qs', 'Jd'], board: ['Kh', '8c', '7d'], options: [
            { label: 'An ace', right: true, why: 'Your raise and your bet both fit A-K or A-Q. A pair of 8s does not like this card.' },
            { label: 'An 8', why: 'Many players who call here have an 8. They now have three of a kind.' },
            { label: 'A 6', why: 'It fits the caller. 10-9 and 5-4 now have a straight, and many other hands have a draw.' },
          ] },
        ],
        tryIt: 'When a player calls your flop bet, say the new pot size before the turn card comes.',
      },
      {
        id: 'control', title: 'Keep the pot small', idea: 'A medium hand wants a cheap showdown. Big pots are for strong hands.',
        points: [
          'This is pot control. A pair below the top card can win a small pot and seldom wins a big one.',
          'Check one street, or call one small bet.',
          'Do not raise with a medium hand. Worse hands fold and better hands stay.',
          'The turn is a good street to check when you act last: you see the river for free.',
        ],
        example: { hole: ['Js', 'Ts'], board: ['Ac', 'Jd', '5h'], text: 'A pair of jacks beats draws and small pairs, and loses to each ace. Play for one or two small bets, not for all your chips.' },
        spots: [
          { kind: 'choice', ask: 'The pot is 10. A player bets the full pot on the flop, the turn and the river, and you call each time. How big is the pot at the end?', options: [
            { label: '40', why: 'Each bet is as big as the new pot, so the bets grow: 10, then 30, then 90.' },
            { label: '90', why: 'This is the pot after two streets. The river bet is still to come.' },
            { label: '270', right: true, why: 'Each street makes the pot 3 times as big: 10, 30, 90, 270. One street with no bet stops it at 90.' },
          ] },
          { kind: 'hand', ask: 'The CO makes a small bet. What do you do?', pos: 'BTN', hole: ['9s', '8s'], board: ['Kd', '9c', '4h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5']], options: [
            { do: 'raises to 15', g: 'blue', why: 'A king does not fold, and the hands you beat do. You make a big pot with a medium hand.' },
            { do: 'calls', g: 'green', why: 'You pay 5 for a pot of 25 after your call: 20%. The CO bets many hands that missed, and the pot stays small.' },
            { do: 'folds', g: 'blue', why: 'Too careful. The price is low, and your pair beats every bluff.' },
          ] },
          { kind: 'hand', ask: 'No player bet the flop or the turn. It is the river, and the BB checks. What do you do?', pos: 'CO', hole: ['Ts', 'Th'], board: ['Qd', '7c', '4s', '2h', 'Kc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO checks'], ['BB checks']], options: [
            { do: 'bets 8', g: 'blue', why: 'A king or a queen calls and beats you. A pair of 7s or 4s often folds.' },
            { do: 'checks', g: 'green', why: 'The plan worked: a cheap showdown. Your 10s beat every pair below them.' },
          ] },
        ],
        tryIt: 'With a medium pair, decide on the flop how many bets you will call.',
      },
      {
        id: 'scare', title: 'A scary card comes', idea: 'One new card can change who is ahead. Ask which hands it helps, then choose again.',
        points: [
          'Scary cards: an ace or a king above your pair, a third card of one suit, a card that pairs the board.',
          'Your pair is now below the top card? It is a medium hand. Fold it to a big bet.',
          'Two pair or three of a kind is still strong. Bet it, because one card seldom helps every player.',
          'Watch who gets active. A quiet player who bets after a scary card often has it.',
        ],
        example: { hole: ['Qs', 'Qh'], board: ['Jd', '6c', '3s', 'Kc'], text: 'On the flop, Q-Q was an overpair. The king makes it a medium hand. A-K and K-10 were behind and are now ahead.' },
        spots: [
          { kind: 'hand', ask: 'Both players checked the flop. An ace comes, and the CO bets the size of the pot. What do you do?', pos: 'BTN', hole: ['Js', 'Jh'], board: ['Td', '6c', '3s', 'Ac'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN checks'], ['CO bets 15']], options: [
            { do: 'calls', g: 'red', why: 'You pay 15 for a pot of 45 after your call: 33%. The ace fits the raise of the CO, and only 2 jacks help you.' },
            { do: 'folds', g: 'green', why: 'J-J was good, and the ace changed the hand. A big bet on this card most often has an ace.' },
          ] },
          { kind: 'hand', ask: 'The turn is a third heart, and the BB checks. What do you do with three 9s?', pos: 'CO', hole: ['9s', '9d'], board: ['Kh', '9h', '4c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 8', 'BB calls'], ['BB checks']], options: [
            { do: 'checks', g: 'blue', why: 'Too careful. A king or one heart in the hand still pays you, and a check gives a free card.' },
            { do: 'bets 18', g: 'green', why: 'Few hands beat you now, and most of them are flushes. Against a flush, about 10 cards still give you a full house or better.' },
            { do: 'bets 4', g: 'blue', why: 'Too small for a pot of 29. A player with one heart pays almost nothing to see the river.' },
          ] },
          { kind: 'choice', ask: 'The turn pairs the 8. Which player likes this card most?', board: ['Qh', '8h', '5c', '8s'], options: [
            { label: 'A player with a queen', why: 'A queen still beats smaller pairs, but it now loses to each 8.' },
            { label: 'A player with an 8', right: true, why: 'A pair of 8s became three 8s. When a player who only called now bets big, think of this hand.' },
            { label: 'A player with two hearts', why: 'The flush did not come. A flush can also lose now, because a full house is possible.' },
          ] },
        ],
        tryIt: 'When the turn card comes, name one hand that it helps before you act.',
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
  {
    id: 'people', title: 'Playing people', icon: 'person',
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
        id: 'crowd', title: 'Play a crowd', idea: 'With four or more players in, the best hand at the end is stronger. Bluff less and draw to the best.',
        points: [
          'Home games often have big pots with many players. One pair wins less often there.',
          'Suited aces, pairs and connected suited cards gain. They can make hands that beat everybody.',
          'Top pair or an overpair is still a bet. Make it a half to three quarters of the pot, so draws pay.',
          'Do not bluff a crowd. One of them has something.',
        ],
        example: { hole: ['5s', '5d'], text: 'Three players limp and you are on the BTN. A call costs 2 chips. A third 5 comes on about 1 flop in 8, and then three or more players can pay you.' },
        spots: [
          { kind: 'choice', ask: 'Five players will see the flop. Which hand gains most from the crowd?', options: [
            { label: 'K-J of two suits', why: 'It most often makes one pair. Against four players, one pair is often not enough.' },
            { label: 'A-5 of one suit', right: true, why: 'It can make the highest flush. Players with a lower flush pay you a lot.' },
            { label: 'A-9 of two suits', why: 'With five players in, another ace is more likely, and your kicker is weak.' },
          ] },
          { kind: 'hand', ask: 'Four players see the flop, and all check to you. What do you do?', pos: 'CO', hole: ['Qs', 'Qd'], board: ['Jh', '7h', '4c'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
            { do: 'bets 6', g: 'blue', why: 'Too small. The pot is 41, so three players get a cheap card, and many cards can beat you.' },
            { do: 'bets 24', g: 'green', why: 'The best play. A jack and a heart draw both call, and you are ahead of them now.' },
            { do: 'checks', g: 'green', why: 'Fine against three players, but it gives a free card. A bet wins more.' },
          ] },
          { kind: 'hand', ask: 'Three players limp. What do you do?', pos: 'BTN', hole: ['7h', '6h'], acts: [['UTG calls', 'HJ calls', 'CO calls']], options: [
            { do: 'folds', g: 'blue', why: 'Too careful. You pay 2 for a pot of 11 after your call, and you act last.' },
            { do: 'calls', g: 'green', why: 'A cheap flop in the best seat, with a hand that can beat a crowd. If it misses, let it go.' },
          ] },
        ],
        tryIt: 'On each flop, count the players still in. Four or more? Do not bluff.',
      },
      {
        id: 'fewer', title: 'Fewer players', idea: 'With fewer players, fewer strong hands are out. Play more hands and raise more.',
        points: [
          'Count the players who act after you. The name of the seat matters less.',
          'With 4 players, UTG has 3 players behind it. That is the same as the CO with 6 players.',
          'The blinds come round faster. With 4 players you pay 3 chips in every 4 hands.',
          'With 2 players (heads-up), the BTN pays the SB. It acts first before the flop and last after it.',
        ],
        example: { hole: ['Kh', '9h'], text: 'With 6 players, fold this hand from UTG. With 4 players, raise it. The cards are the same, but two players fewer can beat you.' },
        spots: [
          { kind: 'hand', ask: 'Only 4 players are at the table, and you are first to act. What do you do?', seats: 4, pos: 'UTG', hole: ['Ad', '9c'], acts: [[]], options: [
            { do: 'folds', g: 'blue', why: 'Too careful for 4 players. This fold is right with 6.' },
            { do: 'raises to 6', g: 'green', why: 'Three players are left, as from the CO at a full table. A-9 is ahead of most hands they hold.' },
            { do: 'calls', g: 'blue', why: 'A limp cannot win the blinds. With few players, the first raise often wins them.' },
          ] },
          { kind: 'hand', ask: '4 players are at the table, and the BTN raises. What do you do?', seats: 4, pos: 'BB', hole: ['Qh', 'Tc'], acts: [['UTG folds', 'BTN raises to 6', 'SB folds']], options: [
            { do: 'calls', g: 'green', why: 'You pay 4 for a pot of 13 after your call: 31%. The BTN raises many hands here, and yours can make a good pair or a straight.' },
            { do: 'folds', g: 'blue', why: 'Too careful. With few players you are in the BB often, and each fold costs 2 chips.' },
          ] },
          { kind: 'choice', ask: 'Two players are left at the table. Who acts first on the flop?', options: [
            { label: 'The BTN', why: 'The BTN acts first before the flop only. After the flop it acts last, as always.' },
            { label: 'The BB', right: true, why: 'After the flop the BTN acts last. So the BTN is the better seat, also with two players.' },
          ] },
        ],
        tryIt: 'When a player leaves the table, play a few more hands than before.',
      },
      {
        id: 'head', title: 'Keep a clear head', idea: 'You control your choices, not the cards. Judge the choice, not the result.',
        points: [
          'A good choice can lose. A-A loses to K-K about 1 time in 5.',
          'To play worse because you are angry has a name: tilt. The signs are more hands, bigger bets and less thinking.',
          'After a big loss, sit out for two or three hands. Stand up and drink some water.',
          'Set your limit for the night before the first hand, and keep it.',
        ],
        spots: [
          { kind: 'choice', ask: 'You go all-in with A-A. A player calls with K-K and hits a king. What was your mistake?', options: [
            { label: 'I went all-in too early', why: 'You want all the chips in with A-A. No starting hand is better.' },
            { label: 'Nothing', right: true, why: 'You win this about 4 times in 5. Play it the same way next time.' },
            { label: 'I did not see that K-K was lucky tonight', why: 'The cards do not remember the last hand. Each deal is new.' },
          ] },
          { kind: 'hand', ask: 'You lost a big pot in the last hand and want the chips back. What do you do?', pos: 'HJ', hole: ['Kc', '5d'], acts: [['UTG folds']], options: [
            { do: 'raises to 20', g: 'red', why: 'This is tilt. The hand is weak, and the big size puts more chips at risk.' },
            { do: 'calls', g: 'blue', why: 'It looks cheap, but you enter with a weak hand because of the last one.' },
            { do: 'folds', g: 'green', why: 'You fold K-5 on a good night, so fold it now. The last hand is over.' },
          ] },
          { kind: 'choice', ask: 'When is the best time to decide how much you can lose in one night?', options: [
            { label: 'After the first big loss', why: 'This is the hardest time to think clearly.' },
            { label: 'Before the first hand', right: true, why: 'You are calm and have no chips to win back. Tell a friend your limit, and it is easier to keep.' },
            { label: 'When the other players rebuy', why: 'Their limit is not yours. Choose an amount that you can lose with no worry.' },
          ] },
        ],
        tryIt: 'After each big pot, won or lost, take one slow breath before you look at your next cards.',
      },
    ],
  },
];

export const LESSONS: Lesson[] = TOPICS.flatMap((t) => t.lessons);
export const topicOf = (id: string) => TOPICS.find((t) => t.lessons.some((l) => l.id === id));
export const nextAfter = (id: string): Lesson | undefined => LESSONS[LESSONS.findIndex((l) => l.id === id) + 1];
