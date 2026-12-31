/* The explanation of a lesson, one card per entry (owner, 30 Dec 2026). A card has four blocks, always in this order:
   1. `head` and `text`: the title and a setup of about two lines. Its chip figures show in bold.
   2. one picture: a played hand, cards, piles of chips (`sum`), the pot against its price (`pay`), shares (`bars`), seats or
      numbered `steps`. A card with nothing true to draw has none.
   3. `points`: two short sentences with the logic.
   4. `key`: the one rule to remember, in the box, and under it a `note` with the exception.
   What happens at the table is on the cloth (`hand`, `acts`), and the lesson is on the card, so the two never mix.
   A card about chips that move or about a seat always has a picture. A title names the thing or the rule: never When, What, Why or How.
   It adds no new topic, so a lesson can be used without it. src/screens/LessonFlow.tsx (Part, Play) draws the cards. */
import type { Card } from '../types';
import type { Bar, HandSpot } from './spots';
import { RULES_MORE } from './more/rules';
import { BASIC_MORE } from './more/basic';
import { MATH_MORE } from './more/math';
import { ADVANCED_MORE } from './more/advanced';
import { PEOPLE_MORE } from './more/people';
import { DEEP_MORE } from './deep';
import { EXERCISES_MORE } from './more/exercises';

/** One move at the table. */
export type Move = [who: string, does: string, chips?: number, adds?: number];
export interface More {
  head: string; text: string;
  points: [string, string]; key: string;
  /** The exception or the caution that belongs to the rule. It stays on the same card (owner, 31 Dec 2026). */
  note?: string;
  hole?: [Card, Card]; board?: Card[];
  /** The played hand: the page draws the table and lists the action. */
  hand?: Pick<HandSpot, 'pos' | 'acts' | 'seats' | 'stacks'>;
  /** Hands side by side, each with its label. */
  sets?: [string, Card[]][];
  steps?: string[]; sum?: [string, number][];
  /** The chips to win, the price to stay in or to bluff, and who needs it to work ('You' when left out). The share is worked out. */
  pay?: [number, number, ('You' | 'They' | 'It')?];
  /** What happens, one line per move: who, what, the chips in front of them, and what a raise adds. Drawn on the cloth. */
  acts?: Move[];
  /** Seats to light up. */
  seats?: string[];
  /** A line that shows how many hands each seat raises first with. It stands on the row of seats and is worked out from the starting chart. */
  opens?: boolean;
  /** Shares, 0 to 1, drawn as bars under the title. */
  bars?: Bar[];
}
export const MORE: Record<string, More[]> = { ...RULES_MORE, ...BASIC_MORE, ...MATH_MORE, ...ADVANCED_MORE, ...PEOPLE_MORE, ...EXERCISES_MORE, ...DEEP_MORE };
