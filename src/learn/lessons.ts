/* The lessons of Learn (owner, 23 Dec 2026: teach new players techniques and strategies step by step). Each lesson has one
   idea and a few points to remember. The page shows those first; the chart, the example, the questions and the thing to try
   at the next game open on a tap. No lesson is locked. Blinds are 1 and 2 chips all through.
   Hand answers carry the grade that the gameplay critique gives (src/learn/lessons.test.ts holds them together), so Learn
   and the report never disagree. Copy: CLAUDE.md, School (explanations flow, and only the action of a hand goes line by line). */
import type { Card } from '../types';
import type { HandSpot, Spot } from './spots';
import { RULES } from './topics/rules';
import { BASIC } from './topics/basic';
import { MATH } from './topics/math';
import { ADVANCED } from './topics/advanced';
import { PEOPLE } from './topics/people';
import { DEEP_ADVANCED, DEEP_PEOPLE } from './deep';
import { EXERCISES } from './topics/exercises';

export type Figure = 'walk' | 'ranks' | 'table' | 'seats' | 'opens' | 'often' | 'sizes';
export interface Lesson {
  id: string; title: string;
  /** The heading it sits under, in a topic with many lessons. */
  part?: string;
  /** The version that added it to a School with players in it. It never calls back a player who is in a later section. */
  since?: string;
  /** The one thing to remember. */
  idea: string;
  points: string[];
  figure?: Figure;
  /** `hand`: the seat and the action so far. The page then draws the table, with the action one line per step. */
  example?: { hole?: [Card, Card]; board?: Card[]; hand?: Pick<HandSpot, 'pos' | 'acts' | 'seats' | 'stacks'>; text: string };
  spots: Spot[];
  /** One habit to practise at the table. */
  tryIt: string;
}
export interface Topic { id: string; title: string; icon: string; lessons: Lesson[] }

/** The sections (owner, 24 Dec 2026), in the order to learn them: a lesson uses only words that it or an earlier one explains.
    Practice (src/learn/drills.ts) has no lessons, and sits before Exercises on the page. */
export const TOPICS: Topic[] = [
  { id: 'rules', title: 'Rules', icon: 'book', lessons: RULES },
  { id: 'basic', title: 'Basic strategy', icon: 'cards', lessons: BASIC },
  { id: 'math', title: 'Math', icon: 'sigma', lessons: MATH },
  { id: 'advanced', title: 'Advanced strategy', icon: 'bolt', lessons: [...ADVANCED, ...DEEP_ADVANCED] },
  { id: 'people', title: 'People', icon: 'person', lessons: [...PEOPLE, ...DEEP_PEOPLE] },
  { id: 'exercises', title: 'Exercises', icon: 'flag', lessons: EXERCISES },
];

export const LESSONS: Lesson[] = TOPICS.flatMap((t) => t.lessons);
export const topicOf = (id: string) => TOPICS.find((t) => t.lessons.some((l) => l.id === id));
export const nextAfter = (id: string): Lesson | undefined => LESSONS[LESSONS.findIndex((l) => l.id === id) + 1];
