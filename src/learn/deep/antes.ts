import type { Lesson } from '../lessons';
import type { More } from '../more';

const ANTE = 'Blinds are 1 and 2, and the BB puts in 2 more as the ante.';
const POT: [string, number][] = [['SB', 1], ['BB', 2], ['Ante', 2]];

export const LESSON: Lesson = {
  id: 'antes', part: 'Tournaments', since: '1.35.0', title: 'Antes make the pot worth taking',
  idea: 'An ante puts more chips in the middle before the cards come, so a raise that takes them pays you more. In the BB it also gives you a better price to call.',
  points: [
    'An ante goes in before the cards, on top of the blinds, and in some games the BB pays it for the whole table while in others each player adds a little.',
    'When all players fold to you in a late seat, raise more hands than before, because there is more to win and your raise needs fewer folds.',
    'In the BB, call a few more hands against a raise from a late seat, since the same call now plays for a bigger pot.',
    'A player who calls nearly everything takes the profit out of a weak raise, so against them keep to your good hands.',
  ],
  example: { hole: ['As', '7d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds']] }, text: 'There is no ante yet in this hand, and A-7 is already good enough to raise to 6 from the BTN. With an ante of 2 the same 6 chips would play to win 5 instead of 3, so you can add some hands that you would fold without it.' },
  spots: [
    { kind: 'choice', ask: 'You raise to 5. If you never win after a call, how often must both blinds fold for the raise to pay?', steps: [ANTE, 'All players fold to you on the BTN.'], sum: POT, options: [
      { label: '5 times in 8', why: 'This is the figure without an ante, where you bet 5 to win only the 3 chips of the blinds.' },
      { label: 'Half the time', right: true, why: 'You bet 5 to win 5, so one time that they fold pays for one time that somebody calls.' },
      { label: 'Every time', why: 'You can afford to be called some of the time, because the chips from the times both fold make up for it.' },
    ] },
    { kind: 'choice', ask: 'What do you do?', hole: ['9d', '5c'], steps: [ANTE, 'Each blind folds to a raise about 4 times in 5.', 'All players fold to you on the BTN.'], sum: POT, options: [
      { label: 'Raise to 6', right: true, why: 'Both blinds fold about 64 times in 100, and you need 55 with the ante or 67 without it, so the folds alone now pay for the raise.' },
      { label: 'Call 2', why: 'A call cannot win the pot now, and it lets the BB see the flop without paying any more.' },
      { label: 'Fold', why: 'Your cards are weak, but these blinds give up so often that you would pass up chips which are there to take.' },
    ] },
    { kind: 'choice', ask: 'It costs you 3 to call. What do you do?', hole: ['Th', '9h'], steps: [ANTE, 'The BTN raises to 5 and the SB folds, so you are in the BB.'], sum: [...POT, ['BTN', 5]], options: [
      { label: 'Fold', why: 'Your ante and your blind are gone either way, but they sit in a pot that you can still win, and that makes this call cheap.' },
      { label: 'Raise to 60', why: 'A raise this big puts a lot of chips at risk, and the hands that call it are mostly ahead of yours.' },
      { label: 'Call 3', right: true, why: 'You need to win 23 times in 100, and two close cards of one suit can make a straight or a flush often enough.' },
    ] },
    { kind: 'choice', ask: 'What do you do?', hole: ['6d', '2c'], steps: [ANTE, 'The BB has called almost every raise tonight.', 'All players fold to you on the BTN.'], sum: POT, options: [
      { label: 'Raise to 6', why: 'The ante makes this tempting, but this BB seldom folds, so you would mostly play a bigger pot with poor cards.' },
      { label: 'Fold', right: true, why: 'A raise with weak cards makes its money when players fold, and this one seldom does, so wait for a better hand.' },
      { label: 'Raise to 20', why: 'A bigger raise costs far more each time they call, and they have been calling all night.' },
    ] },
  ],
  tryIt: 'At your next ante level, count the chips in the middle before you look at your cards.',
};

export const MORE: More[] = [
  { head: 'A cheaper steal', pay: [5, 6, 'It'],
    text: 'All players fold to you on the BTN, and you raise to 6 with an ante of 2 already in the middle.',
    points: ['If you lose each time they call, both blinds must fold 2 times in 3 when there is no ante.', 'With the ante, 55 times in 100 is enough, so more hands are worth a raise from the late seats.'],
    key: 'Raise more hands from the late seats once the ante starts.',
    note: 'Unless the blinds call almost every raise.' },
  { head: 'A better price in the BB', pay: [11, 4],
    text: 'The BTN raises to 6 and the SB folds, so you are in the BB with 4 to pay and 11 in the middle, ante included.',
    points: ['You need to win 27 times in 100, while without the ante it would be 31, so a few more hands are worth a call.', 'After the flop you act first and often fold before the end, so add hands that can make something strong.'],
    key: 'Add calls with close cards of one suit, such as 8-7.',
    note: 'Unless the raise is big or comes from an early seat.' },
  { head: 'A blind who calls it all', steps: ['Blinds who fold a lot: raise more hands.', 'Blinds who call nearly all: raise good hands.'],
    text: 'The BB has called almost every raise tonight, and now all players fold to you.',
    points: ['Extra chips in the middle do little for a weak raise when the player behind it will not give up.', 'Your good hands earn more against them, because they call and the pot starts bigger.'],
    key: 'Against a BB who calls everything, raise only your good hands.' },
];
