/* Rules: how the game works, for a person who has never played. Standard rules, then house rules. */
import type { Lesson } from '../lessons';

export const RULES: Lesson[] = [
  {
    id: 'play', part: 'The game', title: 'How to play', idea: 'You win the chips in the middle in one of two ways: you have the best hand at the end, or all the other players give up.',
    points: [
      'Each player gets two cards that only they can see.',
      'Five more cards come face up in the middle for everybody to use. Three come first (the flop), then a fourth (the turn), then a fifth (the river), and together they are the board.',
      'There is a round of betting before the flop and after each of those steps, and all the chips go into the pot.',
      'If two or more players are still in after the last bets, they show their cards (the showdown) and the best five cards win the pot.',
    ],
    figure: 'walk',
    spots: [
      { kind: 'choice', ask: 'All the other players give up their cards. You have a weak hand. Who wins the pot?', options: [
        { label: 'You', right: true, why: 'You are the only player left, so the pot is yours, and you do not even have to show your cards.' },
        { label: 'The player with the best cards', why: 'Once a player gives up a hand, those cards stop counting, however good they were.' },
        { label: 'Nobody. The chips stay for the next hand', why: 'A pot always goes to somebody in the same hand. When one player is left, that player takes it.' },
      ] },
      { kind: 'choice', ask: 'All five shared cards are out. Which cards make your hand?', options: [
        { label: 'My two cards only', why: 'You would be leaving out the shared cards, which belong to every player.' },
        { label: 'The best five of my two and the five shared cards', right: true, why: 'You have seven cards to choose from. You use the best five and ignore the other two.' },
        { label: 'My two cards and three shared cards, always', why: 'That is common, but you are also free to use one of your cards, or none at all.' },
      ] },
      { kind: 'choice', ask: 'How many shared cards does the flop bring?', options: [
        { label: 'One', why: 'You are thinking of the turn and the river, which bring one card each.' },
        { label: 'Three', right: true, why: 'Three cards come at once on the flop, followed by one on the turn and one on the river.' },
        { label: 'Five', why: 'Five is the whole board, which you only see after the river.' },
      ] },
    ],
    tryIt: 'Sit out one hand and watch it. Name the flop, the turn and the river as they come.',
  },
  {
    id: 'streets', part: 'The game', title: 'How a hand runs', idea: 'A hand has four rounds of betting, and you can leave in any of them.',
    points: [
      'Before the cards come, two players have to put in chips: the small blind (SB) puts in 1 and the big blind (BB) puts in 2. Both jobs move one seat to the left after each hand.',
      'You bet before the flop, then again after the flop (3 cards), the turn (1 card) and the river (1 card).',
      'When nobody has bet yet, you can check, which means that you stay in for free, or you can bet.',
      'When somebody has bet, you can call to match it, raise to make it bigger, or fold and give up the hand.',
    ],
    example: { board: ['Kc', '7d', '2s', '9h', '4c'], text: 'The first three cards are the flop, the 9 is the turn and the 4 is the river. After one more round of betting, the players who are still in show their cards.' },
    spots: [
      { kind: 'choice', ask: 'You are in the BB. Two players call and no player raises. What do you do with a weak hand?', options: [
        { label: 'Check', right: true, why: 'You already have 2 chips in, which matches the bet, so you see the flop without paying more.' },
        { label: 'Fold', why: 'You would give up a hand that costs you nothing to keep.' },
        { label: 'Call 2 more', why: 'Your 2 chips went in before the cards came, so there is nothing left to match.' },
      ] },
      { kind: 'choice', ask: 'A player bets 10 on the flop. What can you do?', options: [
        { label: 'Check, call or fold', why: 'Checking is only possible while nobody has bet. Now you have to match the bet, raise it or leave.' },
        { label: 'Call, raise or fold', right: true, why: 'Once a player bets, you can no longer stay in for free, so these are your three choices.' },
        { label: 'Call or fold', why: 'Those two are possible, but you can raise as well if you have the chips.' },
      ] },
      { kind: 'choice', ask: 'You are in the SB. No player raised. What does a call cost?', sum: [['Your SB', 1], ['You add', 1]], options: [
        { label: '2 chips', why: 'The chip that you put in as the SB counts, so you only pay the difference.' },
        { label: '1 chip', right: true, why: 'The BB is 2 and you already have 1 in, so you add 1 more.' },
        { label: 'Nothing', why: 'You have 1 chip in and the bet is 2, which leaves 1 to pay.' },
      ] },
    ],
    tryIt: 'Before you act, tell yourself how many chips it costs to call and how many are in the pot.',
  },
  {
    id: 'hands', part: 'The game', title: 'What beats what', idea: 'The best five cards win, and you pick them from your own two and the five on the board.',
    points: [
      'You can use both of your cards, or one, or none at all.',
      'When two players have the same hand, such as a pair of kings each, the highest side card decides. That card is called the kicker.',
      'Sometimes the five cards on the board are better than anything the players hold. Then they all play the board and split the pot.',
    ],
    figure: 'ranks',
    spots: [
      { kind: 'showdown', ask: 'Which hand wins?', board: ['9h', '8h', '7c', '2h', 'Kd'], a: ['Jd', 'Tc'], b: ['Ah', '4h'], why: 'Hand 1 has a straight from 7 to J. Hand 2 has five hearts, which is a flush, and a flush beats a straight.' },
      { kind: 'showdown', ask: 'Both hands have a pair of kings. Which one wins?', board: ['Ks', '9d', '5c', '3h', '2s'], a: ['Kd', 'Qc'], b: ['Kc', 'Td'], why: 'The pairs are the same, so you compare the kickers. Hand 1 plays K-K-Q-9-5 and beats K-K-10-9-5, because the queen is higher than the 10.' },
      { kind: 'showdown', ask: 'Which hand wins?', board: ['As', 'Kd', 'Qh', 'Jc', 'Ts'], a: ['9s', '9d'], b: ['4c', '4h'], why: 'The board already has a straight up to the ace, and neither pair improves on it. Both players use the board, so they split the pot.' },
    ],
    tryIt: 'At each showdown, try to name the winning five cards before anybody else does.',
  },
  {
    id: 'five', part: 'The game', since: '1.27.0', title: 'Find the best five', idea: 'You have seven cards, but your hand is only the best five of them. The other two cannot break a tie.',
    points: [
      'If you have three pairs, the best two count and the fifth card is the highest one left.',
      'An ace can be the top of a straight (10-J-Q-K-A) or the bottom of one (A-2-3-4-5), but it cannot sit in the middle, so Q-K-A-2-3 is nothing.',
      'All suits are worth the same. When two players have a flush, you compare their highest cards, then the next ones, down to the fifth.',
      'If both players end up with the same five values, they split the pot.',
    ],
    example: { hole: ['6s', '6d'], board: ['Qh', 'Qc', '9d', '9s', 'Ah'], text: 'You have three pairs here: queens, 9s and 6s. Your best five are Q-Q-9-9-A, and since all of those are on the board, your 6s do not help you.' },
    spots: [
      { kind: 'showdown', ask: 'Which hand wins?', board: ['Ks', 'Kd', '8h', '8c', '4s'], a: ['5h', '5d'], b: ['Qc', '2d'], why: 'Hand 1 has three pairs, but only the best two count, so it plays K-K-8-8-5. Hand 2 has the same two pair with a queen beside them, and the queen wins.' },
      { kind: 'showdown', ask: 'Which hand wins?', board: ['5d', '4s', '3c', 'Kh', '9s'], a: ['Ah', '2h'], b: ['Kd', 'Kc'], why: 'The ace works as a 1 here, which gives Hand 1 the straight A-2-3-4-5. That is the lowest straight there is, but it still beats three kings.' },
      { kind: 'showdown', ask: 'Which hand wins?', board: ['Ac', 'Ad', 'Qs', 'Jh', '9c'], a: ['Kh', '4s'], b: ['Kd', '7s'], why: 'Both players have A-A-K-Q-J. The 4 and the 7 would be the sixth and seventh cards, so they do not matter and the pot is split.' },
    ],
    tryIt: 'When a showdown is close, point at the five cards that count for each player.',
  },
  {
    id: 'names', part: 'The game', title: 'Pairs, sets and trips', idea: 'Five short names come up all night at the table, so learn them first.',
    points: [
      'A pocket pair means that your own two cards are a pair, such as 8-8.',
      'If you hold 8-8 and a third 8 comes on the board, you have a set. If the board has 8-8 and you hold the third one, you have trips.',
      'You have top pair when one of your cards pairs the highest card on the board.',
      'A draw is a hand that needs one more card for a straight or a flush.',
    ],
    example: { hole: ['5s', '5h'], board: ['5d', 'Qc', '9s'], text: 'You have three 5s, and because two of them are hidden in your hand, this is a set. The other players see only one 5 on the board, so they will not expect it.' },
    spots: [
      { kind: 'choice', ask: 'What do you have?', hole: ['Ah', '7c'], board: ['7d', '7s', 'Kc'], options: [
        { label: 'A set', why: 'You would need a pocket pair for a set. Here the pair is on the board.' },
        { label: 'Trips', right: true, why: 'The board has two 7s and you hold the third one, with an ace as your kicker.' },
        { label: 'Two pair', why: 'You do have three 7s, and that beats two pair.' },
      ] },
      { kind: 'choice', ask: 'What do you have?', hole: ['9s', '9h'], board: ['9d', 'Qs', '4c'], options: [
        { label: 'Trips', why: 'Trips come from a pair on the board, but here the pair is in your own hand.' },
        { label: 'A full house', why: 'For a full house you would also need a second pair beside the three 9s.' },
        { label: 'A set', right: true, why: 'You have a pocket pair and a third 9 came on the board, which makes this one of the best hands on this flop.' },
      ] },
      { kind: 'choice', ask: 'What do you have?', hole: ['Kd', 'Jd'], board: ['Kc', '8s', '4h'], options: [
        { label: 'Top pair', right: true, why: 'The K is the highest card on the board and you hold another one.' },
        { label: 'A pocket pair', why: 'A pocket pair has to be in your own two cards, and K and J are different.' },
        { label: 'A draw', why: 'You already have a pair. A draw is a hand that still needs a card for a straight or a flush.' },
      ] },
    ],
    tryIt: 'After each showdown, say which of these names fits the winning hand.',
  },
  {
    id: 'seats', part: 'The game', title: 'The seats', idea: 'Each seat has a name, and the name tells you when it is your turn to act.',
    points: [
      'The button (BTN) is the dealer seat, and it moves one seat to the left after each hand.',
      'The next two seats on its left are the small blind (SB) and the big blind (BB). After them comes under the gun (UTG), who acts first before the flop.',
      'On the other side of the button you find the cutoff (CO), and one seat before that the hijack (HJ).',
    ],
    figure: 'table',
    spots: [
      { kind: 'choice', ask: 'You sit directly to the left of the BB. What is your seat?', seats: ['UTG'], options: [
        { label: 'UTG', right: true, why: 'Under the gun comes right after the blinds, so you act first before the flop.' },
        { label: 'CO', why: 'The CO is on the other side of the table, one seat before the button.' },
        { label: 'BTN', why: 'The button is two seats before the BB, with the SB between them.' },
      ] },
      { kind: 'choice', ask: 'You have the button in this hand. Which seat do you have in the next hand?', seats: ['CO'], options: [
        { label: 'The SB', why: 'It feels that way, but the button moves to your left while you stay where you are. That takes you one step back through the seats.' },
        { label: 'The CO', right: true, why: 'The player on your left gets the button, so you are now the seat just before it.' },
        { label: 'The button again', why: 'The button moves after each hand, so that everybody pays the blinds equally often.' },
      ] },
    ],
    tryIt: 'Say the name of your seat before each hand until you no longer have to think about it.',
  },
  {
    id: 'slang', part: 'The game', since: '1.27.0', title: 'Words you will hear', idea: 'You will hear these words all night, and most of them are simpler than they sound.',
    points: [
      'The nuts is the best hand that anybody can have on this board.',
      'A gutshot is a straight draw with one gap in the middle, so only one value completes it.',
      'An overcard is higher than your pair, or higher than each card on the board.',
      'To muck is to give your cards back face down, which takes them out of the hand.',
      'When a hand that was far ahead loses to a lucky card, players call it a bad beat. When two very strong hands meet and the loser did nothing wrong, it is a cooler.',
    ],
    example: { hole: ['9h', '8d'], board: ['Qs', 'Jd', '3c'], text: 'You have a gutshot, because only a 10 gives you a straight: 8-9-10-J-Q.' },
    spots: [
      { kind: 'choice', ask: 'What do you have?', hole: ['Ac', 'Jc'], board: ['Kc', '9c', '4c', '7d', '2s'], options: [
        { label: 'A gutshot', why: 'All five shared cards are out, so nobody has a draw any more.' },
        { label: 'The nuts', right: true, why: 'You have a flush with the ace. The board has no pair and allows no straight flush, so nothing can beat you.' },
        { label: 'A cooler', why: 'You need two very strong hands for a cooler, and here you see only your own.' },
      ] },
      { kind: 'choice', ask: 'Which card completes your gutshot?', hole: ['7s', '6d'], board: ['Th', '8c', '2d'], options: [
        { label: 'A 9', right: true, why: 'The 9 fills the gap and gives you 6-7-8-9-10. The four 9s are the only cards that do this.' },
        { label: 'A 5', why: 'That gives you 5-6-7-8, which is one card short of a straight.' },
        { label: 'A jack', why: 'Now you have 10 and J together, but the 9 is still missing.' },
      ] },
      { kind: 'choice', ask: 'You bet all your chips with A-A, and a player calls with 7-7. A third 7 comes on the river. What do players call this?', bars: [{ label: 'A-A wins', v: 0.8, tone: 'good' }, { label: '7-7 wins', v: 0.2, tone: 'bad' }], options: [
        { label: 'A cooler', why: 'A cooler needs two very strong hands from the start, while 7-7 was far behind and got lucky.' },
        { label: 'A bad beat', right: true, why: 'You were far ahead until one card changed it. This happens to A-A about 1 time in 5.' },
        { label: 'The nuts', why: 'The nuts is the best possible hand on a board, so it is not a word for losing.' },
      ] },
    ],
    tryIt: 'After each river card, name the nuts to yourself.',
  },
  {
    id: 'sidepots', part: 'The table', title: 'All-in and side pots', idea: 'You can always stay in with the chips that you have left, so nobody can push you out by betting more than you own.',
    points: [
      'If you cannot match a bet, you put in everything you have and stay in. This is called all-in, and from then on you have no more choices to make.',
      'You can win from each player only as many chips as you put in yourself.',
      'Any chips above that go into a side pot, which only the players who paid into it can win.',
    ],
    spots: [
      { kind: 'choice', ask: 'You have 30 chips. A player bets 50. What can you do?', sum: [['You can win', 30], ['They get back', 20]], options: [
        { label: 'Call with my 30, or fold', right: true, why: 'Your 30 chips play against 30 of theirs. If nobody else calls, the other player takes back the 20 that you cannot match.' },
        { label: 'Only fold', why: 'A big bet cannot force you out, because you may always call with what you have.' },
        { label: 'Take 20 more chips from my pocket', why: 'You play a hand with the chips that are on the table. You can buy more when it is over.' },
      ] },
      { kind: 'choice', ask: 'You are all-in for 20. Two other players put in 60 each. How many chips can you win, your own included?', sum: [['Main pot', 60], ['Side pot', 80]], options: [
        { label: '140', why: 'That is the whole pot, but 80 of those chips are above what you put in.' },
        { label: '60', right: true, why: 'You can win 20 from each of the three players, your own chips included, so the main pot is 60. The other two play for the remaining 80 in a side pot.' },
        { label: '40', why: 'You forgot the 20 chips that you put in yourself. Three times 20 is 60.' },
      ] },
    ],
    tryIt: 'When a player goes all-in, work out who is playing for which pot.',
  },
  {
    id: 'raises', part: 'The table', since: '1.27.0', title: 'How big can a raise be?', idea: 'You can bet up to all of your chips, but a raise has to be at least as big as the last one.',
    points: [
      'Most home games are no-limit, which means that you can go all-in whenever it is your turn.',
      'The first bet on a street is at least the size of the BB, 2 chips here.',
      'After that, a raise adds at least as much as the last bet or raise did. If one player bets 10 and the next raises to 30, that raise added 20, so another raise has to go to 50 or more.',
      'If you do not have enough for a full raise, you can still go all-in.',
      'Some hosts want at least double the bet instead, so ask before the first hand.',
    ],
    spots: [
      { kind: 'choice', ask: 'The BB is 2, and a player raises to 6. What is the smallest raise now, under the standard rule?', sum: [['The raise', 6], ['You add', 4], ['Your raise', 10]], options: [
        { label: 'Raise to 8', why: 'You would be adding 2, but the last raise added 4 when it went from 2 to 6.' },
        { label: 'Raise to 10', right: true, why: 'The last raise went from 2 to 6, which added 4. You have to add at least 4 as well, and 6 + 4 = 10.' },
        { label: 'Raise to 12', why: 'You are allowed to do this, but you can go lower. It would be the smallest raise at a table that asks for double the bet.' },
      ] },
      { kind: 'choice', ask: 'A player bets 10. You have 15 chips and want to raise. What can you do?', sum: [['The bet', 10], ['Your all-in', 15]], options: [
        { label: 'Only call or fold', why: 'You may always bet your last chips, even when they are less than a full raise.' },
        { label: 'Go all-in for 15', right: true, why: 'A full raise would be to 20. You do not have that, so your 15 chips are all you can put in, and that is allowed.' },
        { label: 'Say "raise to 20" and owe 5', why: 'You can bet only the chips that are in front of you.' },
      ] },
    ],
    tryIt: 'When a player raises, work out how many chips the raise added.',
  },
  {
    id: 'showdown', part: 'The table', since: '1.27.0', title: 'Who shows first?', idea: 'The last player to bet or raise on the river shows first, and the others follow clockwise.',
    points: [
      'If there was a bet on the river, the player who bet or raised last shows first. If there was none, the first player to the left of the button starts.',
      'The others follow clockwise. Each of them shows, or mucks and gives up the pot.',
      'If you call your hand by the wrong name, it does not hurt you, because the cards count and your words do not.',
      'When everybody else has folded, you win without showing anything.',
    ],
    spots: [
      { kind: 'choice', ask: 'You bet on the river, and one player calls. Who shows first?', options: [
        { label: 'I do', right: true, why: 'You made the last bet, and the other player paid to see what you have.' },
        { label: 'The player who called', why: 'That player paid to see your hand, so you go first.' },
        { label: 'The player with the better hand', why: 'Nobody knows yet who has the better hand.' },
      ] },
      { kind: 'choice', ask: 'You say "two pair" and put your cards face up. A friend sees that you have a flush. What counts?', options: [
        { label: 'Two pair, because I said it', why: 'What you say counts when you bet. At the showdown the table goes by the cards.' },
        { label: 'The flush', right: true, why: 'You have a flush whatever you called it, and anybody at the table can point it out.' },
      ] },
      { kind: 'choice', ask: 'The other player shows a pair of kings, and you think that you lost. What is the safe thing to do?', options: [
        { label: 'Muck at once', why: 'If you read your hand wrong, you have thrown away a pot that you may have won, since a mucked hand cannot win.' },
        { label: 'Look once more, or put both cards face up', right: true, why: 'New players often miss a straight or a flush. With your cards face up, somebody will see it.' },
      ] },
    ],
    tryIt: 'Each time you reach a showdown, put both cards face up before you say anything.',
  },
  {
    id: 'tablerules', part: 'The table', title: 'Chips and the table', idea: 'Chips stay on the table until you leave the game, so everybody can see how much you can win or lose.',
    points: [
      'You play a hand with the chips that are in front of you when it starts. You can buy more between hands, but not during one.',
      'You cannot put part of a win in your pocket, because the other players must have a chance to win it back.',
      'Keep your big chips in front, where nobody can miss them.',
      'Each player plays alone, so do not ask for advice during a hand and do not give any.',
    ],
    spots: [
      { kind: 'choice', ask: 'You win a big pot and want to put half of it in your pocket. Can you do that?', options: [
        { label: 'Yes, the chips are mine now', why: 'They are yours, but they stay in play for now. You cash out all of them when you leave.' },
        { label: 'No, not while I play', right: true, why: 'Chips that are on the table stay there while you play. You will find this rule almost everywhere.' },
        { label: 'Only the chips above my buy-in', why: 'Your whole stack stays on the table until you leave the game, and that includes what you won.' },
      ] },
      { kind: 'choice', ask: 'You have 40 chips and a very good hand. Can you buy 100 more now?', options: [
        { label: 'Yes, before the flop', why: 'The hand has already started, so you play it with the 40 chips you have.' },
        { label: 'No, only after this hand', right: true, why: 'More chips now would change how much the others can lose in this hand. You can buy them when it is over.' },
        { label: 'Yes, but only to call', why: 'You do not need them to call, because you can go all-in with your 40.' },
      ] },
    ],
    tryIt: 'Before each hand, look at how many chips the players near you have.',
  },
  {
    id: 'house', part: 'The table', title: 'Standard rules and house rules', idea: 'Some rules are the same everywhere, and others are up to the host. Ask about those before the first hand.',
    points: [
      'Everywhere you go, the same hands win, the seats act in the same order and chips stay on the table.',
      'The host decides how big the blinds are, how much you buy in for, and when you can buy again.',
      'The host also picks the extras. Your table may have a straddle, a 7-2 bounty, or a board that runs two times after an all-in.',
      'If you are not sure about a rule, ask before you act.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player bets 10. What is the smallest raise under the standard rule?', sum: [['The bet', 10], ['You add', 10], ['Your raise', 20]], options: [
        { label: 'Raise to 11', why: 'A raise adds at least the size of the last bet, and one chip is far less than that.' },
        { label: 'Raise to 15', why: 'You would add only 5, while the bet was 10.' },
        { label: 'Raise to 20', right: true, why: 'The bet is 10, so you add at least 10 more.' },
      ] },
      { kind: 'choice', ask: 'Which one is a house rule?', options: [
        { label: 'A flush beats a straight', why: 'You will find this one at each table.' },
        { label: 'A bonus for a win with 7-2', right: true, why: 'This is a side prize that some tables like. The host decides if it is on.' },
        { label: 'The button moves after each hand', why: 'The button moves everywhere, because it keeps the blinds fair.' },
      ] },
    ],
    tryIt: 'Before the first hand, ask the host about the blinds, the buy-in and the extras.',
  },
  {
    id: 'manners', part: 'The table', title: 'Good table habits', idea: 'If you wait for your turn and say your amount out loud, the game stays fair and nobody has to ask.',
    points: [
      'When you fold or call before your turn, the players before you learn something that they should not know yet.',
      'Say what you do and the total before you move any chips, for example "Raise to 12". Most tables hold you to your words, so if you say "call" first, you cannot raise.',
      'After you fold, do not talk about your cards while others are still playing the hand.',
    ],
    spots: [
      { kind: 'choice', ask: 'The bet is 4 and you want to raise to 12. What is the clear way?', options: [
        { label: 'Say "raise to 12", then move the chips', right: true, why: 'Everybody hears the action and the total at the same moment, so there is nothing to argue about.' },
        { label: 'Put in 4, look around, then add 8', why: 'This is a string raise. The first 4 chips look like a call, and most tables will hold you to that call.' },
        { label: 'Say "I call your 4, and I raise you 8"', why: 'The word "call" came out first, so that is what counts. Start with "raise".' },
      ] },
      { kind: 'choice', ask: 'You folded a 7. The flop is 7-7-2 and two players are still in. What do you do?', options: [
        { label: 'Tell the table that you folded a 7', why: 'Both players now know that a third 7 is less likely, and that changes how they play.' },
        { label: 'Say nothing until the hand ends', right: true, why: 'The two players in the hand have to work it out alone. You can tell your story after the showdown.' },
      ] },
      { kind: 'choice', ask: 'You are on the BTN with a bad hand. UTG is still thinking. When do you fold?', options: [
        { label: 'Now, to save time', why: 'UTG now knows that one player fewer is left to act. That helps UTG and hurts the players between you.' },
        { label: 'When the action comes to you', right: true, why: 'Everybody then decides with the same facts. Until your turn comes, keep your cards on the table.' },
      ] },
    ],
    tryIt: 'Say each bet and raise as a total before you touch your chips.',
  },
  {
    id: 'wrong', part: 'The table', since: '1.27.0', title: 'Mistakes at the table', idea: 'Things go wrong at every home table. Say so at once, stop the hand and let the host decide.',
    points: [
      'Before the flop, the turn and the river, the dealer puts one card away face down. It is called the burn card, and it is supposed to be there.',
      'If one card shows during the deal, most tables replace it. If two or more show, they deal again.',
      'When a player acts too early, go back to the player whose turn it is.',
      'Put a chip on your cards, because cards that end up among the folded ones are usually lost.',
      'If the pot looks wrong, count it before the next card comes.',
    ],
    spots: [
      { kind: 'choice', ask: 'Why does the dealer put one card away before the flop?', options: [
        { label: 'So that a card that somebody saw or marked helps nobody', right: true, why: 'The top card of the deck is in view between the bets, so somebody may have seen it or know it by a mark. The burn card takes it out of the game.' },
        { label: 'To make the deck shorter', why: 'The deck has more than enough cards, so its size does not matter here.' },
        { label: 'To change the luck', why: 'The next card is just as random as the one that the dealer put away.' },
      ] },
      { kind: 'choice', ask: 'It is your turn. The player after you bets before you act. What do you do?', options: [
        { label: 'Say that it is your turn, then play as you planned', right: true, why: 'You still have your turn. After you act, the host decides if the early bet stands.' },
        { label: 'Fold, because the bet is there', why: 'You have not acted yet, so you can still check, bet or raise.' },
        { label: 'Say nothing, and wait', why: 'If you wait, the hand goes on in the wrong order, and that is hard to repair later.' },
      ] },
      { kind: 'choice', ask: 'The dealer takes your cards by accident, and they are now in the folded cards. What happens at most tables?', options: [
        { label: 'You take two new cards', why: 'New cards in the middle of a hand would not be fair to the others.' },
        { label: 'Your hand is over', right: true, why: 'Nobody can prove which cards were yours. A chip on top will save you next time.' },
        { label: 'You search for your cards', why: 'You would see cards that other players folded, and those are none of your business.' },
      ] },
    ],
    tryIt: 'Put one chip on your cards in each hand that you play.',
  },
];
