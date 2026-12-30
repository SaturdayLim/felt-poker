/* A lesson as a row of cards: what each card holds, and how the player steps through them (owner, 30 Dec 2026). Pure
   functions, no React: src/screens/LessonFlow.tsx draws the cards. A lesson has 5 to 7 steps, one part of the progress bar
   each. The questions are one step, and each question is a card of its own. */
import type { Card } from '../types';
import type { Figure, Lesson } from './lessons';
import type { More } from './more';
import { BB, SB, actGroups, streetLines, tableOf, type Scene } from './spots';

/** One moment of the walkthrough: the table as it stands, and what just happened. */
export interface Frame {
  say: string;
  /** The hand so far. A street that has just begun is an empty list. */
  hand?: Scene;
  hole?: Card[]; board?: Card[];
  /** The seats that act in this frame. */
  hot: string[];
}
export interface HandPart { hand?: Scene; hole?: Card[]; board?: Card[]; text: string }
export type Step =
  | { k: 'hook' }
  | { k: 'part'; more: More }
  | { k: 'points'; head: string; points: string[] }
  | { k: 'figure'; kind: Figure }
  /** The first hand of the course, told in its own words (the walk figure). */
  | { k: 'tour'; frames: number }
  /** `end` is the card of the explanation that the hand belongs to: its points and rule show on the last moment. */
  | { k: 'play'; head: string; frames: Frame[]; end?: More }
  | { k: 'quiz'; of: number }
  | { k: 'recap' };

const STREET = ['', 'The flop comes', 'The turn comes', 'The river comes'];
const cardsAt = (board: Card[] | undefined, street: number) => (street > 0 && board ? board.slice(0, street + 2) : undefined);

/** A hand as frames: the start, each action, each new street, and the lesson at the end. Neighbours who do the same thing act in
    one frame, with the words of the written log. */
export function framesOf({ hand, hole, board, text }: HandPart): Frame[] {
  if (!hand) {
    const out: Frame[] = [];
    if (hole) out.push({ say: 'These are your two cards.', hole, hot: [] });
    for (let i = 1; board && i + 2 <= board.length; i++) out.push({ say: `${STREET[i]}.`, hole, board: cardsAt(board, i), hot: [] });
    return [...out, { say: text, hole, board, hot: [] }];
  }
  const blind = (p: string, n: number) => (hand.pos === p ? `You put in ${n} as the ${p}` : `The ${p} puts in ${n}`);
  const out: Frame[] = [{ say: `${blind('SB', SB)}. ${blind('BB', BB)}.`, hand: { ...hand, acts: [[]] }, hole, hot: ['SB', 'BB'] }];
  hand.acts.forEach((street, i) => {
    const done = hand.acts.slice(0, i), shown = cardsAt(board, i);
    if (i > 0) { const now = { ...hand, acts: [...done, []] }; out.push({ say: `${STREET[i]}. There are ${tableOf(now).pot} chips in the pot.`, hand: now, hole, board: shown, hot: [] }); }
    let n = 0;
    const lines = streetLines(hand, street);
    actGroups(street).forEach((g, k) => {
      n += g.who.length;
      out.push({ say: lines[k], hand: { ...hand, acts: [...done, street.slice(0, n)] }, hole, board: shown, hot: g.who });
    });
  });
  return [...out, { say: text, hand, hole, board: cardsAt(board, hand.acts.length - 1), hot: [hand.pos] }];
}

/** The steps of a lesson. A lesson with no example plays the hand of its own explanation, if there is one. */
export function stepsOf(lesson: Lesson, more: More[] | undefined, tour: number): Step[] {
  const ex = lesson.example, half = Math.ceil(lesson.points.length / 2);
  const played = ex || lesson.figure === 'walk' ? undefined : more?.find((m) => m.hand);
  const parts: Step[] = more
    ? more.map((m) => (m === played ? { k: 'play', head: m.head, frames: framesOf(m), end: m } : { k: 'part', more: m }))
    : [{ k: 'points', head: 'What to know', points: lesson.points.slice(0, half) }, { k: 'points', head: 'What else counts', points: lesson.points.slice(half) }];
  return [
    { k: 'hook' },
    ...(lesson.figure === 'walk' ? [{ k: 'tour', frames: tour } as const] : []),
    ...parts,
    ...(lesson.figure && lesson.figure !== 'walk' ? [{ k: 'figure', kind: lesson.figure } as const] : []),
    ...(ex ? [{ k: 'play', head: ex.hand ? 'Play the hand' : 'Watch the cards come', frames: framesOf(ex) } as const] : []),
    { k: 'quiz', of: lesson.spots.length },
    { k: 'recap' },
  ];
}

