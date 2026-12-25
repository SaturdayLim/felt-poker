/* Rules: how the game works, for a person who has never played. Standard rules, then house rules. */
import type { Lesson } from '../lessons';

export const RULES: Lesson[] = [
  {
    id: 'play', part: 'The game', title: 'How to play', idea: 'Win the chips in the middle. Have the best hand at the end, or make all the other players give up.',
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
    id: 'streets', part: 'The game', title: 'How a hand runs', idea: 'A hand has four rounds of betting. You can leave at each one.',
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
    id: 'hands', part: 'The game', title: 'What beats what', idea: 'The best five cards win, out of your two and the five on the board.',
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
    id: 'five', part: 'The game', since: '1.27.0', title: 'Find the best five', idea: 'You have seven cards, and only five count. The other two never break a tie.',
    points: [
      'Three pairs? Only the best two count. The fifth card is the highest card left.',
      'The ace is high or low in a straight: 10-J-Q-K-A, or A-2-3-4-5. It cannot sit in the middle: Q-K-A-2-3 is nothing.',
      'All suits are equal. A flush in spades does not beat a flush in hearts.',
      'Two flushes? Compare the highest card, then the next one, down to the fifth.',
      'The same five values on both sides is a split pot.',
    ],
    example: { hole: ['6s', '6d'], board: ['Qh', 'Qc', '9d', '9s', 'Ah'], text: 'You have three pairs: queens, 9s and 6s. The best five are Q-Q-9-9-A. Your 6s do not count, so you play the board.' },
    spots: [
      { kind: 'showdown', ask: 'Which hand wins?', board: ['Ks', 'Kd', '8h', '8c', '4s'], a: ['5h', '5d'], b: ['Qc', '2d'], why: 'Hand 1 has three pairs, but only two count: K-K-8-8 with a 5. Hand 2 has the same two pair with a queen, and the queen is higher.' },
      { kind: 'showdown', ask: 'Which hand wins?', board: ['5d', '4s', '3c', 'Kh', '9s'], a: ['Ah', '2h'], b: ['Kd', 'Kc'], why: 'The ace counts as 1 here: Hand 1 has A-2-3-4-5, the lowest straight. Each straight beats three kings.' },
      { kind: 'showdown', ask: 'Which hand wins?', board: ['Ac', 'Ad', 'Qs', 'Jh', '9c'], a: ['Kh', '4s'], b: ['Kd', '7s'], why: 'Both players have A-A-K-Q-J. The 4 and the 7 are the sixth and seventh cards, so they do not count.' },
    ],
    tryIt: 'At a close showdown, point at the five cards that count on each side.',
  },
  {
    id: 'names', part: 'The game', title: 'Pairs, sets and trips', idea: 'Learn five short names, and you can follow the talk at the table.',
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
    id: 'seats', part: 'The game', title: 'The seats', idea: 'Each seat has a name. The name tells you when you act.',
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
    id: 'slang', part: 'The game', since: '1.27.0', title: 'Words you will hear', idea: 'Players use short words for common things. Learn six, and you can follow the table.',
    points: [
      'The nuts: the best hand that is possible on this board.',
      'Gutshot: a straight draw with one gap in the middle. Only one value completes it.',
      'Overcard: a card higher than your pair, or higher than each card on the board.',
      'Muck: to give your cards back face down. They are then out of the hand.',
      'Bad beat: a hand that was far ahead loses to a lucky card.',
      'Cooler: two very strong hands meet, and the loser made no mistake.',
    ],
    example: { hole: ['9h', '8d'], board: ['Qs', 'Jd', '3c'], text: 'You have a gutshot. Only a 10 gives you a straight: 8-9-10-J-Q.' },
    spots: [
      { kind: 'choice', ask: 'What do you have?', hole: ['Ac', 'Jc'], board: ['Kc', '9c', '4c', '7d', '2s'], options: [
        { label: 'A gutshot', why: 'A gutshot is a draw. All five shared cards are out, so no draw is left.' },
        { label: 'The nuts', right: true, why: 'You have a flush with the ace. This board has no pair and no straight flush, so no hand beats it.' },
        { label: 'A cooler', why: 'A cooler is two very strong hands that meet. It is not the name of one hand.' },
      ] },
      { kind: 'choice', ask: 'Which card completes your gutshot?', hole: ['7s', '6d'], board: ['Th', '8c', '2d'], options: [
        { label: 'A 9', right: true, why: 'It fills the gap: 6-7-8-9-10. The four 9s are the only cards that do this.' },
        { label: 'A 5', why: 'This gives 5-6-7-8. That is four in a row, and you need five.' },
        { label: 'A jack', why: '10 and J are together then, but the 9 is still missing.' },
      ] },
      { kind: 'choice', ask: 'You bet all your chips with A-A, and a player calls with 7-7. A third 7 comes on the river. What do players call this?', bars: [{ label: 'A-A wins', v: 0.8, tone: 'good' }, { label: '7-7 wins', v: 0.2, tone: 'bad' }], options: [
        { label: 'A cooler', why: 'In a cooler both hands are very strong. Here 7-7 was far behind and got lucky.' },
        { label: 'A bad beat', right: true, why: 'You were far ahead, and one card changed it. It happens about 1 time in 5.' },
        { label: 'The nuts', why: 'The nuts is the best possible hand on a board.' },
      ] },
    ],
    tryIt: 'After each river card, name the nuts to yourself.',
  },
  {
    id: 'sidepots', part: 'The table', title: 'All-in and side pots', idea: 'You can always play for the chips you have. No bet is too big for you to stay in.',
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
    id: 'raises', part: 'The table', since: '1.27.0', title: 'How big can a raise be?', idea: 'The most you can bet is all your chips. The least you can raise is the size of the last raise.',
    points: [
      'Most home games are no-limit: you can go all-in at any time in your turn.',
      'The first bet on a street is at least the BB, 2 chips here.',
      'A raise adds at least as much as the last bet or raise added. A bet of 10 and a raise to 30 adds 20, so the next raise is to 50 or more.',
      'Too few chips for the smallest raise? You can still go all-in.',
      'Some hosts use another rule, for example at least double the bet. Ask before the first hand.',
    ],
    spots: [
      { kind: 'choice', ask: 'The BB is 2, and a player raises to 6. What is the smallest raise now, under the standard rule?', sum: [['The raise', 6], ['You add', 4], ['Your raise', 10]], options: [
        { label: 'Raise to 8', why: 'This adds 2. The last raise added 4, from 2 to 6.' },
        { label: 'Raise to 10', right: true, why: 'The raise went from 2 to 6, so it added 4. You add at least 4 more: 6 + 4 = 10.' },
        { label: 'Raise to 12', why: 'You can do this, but it is not the smallest. Some hosts ask for double the bet, and then it is.' },
      ] },
      { kind: 'choice', ask: 'A player bets 10. You have 15 chips and want to raise. What can you do?', sum: [['The bet', 10], ['Your all-in', 15]], options: [
        { label: 'Only call or fold', why: 'You can always bet all your chips, also when it is less than a full raise.' },
        { label: 'Go all-in for 15', right: true, why: 'A full raise is 20, and you do not have that. All-in for 15 is allowed.' },
        { label: 'Say "raise to 20" and owe 5', why: 'You play only with the chips in front of you.' },
      ] },
    ],
    tryIt: 'When a player raises, say to yourself how much the raise added.',
  },
  {
    id: 'showdown', part: 'The table', since: '1.27.0', title: 'Who shows first?', idea: 'At the end the cards speak. Put both cards face up, and let the table read them.',
    points: [
      'The player who made the last bet or raise on the river shows first.',
      'No bet on the river? The first player still in to the left of the button shows first.',
      'The next players can show a better hand, or muck.',
      'You said the wrong name for your hand? The cards count, not your words.',
      'All other players folded? You win, and you do not have to show.',
    ],
    spots: [
      { kind: 'choice', ask: 'You bet on the river, and one player calls. Who shows first?', options: [
        { label: 'I do', right: true, why: 'Your bet was the last one, and the other player paid to see your cards.' },
        { label: 'The player who called', why: 'The caller paid to see your hand. You show first.' },
        { label: 'The player with the better hand', why: 'Nobody knows who that is yet.' },
      ] },
      { kind: 'choice', ask: 'You say "two pair" and put your cards face up. A friend sees that you have a flush. What counts?', options: [
        { label: 'Two pair, because I said it', why: 'Words bind you when you bet, not when you show.' },
        { label: 'The flush', right: true, why: 'The cards speak. Any person at the table can read them out.' },
      ] },
      { kind: 'choice', ask: 'The other player shows a pair of kings, and you think that you lost. What is the safe thing to do?', options: [
        { label: 'Muck at once', why: 'If you read your hand wrong, a mucked hand cannot win any more.' },
        { label: 'Look once more, or put both cards face up', right: true, why: 'New players miss straights and flushes. Face up, the table reads the hand for you.' },
      ] },
    ],
    tryIt: 'At each showdown that you reach, put both cards face up before you say a word.',
  },
  {
    id: 'tablerules', part: 'The table', title: 'Chips and the table', idea: 'Chips stay on the table until you leave the game. What you can see is what you can lose.',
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
    id: 'house', part: 'The table', title: 'Standard rules and house rules', idea: 'Some rules are the same at each table. Others belong to the host. Ask before the first hand.',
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
    id: 'manners', part: 'The table', title: 'Good table habits', idea: 'Act in turn and say your amount out loud. A clear game is a fair game.',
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
  {
    id: 'wrong', part: 'The table', since: '1.27.0', title: 'When something goes wrong', idea: 'Mistakes happen at each home table. Stop the hand, say it at once, and let the host decide.',
    points: [
      'The dealer puts one card away face down before the flop, the turn and the river. This is the burn card.',
      'One card shows during the deal? Most tables replace it. Two or more show? Deal the hand again.',
      'A player acts too early? Stop, and go back to the player whose turn it is.',
      'Put a chip on your cards. Cards that go into the folded cards by accident are most often lost.',
      'The pot looks wrong? Count it before the next card comes, not after.',
    ],
    spots: [
      { kind: 'choice', ask: 'Why does the dealer put one card away before the flop?', options: [
        { label: 'So that a card that somebody saw or marked helps nobody', right: true, why: 'The top card lies open to view between the bets. The burn card takes it out of the game.' },
        { label: 'To make the deck shorter', why: 'The number of cards does not matter here.' },
        { label: 'To change the luck', why: 'The next card is as random as the one before it.' },
      ] },
      { kind: 'choice', ask: 'It is your turn. The player after you bets before you act. What do you do?', options: [
        { label: 'Say that it is your turn, then play as you planned', right: true, why: 'You keep your turn. The host then decides if the early bet stands.' },
        { label: 'Fold, because the bet is there', why: 'It is still your turn. You can check, bet or raise.' },
        { label: 'Say nothing, and wait', why: 'The hand goes on in the wrong order, and nobody can fix it later.' },
      ] },
      { kind: 'choice', ask: 'The dealer takes your cards by accident, and they are now in the folded cards. What happens at most tables?', options: [
        { label: 'You take two new cards', why: 'New cards in the middle of a hand are not fair to the other players.' },
        { label: 'Your hand is over', right: true, why: 'Nobody can prove which cards were yours. Next time, put a chip on them.' },
        { label: 'You search for your cards', why: 'You then see cards that other players folded.' },
      ] },
    ],
    tryIt: 'Put one chip on your cards in each hand that you play.',
  },
];
