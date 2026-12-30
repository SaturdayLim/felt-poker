/* The longer explanation of a lesson ("In full"): the same idea step by step, with a picture where it helps. It adds no new
   topic, so a lesson can be used without it. */
import type { Card } from '../types';
import type { Bar, HandSpot } from './spots';
import { RULES_MORE } from './more/rules';
import { BASIC_MORE } from './more/basic';
import { MATH_MORE } from './more/math';
import { ADVANCED_MORE } from './more/advanced';
import { PEOPLE_MORE } from './more/people';
import { DEEP_MORE } from './deep';
import { EXERCISES_MORE } from './more/exercises';

export interface More {
  head: string; text: string;
  hole?: [Card, Card]; board?: Card[];
  /** The played hand: the page draws the table and lists the action. */
  hand?: Pick<HandSpot, 'pos' | 'acts' | 'seats' | 'stacks'>;
  steps?: string[]; sum?: [string, number][];
  /** Shares, 0 to 1, drawn as bars under the title. */
  bars?: Bar[];
}
export const MORE: Record<string, More[]> = { ...RULES_MORE, ...BASIC_MORE, ...MATH_MORE, ...ADVANCED_MORE, ...PEOPLE_MORE, ...EXERCISES_MORE, ...DEEP_MORE };
