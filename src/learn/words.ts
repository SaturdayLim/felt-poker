/* The word list of Learn: each poker word the lessons, the reports and the critique use, in plain words. */
export const WORDS: { group: string; words: [string, string][] }[] = [
  { group: 'Seats', words: [
    ['BTN', 'The button. It acts last after the flop.'],
    ['SB, BB', 'The two seats after the button. They pay forced bets (blinds) before the cards.'],
    ['UTG', 'The first seat to act before the flop.'],
    ['HJ, CO', 'The two seats before the button. The CO is next to it.'],
    ['In position', 'You act after the other player on each street.'],
  ] },
  { group: 'Actions', words: [
    ['Open', 'The first raise before the flop.'],
    ['Limp', 'To call only the BB before the flop.'],
    ['3-bet', 'A raise after a raise before the flop.'],
    ['C-bet', 'A flop bet from the player who raised before the flop.'],
    ['Barrel', 'A second or third bet in a row on later streets.'],
    ['Stab', 'A bet at a pot that no player wants.'],
    ['Check-raise', 'To check, then raise when a player bets.'],
    ['Value bet', 'A bet that worse hands call.'],
    ['Semi-bluff', 'A bet with a draw. It wins when they fold, or when you hit.'],
  ] },
  { group: 'Hands', words: [
    ['Kicker', 'The side card that decides between equal pairs.'],
    ['Top pair', 'A pair with the highest board card.'],
    ['Overpair', 'A pocket pair higher than the board.'],
    ['Set', 'Three of a kind, with a pair in your hand.'],
    ['Draw', 'A hand one card short of a straight or a flush.'],
    ['Suited, offsuit', 'Two cards of one suit, or of two suits.'],
    ['Outs', 'The cards left that complete your hand.'],
    ['Range', 'All the hands a player can have here.'],
  ] },
  { group: 'Table', words: [
    ['Street', 'One round of betting.'],
    ['Dry, wet', 'A board with few draws, or with many.'],
    ['Price', 'Your call, divided by the pot after your call.'],
    ['Calling station', 'A player who calls almost all bets.'],
    ['Side pot', 'Chips that an all-in player cannot match. The other players play for them.'],
    ['Showdown', 'The players still in show their cards.'],
  ] },
];
