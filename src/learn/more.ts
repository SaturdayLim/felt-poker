/* The longer explanation of a lesson ("In full"): the same idea step by step, with a picture where it helps. It adds no new
   topic, so a lesson can be used without it. */
import type { Card } from '../types';
import type { HandSpot } from './spots';
import { RULES_MORE } from './more/rules';
import { BASIC_MORE } from './more/basic';

export interface More {
  head: string; text: string;
  hole?: [Card, Card]; board?: Card[];
  /** The played hand: the page draws the table and lists the action. */
  hand?: Pick<HandSpot, 'pos' | 'acts' | 'seats' | 'stacks'>;
  steps?: string[]; sum?: [string, number][];
}
export const MORE: Record<string, More[]> = { ...RULES_MORE, ...BASIC_MORE };
