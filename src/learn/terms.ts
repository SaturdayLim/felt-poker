/* Finds the poker words in a text, so the page can turn each into a link to its meaning. Pure functions, no React. No
   lookbehind in the pattern: Safari before 16.4 refuses it, and Nightcap runs from iOS 16.2. */
import { WORDS, type Word } from './words';

export const TERMS: Word[] = WORDS.flatMap((g) => g.words).filter((x) => x.m);
// the longest pattern first, so "flush draw" is a draw and "check-raise" is not a check
const ORDER = [...TERMS].sort((a, b) => b.m!.length - a.m!.length);
const FIRST = (xs: Word[]) => new RegExp(`(^|[^\\w-])(?:${xs.map((x) => `(${x.m})`).join('|')})(?![\\w-])`, 'gi');
const ALL = FIRST(ORDER);

export interface Piece { t: string; word?: Word }
/** The text in pieces. `seen` holds the words that are a link already (or need none): each word is a link once. */
export function pieces(text: string, seen: Set<string> = new Set(), basic = false): Piece[] {
  const out: Piece[] = [];
  let from = 0, m: RegExpExecArray | null;
  ALL.lastIndex = 0;
  while ((m = ALL.exec(text))) {
    const word = ORDER[m.slice(2).findIndex((x) => x !== undefined)], a = m.index + m[1].length, b = m.index + m[0].length;
    if (seen.has(word.w) || (word.basic && !basic)) continue;
    seen.add(word.w);
    if (a > from) out.push({ t: text.slice(from, a) });
    out.push({ t: text.slice(a, b), word });
    from = b;
  }
  if (from < text.length) out.push({ t: text.slice(from) });
  return out;
}
/** The words a text uses. */
export const wordsIn = (text: string): Word[] => pieces(text, new Set(), true).flatMap((p) => (p.word ? [p.word] : []));
