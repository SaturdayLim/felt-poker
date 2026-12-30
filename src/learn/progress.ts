/* What this phone has learned: the lessons finished, with the answers right at the first try. It belongs to the phone, so
   it is not in the store, in a backup or in Erase all data. */
import { useEffect, useState } from 'react';
import { LESSONS, TOPICS, type Lesson, type Topic } from './lessons';
import { KEPT } from './kept';
import type { Spot } from './spots';

const KEY = 'felt-learn';
export const EVENT = 'felt-learn';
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

/** A question is known by what it asks, not by its place: a question that changes in a later version leaves the list. */
export function spotKey(lesson: string, s: Spot): string {
  const what = JSON.stringify(s.kind === 'hand' ? [s.ask, s.pos, s.hole, s.board, s.acts, s.stacks] : s.kind === 'showdown' || s.kind === 'better' ? [s.ask, s.board, s.a, s.b] : s.hand ? [s.ask, s.hand, s.steps, s.hole, s.board] : s.steps ? [s.ask, s.steps, s.board] : [s.ask, s.hole, s.board]);
  let h = 5381;
  for (let i = 0; i < what.length; i++) h = ((h * 33) ^ what.charCodeAt(i)) >>> 0;
  const key = `${lesson}:${h.toString(36)}`;
  return KEPT[key] ?? key;
}
/** A question on its way to the page, with the lesson that explains it. */
export interface Asked { key: string; lesson: Lesson; spot: Spot }
const shuffled = <T,>(xs: T[], r: () => number): T[] => {
  const all = [...xs];
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all;
};
const asked = (lesson: Lesson): Asked[] => lesson.spots.map((spot) => ({ key: spotKey(lesson.id, spot), lesson, spot }));
/** Questions from the finished lessons, in a new order each time. `r` gives numbers from 0 to 1. */
export const mixedFrom = (done: Done, max = 10, r: () => number = Math.random): Asked[] => shuffled(LESSONS.filter((l) => done[l.id] !== undefined).flatMap(asked), r).slice(0, max);

/* The quiz of a section: one question from each of six lessons. A player who knows the section can start with it. */
export const QUIZ_SIZE = 6, QUIZ_PASS = 5;
export const hasQuiz = (t: Topic): boolean => t.lessons.length >= QUIZ_SIZE;
export const quizFrom = (t: Topic, r: () => number = Math.random): Asked[] => shuffled(t.lessons, r).slice(0, QUIZ_SIZE).map((l) => shuffled(asked(l), r)[0]);

const QUIZ = 'felt-learn-quiz';
/** The best score of each section quiz taken. */
export const readQuiz = (): Done => {
  try {
    const v = JSON.parse(localStorage.getItem(QUIZ) ?? '{}');
    return Object.fromEntries(TOPICS.flatMap((t) => (typeof v?.[t.id] === 'number' ? [[t.id, v[t.id]]] : [])));
  } catch { return {}; }
};
export function finishQuiz(topic: string, right: number) {
  const d = readQuiz();
  try { localStorage.setItem(QUIZ, JSON.stringify({ ...d, [topic]: Math.max(d[topic] ?? 0, right) })); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}

/** What to do next: the first lesson not finished, or the quiz of a section with all its lessons done. A section
    with a passed quiz is done, also when its lessons are not. A quiz, or a lesson that came with an update, never calls a
    player back who is in a later section already. The lessons left over come at the end. Undefined when all is done. */
export type Step = { kind: 'lesson'; lesson: Lesson; topic: Topic } | { kind: 'quiz'; topic: Topic };
export function nextStep(done: Done, quiz: Done): Step | undefined {
  const on = (t: Topic) => t.lessons.some((l) => done[l.id] !== undefined);
  for (const [i, topic] of TOPICS.entries()) {
    if (quiz[topic.id] >= QUIZ_PASS) continue;
    const ahead = TOPICS.slice(i + 1).some(on), lesson = topic.lessons.find((l) => done[l.id] === undefined && !(ahead && l.since));
    if (lesson) return { kind: 'lesson', lesson, topic };
    if (hasQuiz(topic) && quiz[topic.id] === undefined && !ahead) return { kind: 'quiz', topic };
  }
  for (const topic of TOPICS) { const lesson = topic.lessons.find((l) => done[l.id] === undefined); if (lesson) return { kind: 'lesson', lesson, topic }; }
  return undefined;
}

/* The last answers in each practice, newest last, as 1 (right) and 0. */
const DRILL = 'felt-learn-drills', LAST = 20;
export function readDrills(): Record<string, string> {
  try {
    const v = JSON.parse(localStorage.getItem(DRILL) ?? '{}');
    return Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).filter((x): x is [string, string] => typeof x[1] === 'string' && /^[01]+$/.test(x[1])));
  } catch { return {}; }
}
export function keepDrill(id: string, right: boolean) {
  const d = readDrills();
  try { localStorage.setItem(DRILL, JSON.stringify({ ...d, [id]: `${d[id] ?? ''}${right ? 1 : 0}`.slice(-LAST) })); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}

export const useDrills = (): Record<string, string> => useKept(readDrills);
export const useDone = (): Done => useKept(readDone);
export const useQuiz = (): Done => useKept(readQuiz);
export function useKept<T>(read: () => T): T {
  const [d, set] = useState(read);
  useEffect(() => {
    const on = () => set(read());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [read]);
  return d;
}
