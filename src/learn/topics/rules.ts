/* Rules: how the game works, for a person who has never played. Standard rules, then house rules. */
import type { Lesson } from '../lessons';

export const RULES: Lesson[] = [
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
      { kind: 'choice', ask: 'You are in the SB. No player raised. What does a call cost?', sum: [['Your SB', 1], ['You add', 1]], options: [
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
      { kind: 'choice', ask: 'You sit directly to the left of the BB. What is your seat?', seats: ['UTG'], options: [
        { label: 'UTG', right: true, why: 'Under the gun is the first seat after the blinds. You act first before the flop.' },
        { label: 'CO', why: 'The CO is on the other side of the table, just before the button.' },
        { label: 'BTN', why: 'The button is two seats before the BB. The SB sits between them.' },
      ] },
      { kind: 'choice', ask: 'You have the button in this hand. Which seat do you have in the next hand?', seats: ['CO'], options: [
        { label: 'The SB', why: 'The button moves away from you to your left. You go the other way through the seats.' },
        { label: 'The CO', right: true, why: 'The button moves to the player on your left. You are now the seat just before it.' },
        { label: 'The button again', why: 'The button moves after each hand, so all players pay the blinds equally often.' },
      ] },
    ],
    tryIt: 'Say the name of your seat before each hand, until you know it at once.',
  },
  {
    id: 'sidepots', title: 'All-in and side pots', idea: 'You can always play for the chips you have. No bet is too big for you to stay in.',
    points: [
      'Not enough chips to call? Put in all you have and stay in. This is all-in.',
      'You can win from each player only as many chips as you put in.',
      'The rest goes into a side pot. Only the players who paid into it can win it.',
      'After an all-in you make no more choices. Your cards stay in to the showdown.',
    ],
    spots: [
      { kind: 'choice', ask: 'You have 30 chips. A player bets 50. What can you do?', sum: [['You can win', 30], ['They get back', 20]], options: [
        { label: 'Call with my 30, or fold', right: true, why: 'Your 30 chips play for the main pot. The other player gets the 20 that you cannot match back, if nobody else calls.' },
        { label: 'Only fold', why: 'A big bet cannot push you out. You can always call with what you have.' },
        { label: 'Take 20 more chips from my pocket', why: 'You play only with the chips on the table. Buy more after the hand.' },
      ] },
      { kind: 'choice', ask: 'You are all-in for 20. Two other players put in 60 each. How many chips can you win, your own included?', sum: [['Main pot', 60], ['Side pot', 80]], options: [
        { label: '140', why: 'This is the whole pot. You did not pay for all of it.' },
        { label: '60', right: true, why: 'Three times 20 is the main pot. The other 80 chips are a side pot between the two players.' },
        { label: '40', why: 'You also get your own 20 back: 3 x 20 = 60.' },
      ] },
    ],
    tryIt: 'When a player is all-in, say who plays for which pot.',
  },
  {
    id: 'tablerules', title: 'Chips and the table', idea: 'Chips stay on the table until you leave the game. What you can see is what you can lose.',
    points: [
      'You play only with the chips in front of you when the hand starts.',
      'Do not take chips off the table to keep a win. The other players must have a chance to win them back.',
      'Buy more chips between hands, never during one.',
      'Keep your big chips in front, where all players can see them.',
      'One player to a hand. Nobody tells you how to play your cards.',
    ],
    spots: [
      { kind: 'choice', ask: 'You win a big pot and want to put half of it in your pocket. Can you do that?', options: [
        { label: 'Yes, the chips are mine now', why: 'They are yours, but they stay in play. You can cash out all of them when you leave.' },
        { label: 'No, not while I play', right: true, why: 'Chips on the table stay on the table. This rule is the same almost everywhere.' },
        { label: 'Only the chips above my buy-in', why: 'No. The whole stack stays until you leave the game.' },
      ] },
      { kind: 'choice', ask: 'You have 40 chips and a very good hand. Can you buy 100 more now?', options: [
        { label: 'Yes, before the flop', why: 'The hand has started, so your stack is fixed.' },
        { label: 'No, only after this hand', right: true, why: 'More chips now would change what the other players can lose. Wait for the next hand.' },
        { label: 'Yes, but only to call', why: 'You can call with your 40 chips. This is an all-in.' },
      ] },
    ],
    tryIt: 'Before each hand, look at the stacks of the players near you.',
  },
  {
    id: 'house', title: 'Standard rules and house rules', idea: 'Some rules are the same at each table. Others belong to the host. Ask before the first hand.',
    points: [
      'Standard: which hand beats which, the order of the seats, and chips that stay on the table.',
      'Standard: a raise adds at least as much as the last bet or raise.',
      'House rule: the size of the blinds, the buy-in, and when you can buy again.',
      'House rule: extras such as a straddle, a 7-2 bounty, or a board that runs two times after an all-in.',
      'Not sure? Ask before you act. The host decides.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player bets 10. What is the smallest raise under the standard rule?', sum: [['The bet', 10], ['You add', 10], ['Your raise', 20]], options: [
        { label: 'Raise to 11', why: 'A raise adds at least the size of the last bet, not one chip.' },
        { label: 'Raise to 15', why: 'This adds only 5. The bet was 10.' },
        { label: 'Raise to 20', right: true, why: 'The bet is 10, so you add at least 10 more.' },
      ] },
      { kind: 'choice', ask: 'Which one is a house rule?', options: [
        { label: 'A flush beats a straight', why: 'This is the same at each table.' },
        { label: 'A bonus for a win with 7-2', right: true, why: 'A side prize that some tables use. The host sets it for each game.' },
        { label: 'The button moves after each hand', why: 'This is standard. It makes the blinds fair.' },
      ] },
    ],
    tryIt: 'Ask the host three things before the first hand: the blinds, the buy-in and the extras.',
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
];