/** One card on the screen. `step` is its part of the bar, and `q` the question it asks. */
export interface Screen { step: number; q?: number; frames: number }
export const screensOf = (steps: Step[]): Screen[] => steps.flatMap((s, step): Screen[] => (
  s.k === 'quiz' ? Array.from({ length: s.of }, (_, q) => ({ step, q, frames: 1 })) : [{ step, frames: s.k === 'play' ? s.frames.length : s.k === 'tour' ? s.frames : 1 }]));

export interface Flow {
  /** The card on the screen, and the one before it (it is still on its way out). */
  at: number; from: number;
  /** Where each walkthrough stands, by card. */
  frame: Record<number, number>;
  /** The answer marked for each question, before the check. */
  chosen: Record<number, number>;
  /** The answer checked for each question. A skipped question has none. */
  picks: Record<number, number>;
  skipped: Record<number, true>;
  /** Goes up with Try again, so the questions start clean. */
  round: number;
}
export type Act =
  /** The main button: the next moment of a walkthrough, then the next card. */
  | { do: 'next' }
  | { do: 'back' }
  /** A swipe: a card at a time, also in a walkthrough. */
  | { do: 'turn'; by: 1 | -1 }
  /** A press in the list of cards: any card, also past an open question. */
  | { do: 'jump'; to: number }
  /** Marks an answer. It can change until the check. */
  | { do: 'choose'; q: number; i: number }
  | { do: 'check' }
  | { do: 'skip' }
  | { do: 'again' };
export const START: Flow = { at: 0, from: 0, frame: {}, chosen: {}, picks: {}, skipped: {}, round: 0 };

const settled = (f: Flow, s: Screen) => s.q === undefined || f.picks[s.q] !== undefined || !!f.skipped[s.q];
/** A question needs an answer or a skip before the next card. */
export const canTurn = (f: Flow, screens: Screen[], by: 1 | -1): boolean =>
  (by < 0 ? f.at > 0 : f.at < screens.length - 1 && settled(f, screens[f.at]));

export function flow(screens: Screen[]) {
  const move = (f: Flow, to: number): Flow => ({ ...f, at: to, from: f.at });
  return (f: Flow, a: Act): Flow => {
    const s = screens[f.at], frame = f.frame[f.at] ?? 0;
    switch (a.do) {
      case 'next': return frame < s.frames - 1 ? { ...f, frame: { ...f.frame, [f.at]: frame + 1 } } : canTurn(f, screens, 1) ? move(f, f.at + 1) : f;
      case 'back': return frame > 0 ? { ...f, frame: { ...f.frame, [f.at]: frame - 1 } } : canTurn(f, screens, -1) ? move(f, f.at - 1) : f;
      case 'turn': return canTurn(f, screens, a.by) ? move(f, f.at + a.by) : f;
      case 'jump': return a.to === f.at || !screens[a.to] ? f : move(f, a.to);
      case 'choose': return f.picks[a.q] === undefined ? { ...f, chosen: { ...f.chosen, [a.q]: a.i } } : f;
      case 'check': return s.q === undefined || f.picks[s.q] !== undefined || f.chosen[s.q] === undefined ? f : { ...f, picks: { ...f.picks, [s.q]: f.chosen[s.q] } };
      case 'skip': return s.q === undefined || settled(f, s) ? f : move({ ...f, skipped: { ...f.skipped, [s.q]: true } }, f.at + 1);
      case 'again': return { ...move(f, screens.findIndex((x) => x.q === 0)), chosen: {}, picks: {}, skipped: {}, round: f.round + 1 };
    }
  };
}

/** How full each part of the bar is, from 0 to 1. */
export function progressOf(f: Flow, screens: Screen[]): number[] {
  const now = screens[f.at], steps = screens[screens.length - 1].step + 1;
  return Array.from({ length: steps }, (_, i) => {
    if (i !== now.step) return i < now.step ? 1 : 0;
    if (now.q !== undefined) { const of = screens.filter((s) => s.step === i).length; return (now.q + (settled(f, now) ? 1 : 0.3)) / of; }
    return ((f.frame[f.at] ?? 0) + 1) / now.frames;
  });
}
