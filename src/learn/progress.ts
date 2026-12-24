/* What this phone has learned: the lessons finished, with the answers right at the first try. It belongs to the phone, so
   it is not in the store, in a backup or in Erase all data. */
import { useEffect, useState } from 'react';
import { LESSONS, type Lesson } from './lessons';
import type { Spot } from './spots';

const KEY = 'felt-learn', EVENT = 'felt-learn';
export type Done = Record<string, number>;
/** The score of a lesson read to the end with no questions answered. It counts as done; any real score replaces it. */
export const READ = -1;
export function cleanDone(v: unknown): Done {
  if (!v || typeof v !== 'object') return {};
  return Object.fromEntries(Object.entries(v as Record<string, unknown>).filter(([k, n]) => typeof n === 'number' && LESSONS.some((l) => l.id === k))) as Done;
}
export const readDone = (): Done => { try { return cleanDone(JSON.parse(localStorage.getItem(KEY) ?? '{}')); } catch { return {}; } };
/** Keeps the best score of a lesson. */
export function finish(id: string, right: number) {
  const d = readDone();
  try { localStorage.setItem(KEY, JSON.stringify({ ...d, [id]: Math.max(d[id] ?? READ, right) })); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}
/** The first lesson not finished yet, in order. Undefined when all are done. */
export const nextLesson = (d: Done): Lesson | undefined => LESSONS.find((l) => d[l.id] === undefined);

/* The lesson questions answered wrong at the first try, kept until they are answered right. A question is known by what it
   asks, not by its place: a question that changes in a later version leaves the list. */
const MISS = 'felt-learn-missed';
export function spotKey(lesson: string, s: Spot): string {
  const what = JSON.stringify(s.kind === 'hand' ? [s.ask, s.pos, s.hole, s.board, s.acts, s.stacks] : s.kind === 'showdown' || s.kind === 'better' ? [s.ask, s.board, s.a, s.b] : [s.ask, s.hole, s.board]);
  let h = 5381;
  for (let i = 0; i < what.length; i++) h = ((h * 33) ^ what.charCodeAt(i)) >>> 0;
  return `${lesson}:${h.toString(36)}`;
}
export interface Missed { key: string; lesson: Lesson; spot: Spot }
export const missedFrom = (v: unknown): Missed[] => (Array.isArray(v) ? LESSONS.flatMap((lesson) => lesson.spots.map((spot) => ({ key: spotKey(lesson.id, spot), lesson, spot }))).filter((m) => v.includes(m.key)) : []);
/** Questions from the finished lessons, in a new order each time. `r` gives numbers from 0 to 1. */
export function mixedFrom(done: Done, max = 10, r: () => number = Math.random): Missed[] {
  const all = LESSONS.filter((l) => done[l.id] !== undefined).flatMap((lesson) => lesson.spots.map((spot) => ({ key: spotKey(lesson.id, spot), lesson, spot })));
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all.slice(0, max);
}
export const readMissed = (): Missed[] => { try { return missedFrom(JSON.parse(localStorage.getItem(MISS) ?? '[]')); } catch { return []; } };
/** A right answer takes the question off the list; a wrong one puts it on. Lesson scores do not change here. */
export function mark(key: string, right: boolean) {
  const keys = readMissed().map((m) => m.key).filter((k) => k !== key);
  try { localStorage.setItem(MISS, JSON.stringify(right ? keys : [...keys, key])); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}

export const useDone = (): Done => useKept(readDone);
export const useMissed = (): Missed[] => useKept(readMissed);
function useKept<T>(read: () => T): T {
  const [d, set] = useState(read);
  useEffect(() => {
    const on = () => set(read());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [read]);
  return d;
}
