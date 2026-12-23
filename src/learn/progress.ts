/* What this phone has learned: the lessons finished, with the answers right at the first try. It belongs to the phone, so
   it is not in the store, in a backup or in Erase all data. */
import { useEffect, useState } from 'react';
import { LESSONS, type Lesson } from './lessons';

const KEY = 'felt-learn', EVENT = 'felt-learn';
export type Done = Record<string, number>;
export function cleanDone(v: unknown): Done {
  if (!v || typeof v !== 'object') return {};
  return Object.fromEntries(Object.entries(v as Record<string, unknown>).filter(([k, n]) => typeof n === 'number' && LESSONS.some((l) => l.id === k))) as Done;
}
export const readDone = (): Done => { try { return cleanDone(JSON.parse(localStorage.getItem(KEY) ?? '{}')); } catch { return {}; } };
/** Keeps the best score of a lesson. */
export function finish(id: string, right: number) {
  const d = readDone();
  try { localStorage.setItem(KEY, JSON.stringify({ ...d, [id]: Math.max(d[id] ?? 0, right) })); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}
/** The first lesson not finished yet, in order. Undefined when all are done. */
export const nextLesson = (d: Done): Lesson | undefined => LESSONS.find((l) => d[l.id] === undefined);

export function useDone(): Done {
  const [d, set] = useState(readDone);
  useEffect(() => {
    const on = () => set(readDone());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return d;
}
