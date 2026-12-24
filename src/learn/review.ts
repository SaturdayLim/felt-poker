/* The questions a player answered wrong, and the day each one comes back. A wrong answer puts a question on the list for today.
   A right answer sends it to the next day, then 3 days on; the third one takes it off. So one lucky answer straight after a
   miss does not clear it. A practice question comes back with new cards. It belongs to the phone, like the lesson scores. */
import { LESSONS } from './lessons';
import { deal1, drillOf } from './drills';
import { EVENT, spotKey, useKept, type Asked } from './progress';

/** `n`: right answers on due days since the last miss. `due`: the day number it comes back. */
export interface Item { n: number; due: number }
export type List = Record<string, Item>;
/** Days to wait after the first and the second right answer. */
export const WAIT = [1, 3];
/** The questions in one review, so it stays short. */
export const REVIEW_SIZE = 10;

const KEY = 'felt-learn-review', OLD = 'felt-learn-missed';
/** The calendar day on this phone, as a number: an evening and the next morning are two days. */
export const dayOf = (t: number | Date = Date.now()): number => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

const ASKED = new Map<string, Asked>(LESSONS.flatMap((lesson) => lesson.spots.map((spot): [string, Asked] => { const key = spotKey(lesson.id, spot); return [key, { key, lesson, spot }]; })));
const known = (key: string) => ASKED.has(key) || drillOf(key) !== null;

/** The list from the store. Before 1.26.0 it was an array of keys: those are due now. */
export function cleanList(v: unknown): List {
  if (Array.isArray(v)) return Object.fromEntries(v.filter((k): k is string => typeof k === 'string' && known(k)).map((k) => [k, { n: 0, due: 0 }]));
  if (!v || typeof v !== 'object') return {};
  return Object.fromEntries(Object.entries(v as Record<string, Item | null>).filter(([k, x]) => known(k) && typeof x?.n === 'number' && typeof x.due === 'number')) as List;
}
/** The list after one answer. */
export function answered(list: List, key: string, right: boolean, today: number): List {
  const { [key]: was, ...rest } = list;
  if (!right) return { ...rest, [key]: { n: 0, due: today } };
  if (!was) return list;
  // a right answer before its day changes nothing
  if (was.due > today) return list;
  return was.n < WAIT.length ? { ...rest, [key]: { n: was.n + 1, due: today + WAIT[was.n] } } : rest;
}
/** The questions to answer today, the longest wait first. */
export const dueKeys = (list: List, today: number): string[] => Object.keys(list).filter((k) => list[k].due <= today).sort((a, b) => list[a].due - list[b].due);
/** A review question from its key: the lesson question, or a new practice question of the same kind. */
export function ask(key: string): Asked | null {
  const d = drillOf(key);
  if (!d) return ASKED.get(key) ?? null;
  const q = deal1(d.id, d.kinds);
  return { key, spot: q.spot, lesson: LESSONS.find((l) => l.id === q.lesson)! };
}

export const readList = (): List => { try { return cleanList(JSON.parse(localStorage.getItem(KEY) ?? localStorage.getItem(OLD) ?? '{}')); } catch { return {}; } };
export function mark(key: string, right: boolean) {
  try { localStorage.setItem(KEY, JSON.stringify(answered(readList(), key, right, dayOf()))); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}
export const dealReview = (): Asked[] => dueKeys(readList(), dayOf()).slice(0, REVIEW_SIZE).flatMap((k) => ask(k) ?? []);
/** How many questions are due today, and how many come back on a later day. */
export function useReview(): { due: number; later: number } {
  const list = useKept(readList), due = dueKeys(list, dayOf()).length;
  return { due, later: Object.keys(list).length - due };
}
