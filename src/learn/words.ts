/* The word list of School: each poker word the lessons, the reports and the critique use, in plain words. The lessons turn
   these words into links that open the meaning in place (src/learn/terms.ts). */
export interface Word {
  w: string; t: string;
  /** How the word looks in a text, as a pattern. Left out: it does not become a link. */
  m?: string;
  /** The lesson that explains it. No lesson before that one may use the word (lessons.test.ts). */
  in?: string;
  /** A word of the first minutes, such as check or call. It is a link in the Rules lessons only. */
  basic?: true;
}
export const WORDS: { group: string; words: Word[] }[] = [
  { group: 'A hand', words: [
    { w: 'Pot', t: 'All the chips bet in this hand, which go to the winner.', m: 'pots?', in: 'play', basic: true },
    { w: 'Board', t: 'The shared cards in the middle, up to five, which all players can use.', m: 'board', in: 'play', basic: true },
    { w: 'Flop', t: 'The first three shared cards, which come at the same time.', m: 'flops?', in: 'play' },
    { w: 'Turn', t: 'The fourth shared card.', m: 'the turn|turn card', in: 'play' },
    { w: 'River', t: 'The fifth and last shared card.', m: 'river', in: 'play' },
    { w: 'Showdown', t: 'The end of a hand, when the players still in show their cards and the best hand wins.', m: 'showdowns?', in: 'play' },
    { w: 'Street', t: 'One round of betting: before the flop, the flop, the turn or the river.', m: 'streets?' },
    { w: 'Blinds', t: 'Bets that two players must put in before the cards come. Here they are 1 chip and 2 chips.', m: 'blinds?', in: 'streets' },
    { w: 'Muck', t: 'To give your cards back face down, which takes them out of the hand.', m: 'muck(?:s|ed)?', in: 'slang' },
    { w: 'Burn card', t: 'The card that the dealer puts away face down before the flop, the turn and the river.', m: 'burn card', in: 'wrong' },
    { w: 'Side pot', t: 'Chips that an all-in player cannot match, so only the other players play for them.', m: 'side pots?', in: 'sidepots' },
  ] },
  { group: 'Seats', words: [
    { w: 'SB', t: 'The small blind (SB). This seat puts in 1 chip before the cards come.', m: 'small blind \\(SB\\)|SB', in: 'streets' },
    { w: 'BB', t: 'The big blind (BB). This seat puts in 2 chips before the cards come. It is also a measure: 3 BB is 6 chips.', m: 'big blind \\(BB\\)|BB', in: 'streets' },
    { w: 'BTN', t: 'The button, which is the dealer seat. It acts last after the flop, and it moves one seat to the left after each hand.', m: 'the button \\(BTN\\)|the button|BTN', in: 'seats' },
    { w: 'UTG', t: 'Under the gun: the seat after the BB. It acts first before the flop.', m: 'under the gun \\(UTG\\)|UTG', in: 'seats' },
    { w: 'HJ', t: 'The hijack: two seats before the button.', m: 'the hijack \\(HJ\\)|HJ', in: 'seats' },
    { w: 'CO', t: 'The cutoff: the seat just before the button.', m: 'the cutoff \\(CO\\)|CO', in: 'seats' },
    { w: 'In position', t: 'You act after the other player on each street after the flop.', m: 'in position' },
  ] },
  { group: 'Actions', words: [
    { w: 'Check', t: 'To stay in without a bet. You can check only when there is nothing to call.', m: 'checks?|checked', in: 'streets', basic: true },
    { w: 'Bet', t: 'To put the first chips into a round, so the other players must match them or leave.', m: 'bets?', in: 'play', basic: true },
    { w: 'Call', t: 'To match the bet and stay in.', m: 'calls?|called', in: 'streets', basic: true },
    { w: 'Raise', t: 'To make the bet bigger, so the other players must match the new total or leave.', m: 'raises?|raised', in: 'streets', basic: true },
    { w: 'Fold', t: 'To give up your cards. You also give up the chips that you put in the pot.', m: 'folds?|folded', in: 'streets', basic: true },
    { w: 'All-in', t: 'To bet all the chips you have, after which you have no more choices to make in this hand.', m: 'all-ins?', in: 'sidepots' },
    { w: 'Open', t: 'The first raise before the flop.' },
    { w: 'Limp', t: 'To call only the BB before the flop.', m: 'limp(?:s|ers?)?', in: 'open' },
    { w: 'Steal', t: 'A raise from a late seat to win the blinds.', m: 'steals?|stealing', in: 'steal' },
    { w: 'Straddle', t: 'A raise made blind, before the cards.', m: 'straddle[sd]?' },
    { w: '3-bet', t: 'A raise after a raise before the flop.', m: '3-bets?|re-raises?', in: 'facing' },
    { w: 'C-bet', t: 'A flop bet from the player who raised before the flop.', m: 'c-bets?' },
    { w: 'Barrel', t: 'A second or third bet in a row on later streets.', m: 'barrels?' },
    { w: 'Stab', t: 'A bet at a pot that no player wants.', m: 'stabs?' },
    { w: 'Check-raise', t: 'To check, then raise when a player bets.', m: 'check-raises?' },
    { w: 'Value bet', t: 'A bet that worse hands call.', m: 'value bets?', in: 'value' },
    { w: 'Bluff', t: 'A bet with a weak hand, to make better hands fold.', m: 'bluff(?:s|ed|ing)?' },
    { w: 'Semi-bluff', t: 'A bet with a draw. It wins when they fold, or when you hit.', m: 'semi-bluffs?' },
    { w: 'Pot control', t: 'To check or call with a medium hand, so the pot stays small.', m: 'pot control' },
    { w: 'String raise', t: 'To put in a call and then add more chips, which most tables count as a call.', m: 'string raise' },
  ] },
  { group: 'Hands', words: [
    { w: 'Pocket pair', t: 'Your own two cards are a pair, such as 8-8.', m: 'pocket pairs?', in: 'names' },
    { w: 'Set', t: 'Three of a kind with a pocket pair: you hold 8-8 and the board has an 8.', m: 'a set', in: 'names' },
    { w: 'Trips', t: 'Three of a kind with a pair on the board: you hold one 8 and the board has 8-8.', m: 'trips', in: 'names' },
    { w: 'Straight', t: 'Five cards in a row, such as 5-6-7-8-9. The suits do not matter.', m: 'straights?', in: 'hands' },
    { w: 'Flush', t: 'Five cards of one suit.', m: 'flush(?:es)?', in: 'hands' },
    { w: 'Full house', t: 'Three of a kind and a pair, such as 10-10-10-6-6.', m: 'full house' },
    { w: 'Kicker', t: 'The side card that decides between equal pairs.', m: 'kickers?', in: 'hands' },
    { w: 'Top pair', t: 'One of your cards pairs the highest card on the board.', m: 'top pair', in: 'names' },
    { w: 'Overpair', t: 'A pocket pair higher than each card on the board.', m: 'overpairs?' },
    { w: 'Draw', t: 'A hand one card short of a straight or a flush.', m: '(?:flush |straight |heart )?draws?(?! to\\b)', in: 'names' },
    { w: 'Suited, offsuit', t: 'Two cards of one suit, or of two suits.', m: 'suited|offsuit' },
    { w: 'Gutshot', t: 'A straight draw with one gap in the middle, such as 6-7-8 and 10. Only one value completes it.', m: 'gutshots?', in: 'slang' },
    { w: 'Overcard', t: 'A card higher than your pair, or higher than each card on the board.', m: 'overcards?', in: 'slang' },
    { w: 'The nuts', t: 'The best hand that is possible on this board.', m: 'the nuts', in: 'slang' },
    { w: 'Outs', t: 'The cards left in the deck that complete your hand.', m: 'outs' },
    { w: 'Blocker', t: 'A card in your hand that another player cannot have.', m: 'blockers?', in: 'blockers' },
    { w: 'Range', t: 'All the hands a player can have here.', m: 'ranges?' },
  ] },
  { group: 'Table', words: [
    { w: 'Dry, wet', t: 'A board with few draws, or with many.', m: 'dry|wet' },
    { w: 'Price', t: 'What a call costs against what it can win: your call, divided by the pot after your call.', m: 'price' },
    { w: 'Calling station', t: 'A player who calls almost all bets.', m: 'calling station' },
    { w: 'Effective stack', t: 'The smaller of two stacks. It is the most that each player can win or lose.', m: 'effective stacks?' },
    { w: 'EV', t: 'Expected value: what a choice wins or loses on average, in chips.', m: 'expected value \\(EV\\)|EV', in: 'average' },
    { w: 'VPIP', t: 'The share of hands where a player puts chips in by choice before the flop.', m: 'VPIP', in: 'stats' },
    { w: 'PFR', t: 'The share of hands where a player raises before the flop.', m: 'PFR', in: 'stats' },
    { w: 'Heads-up', t: 'Two players only.', m: 'heads-up' },
    { w: 'Bad beat', t: 'A hand that was far ahead loses to a lucky card.', m: 'bad beats?', in: 'slang' },
    { w: 'Cooler', t: 'Two very strong hands meet, and the loser made no mistake.', m: 'coolers?', in: 'slang' },
    { w: 'Tilt', t: 'To play worse because you are angry or tired.', m: 'tilt' },
  ] },
];
