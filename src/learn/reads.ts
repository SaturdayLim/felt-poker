/* The lesson for each weakness that Felt reads in a player's own hands (src/report/reads.ts). It sits here and not in the
   reads, because the exported report shares those and has no lessons. A test holds each key to a real lesson. */
import type { Read, ReadKey } from '../report/reads';
import { LESSONS, type Lesson } from './lessons';

export const LESSON_FOR: Record<Exclude<ReadKey, 'goodAnswers'>, string> = {
  weakHands: 'starting', vpipHigh: 'starting', vpipLow: 'position', raisePre: 'open',
  looseCalls: 'letgo', showdowns: 'letgo', tightFolds: 'price', foldCbet: 'price',
  missedBets: 'value', passive: 'value', smallBets: 'value', cbet: 'cbet', badBluffs: 'bluff', bbFold: 'blinds',
};
/** The lesson that works on this read. None for a strength. */
export const lessonFor = (r: Pick<Read, 'key' | 'kind'>): Lesson | undefined =>
  (r.kind === 'weakness' ? LESSONS.find((l) => l.id === (LESSON_FOR as Record<string, string>)[r.key]) : undefined);
