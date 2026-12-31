# How to write a School lesson

One lesson is one file, `src/learn/deep/<id>.ts`, and one test, `src/learn/deep/<id>.test.ts`. `src/learn/deep/plan.ts` sets the order and the heading.

## Format

```ts
import type { Lesson } from '../lessons';
import type { More } from '../more';
export const LESSON: Lesson = { id, part, since: '1.31.0', title, idea, points, example, spots, tryIt };
export const MORE: More[] = [ /* 3 parts */ ];
```

```ts
import { describe, expect, it } from 'vitest';
import { checkLesson, near } from './check';
import { LESSON, MORE } from './<id>';
describe('<id>', () => {
  checkLesson('<id>', LESSON, MORE);
  it('the figures are right', () => { /* every number, count and "this hand wins" in the text */ });
});
```

Types: `Lesson` in `src/learn/lessons.ts`, the questions in `src/learn/spots.ts`, `More` in `src/learn/more.ts`. Models to follow: `limpers`, `squeeze` and `riverraise` in `src/learn/topics/advanced.ts` and `src/learn/more/advanced.ts`.

| Field | What it holds |
|---|---|
| title | 34 characters at most, plain words, no poker jargon |
| idea | The one thing to remember, 1 or 2 sentences |
| points | 3 to 5 sentences, one idea each |
| example | One played hand with `hole`, `hand` and `text`, about 2 sentences. Always give it |
| MORE | Exactly 3 explanation cards, read at a glance. Each has `head`, `text` (a setup, 115 characters at most), one picture, `points` (exactly 2 sentences with the logic, 115 each) and `key` (the one rule to remember, 85). Pictures: `hand` with `hole` and `board`, `hole` and `board`, `sum` (piles of chips), `pay` (pot and price), `bars` (shares), `sets` (hands side by side), `seats` or `steps`. No picture when nothing true can be drawn. Together: why it works in chips or chances, a played hand, and when it does not hold. See `src/learn/more.ts` |
| spots | 3 or 4 questions with 3 answers each. At least one is about when the answer changes |
| tryIt | One small thing to do at the next game |

## Facts of the game

- Blinds are 1 and 2 chips and a normal stack is 200 chips (100 BB). A normal raise is to 6.
- Six seats: SB, BB, UTG, HJ, CO, BTN. With `seats: 5` UTG, CO, BTN; with `seats: 4` UTG, BTN; with `seats: 3` BTN, SB, BB. Check `positionsFor` in `src/report/logText.ts`.
- Actions are written as in the log: "UTG folds", "HJ calls", "CO raises to 6", "BB checks", "BTN bets 5", "CO is all-in for 40". A raise names the total for the street. Every seat acts in turn, each fold too.
- Cards are "Ah", "Td". A 10 is T in data and 10 in text. In text a hand is A-K, 10-10, or "A-5 of one suit".
- `tableOf` in `src/learn/spots.ts` gives the pot and the price. Test every pot, price and percentage that the text names. `check.ts` has `choose`, `ways`, `equityOf`, `winner`, `nextCards`, `score`, `near`.

## Questions

- `kind: 'hand'` is a decision with grades: green (good), blue (think again), red (avoid). The grades must be those of the gameplay critique, and the test tells you them. Change the spot if good play and the critique differ, or use `kind: 'choice'` with `hand`, which has one right answer and no grades. Never teach a worse play to please the critique.
- The wrong answers are what real players do. Say what goes wrong with each one, in a friendly way.
- Do not repeat the cards of the example in a question.

## One card, one job (owner, 31 Dec 2026)

- `text` says only what happens at the table: the cards, the bets and who acts. The advice starts in `points`, with the move first ("Bet 7 into the 13, because").
- Bets in a row, a raise over a raise and a stack that shrinks get piles of chips (`sum`) or a played `hand`. A rule about position lights up the seats (`seats`).
- A rule that has a common exception names it on the same card in a few words, such as "unless they raise". The next card explains it in detail: what to do if they raise.
- A card title never starts with When, Why, What, How or Which. Name the thing: "An ace on the flop", "A hidden two pair".
- `key` is something the reader can do at the table, with a size, a hand or a number where there is one. "The more X, the more Y", "Look at X before you Y" and sayings ("a small bet does the job of a big one") are out.
- A sentence such as "Only the last raise counts" says what it counts for.

## Voice

Write as a friend who plays well and talks to a newer player: connected sentences of different lengths, with because, so, but, while and when.

- Check the text with the `stop-slop` and `humanizer` skills. Read one block of all lessons in a row (all titles, all keys, all tips), because a repeated shape does not show inside one lesson.
- An answer starts with its reason. "It looks good, but" and "It feels safe, but" are run-ups, so use them once in a while at most. The same holds for tips that open with "The next time you".
- No contractions, no dashes, no semicolons. No row of short separate sentences, no fragments, no punchy last line.
- No "not X but Y" pattern, no lists of three for effect, no words such as crucial, key, simply.
- Use "they" for a player. No real player names.
- Say it in plain words first. The poker words that have a meaning in `src/learn/words.ts` become links, and `in` is the lesson that explains the word: no earlier lesson uses it. Explain any other poker word where you use it, or leave it out.
- Claims about how casual players behave are what coaches say, so write "most" or "often", never a made-up figure.
