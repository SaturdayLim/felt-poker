import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'shorthanded', part: 'Your table', since: '1.31.0', title: 'Three, four or five players',
  idea: 'When players are missing, work out your hand list from the number of players who act after you. The blinds also come back to you sooner, so waiting for a great hand costs more.',
  points: [
    'With 5 players, UTG has 4 players behind, so you play it like the HJ at a table of 6.',
    'With 4 players, UTG plays like the CO, and with 3 players the BTN acts first with only the SB and the BB behind.',
    'A round of folding always costs 3 chips, but at a table of 3 that round is only 3 hands long.',
    'An ace or a king is worth more, because there are fewer players left who can have a better one.',
    'The extra hands are for raising first, so stay careful when somebody has already raised.',
  ],
  example: { hole: ['Ah', '8d'], hand: { pos: 'UTG', seats: 4, acts: [[]] }, text: 'You are first to act with 4 players, which is like being in the CO at a full table, so raise to 6. With 5 players behind you this hand would be a fold.' },
  spots: [
    { kind: 'choice', ask: '5 players are at the table, and you are first to act. What do you do?', hole: ['As', '6c'], hand: { pos: 'UTG', seats: 5, acts: [[]] }, options: [
      { label: 'Raise to 6', why: 'The table is a player short, but 4 players still act after you. About 1 time in 4 one of them has an ace with a better second card, and others can have a pair, so wait for a later seat.' },
      { label: 'Fold', right: true, why: 'With 4 players behind you, this is the same job as the HJ at a full table, and an ace with a 6 of another suit is too weak for it.' },
      { label: 'Call 2', why: 'A call cannot win the blinds, and it lets better aces come in cheaply or raise you.' },
    ] },
    { kind: 'hand', ask: '4 players are at the table, and UTG raises. You are on the BTN. What do you do?', seats: 4, pos: 'BTN', hole: ['Ad', '7s'], acts: [['UTG raises to 6']], options: [
      { do: 'calls', g: 'red', why: 'You could raise this ace if UTG had folded, but here somebody has raised already. Many of their aces have a bigger second card, so you can hit your ace and still pay them off.' },
      { do: 'raises to 18', g: 'red', why: 'They often carry on with the hands that beat you, and then you are playing a big pot with a weak second card.' },
      { do: 'folds', g: 'green', why: 'A small table lets you raise more hands first, but it does not make a weak ace good against a raise.' },
    ] },
    { kind: 'choice', ask: 'You fold every hand for 12 hands at a table of 3. What have the blinds cost you?', options: [
      { label: '12 chips', right: true, why: 'You go through 4 rounds, and each round costs 3 chips. At a table of 6 the same 12 hands would have cost 6 chips.' },
      { label: '6 chips', why: 'That is the cost at a table of 6, where 12 hands are only 2 rounds.' },
      { label: '36 chips', why: 'That would be 3 chips on every hand, but you pay the blinds once in each round of 3 hands.' },
    ] },
    { kind: 'hand', ask: 'Only 3 players are left, and you are first to act on the BTN. What do you do?', seats: 3, pos: 'BTN', hole: ['Jh', '9c'], acts: [[]], options: [
      { do: 'raises to 6', g: 'green', why: 'Only 2 players act after you, and you act last after the flop. This hand can make straights and pairs, so it is good enough to raise here.' },
      { do: 'folds', g: 'blue', why: 'You would fold this from an early seat at a full table, but here only 2 players can have a better hand and you act last after the flop.' },
      { do: 'calls', g: 'blue', why: 'A call gives the BB a free look at the flop, while a raise can win the 3 chips at once.' },
    ] },
  ],
  tryIt: 'Before each hand at a small table, count the players who will act after you and pick your hands from that number.',
};

export const MORE: More[] = [
  { head: 'The blinds come back sooner', sum: [['60 hands with 6 players', 30], ['60 hands with 5 players', 36], ['60 hands with 4 players', 45], ['60 hands with 3 players', 60]],
    text: 'One round costs you 3 chips at any table, but a short table gets through more rounds.',
    points: ['With 6 players you are in a blind in 2 of every 6 hands, and with 3 players in 2 of every 3.', 'If you wait for big pairs with 3 players, your stack shrinks twice as fast as with 6.'],
    key: 'The fewer players there are, the more it costs to wait.' },
  { head: 'Why high cards are worth more', bars: [{ label: '5 players behind', v: 0.5 }, { label: '4 players behind', v: 0.41 }, { label: '3 players behind', v: 0.32 }, { label: '2 players behind', v: 0.23 }],
    text: 'Say that you hold one ace. The bars show how often a player behind you has an ace too.',
    points: ['With 5 players behind you it happens about 1 time in 2, and your second card starts to matter.', 'With only 2 behind it is less than 1 time in 4, so a middle ace is in front much more often.'],
    key: 'With fewer players, an ace or a king is good enough more often.' },
  { head: 'What to raise from each seat', seats: ['UTG', 'CO', 'BTN'], steps: ['UTG with 5 players: every pair, any ace of one suit, A-10 and K-J or better, two high cards or close cards of one suit.', 'UTG with 4 players, or the CO: add A-8, K-10, Q-J and J-10 of two suits, and K-9 and Q-9 of one suit.', 'BTN with 3 or more players: add the smaller aces and hands such as J-9 of two suits.'],
    text: 'These lists are for when nobody has entered the pot, and each step keeps the hands before it.',
    points: ['A hand that is good with more players behind is still good with fewer.', 'The SB acts first after the flop, so do not treat it like the BTN when the table is small.'],
    key: 'Count the players behind you, and the list follows from that.' },
];
