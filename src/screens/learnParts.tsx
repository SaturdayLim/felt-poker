/* The parts that every page of School shares: poker words with a meaning, a question, a hand on the table and the figures. */
import { Fragment, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Cards, Disclose, Icon, NumericText, Sheet } from '../components/ui';
import { SPRING, calm, spring } from '../lib/motion';
import { RANKS, bestHand } from '../lib/cards';
import type { Card } from '../types';
import type { Figure, Lesson } from '../learn/lessons';
import { STREETS, openFrom, optionLabel, streetLines, plainSpot, type Grade, type HandSpot, type Spot } from '../learn/spots';
import type { Word } from '../learn/words';
import { TERMS, pieces } from '../learn/terms';
import { Often, Piles, Sizes, TablePic, WhyPic, WordPic } from './learnPics';

export const FIGURE_TITLE: Record<Figure, string> = { walk: 'See one hand, step by step', ranks: 'All hands in order', table: 'The table', seats: 'Who acts when', opens: 'Starting hands chart', often: 'How often, side by side', sizes: 'Bet sizes and their price' };

/* ------------------------------- words with a meaning ------------------------------- */

/** On in the Rules lessons: check, call, raise, fold, bet, pot and board are links too. */
export const Basic = createContext(false);
/** Opens the meaning of a word. */
const Meaning = createContext<(w: Word, basic: boolean) => void>(() => undefined);

/** Holds the one sheet that shows what a poker word means. The sheet sits outside the cards, so a swipe on it never turns a card. */
export function Meanings({ children }: { children: ReactNode }) {
  const [on, setOn] = useState<{ w: Word; basic: boolean } | null>(null);
  const show = useCallback((w: Word, basic: boolean) => setOn({ w, basic }), []);
  return (
    <Meaning.Provider value={show}>
      {children}
      <Sheet open={!!on} onClose={() => setOn(null)} title={on?.w.w}>
        {on && (
          <Basic.Provider value={on.basic}>
            {/* a word inside a meaning opens in the same sheet */}
            <Swap key={on.w.w} first={false}><div className="felt-learn-mean"><WordPic w={on.w} /><T not={[on.w.w]}>{on.w.t}</T></div></Swap>
          </Basic.Provider>
        )}
      </Sheet>
    </Meaning.Provider>
  );
}

/** Cards such as A-K or 10-9-8 never break at the end of a line. */
const CARDS_IN_TEXT = /((?:10|[2-9AKQJ])(?:-(?:10|[2-9AKQJ])\b)+)/;
const whole = (t: string) => t.split(CARDS_IN_TEXT).map((x, i) => (i % 2 ? <span key={i} className="felt-nobreak">{x}</span> : x));

/** The figures of a text in bold: 30, 1,200, +5, 25%. Not a card (a 10, an 8, 10-9) and not 10s. */
const FIGURE = /(^|[^\w.,+-])(\+?\d[\d,]*\d%?|\d%?)(?![\w-]|[.,]\d)/g;
const CARD_BEFORE = /(?:^|\s)(?:a|an|the|any|your|every|another|second|third|or)$/i;
export function figures(t: string): { t: string; b?: true }[] {
  const out: { t: string; b?: true }[] = [];
  let from = 0;
  for (const m of t.matchAll(FIGURE)) {
    const at = m.index! + m[1].length;
    if (CARD_BEFORE.test(t.slice(0, m.index! + m[1].length).trimEnd()) && !m[2].endsWith('%')) continue;
    if (at > from) out.push({ t: t.slice(from, at) });
    out.push({ t: m[2], b: true });
    from = at + m[2].length;
  }
  if (from < t.length) out.push({ t: t.slice(from) });
  return out;
}

/** A text with its poker words as links. A press opens the meaning in a sheet at the bottom, and the reader keeps the place.
    The words in a meaning are links too, but not the word it explains. */
export function T({ as: Tag = 'p', className, children, pieces: given, not = [], bold }: { /** Shows the figures in bold. */ bold?: boolean; as?: 'p' | 'h2' | 'span'; className?: string; children: string; pieces?: ReturnType<typeof pieces>; not?: string[] }) {
  const basic = useContext(Basic), show = useContext(Meaning), own = not.join();
  const parts = useMemo(() => given ?? pieces(children, new Set(own.split(',')), basic), [given, children, basic, own]);
  return (
    <Tag className={className}>
      {parts.map((p, i) => {
        // a full stop or a comma stays on the line of the word before it
        const mark = (k: number) => (parts[k] && !parts[k].word ? /^[.,:?!)]+/.exec(parts[k].t)?.[0] ?? '' : '');
        if (!p.word) { const t = p.t.slice(i && parts[i - 1].word ? mark(i).length : 0); return <Fragment key={i}>{bold ? figures(t).map((x, k) => (x.b ? <b key={k} className="felt-tnum">{x.t}</b> : <Fragment key={k}>{whole(x.t)}</Fragment>)) : whole(t)}</Fragment>; }
        const link = <button type="button" className="felt-learn-term" data-press="none" aria-haspopup="dialog" onClick={() => show(p.word!, basic)}>{p.t}</button>;
        return mark(i + 1) ? <span key={i} className="felt-nobreak">{link}{mark(i + 1)}</span> : <Fragment key={i}>{link}</Fragment>;
      })}
    </Tag>
  );
}

/* ------------------------------- a question ------------------------------- */

interface Answer { label: string; g: Grade; tag: string; why: string }
const HAND_TAG: Record<Grade, string> = { green: 'Good', blue: 'Think again', red: 'Avoid' };

export function answersOf(s: Spot): Answer[] {
  if (s.kind === 'hand') return s.options.map((o) => ({ label: optionLabel(s, o), g: o.g, tag: HAND_TAG[o.g], why: o.why }));
  if (s.kind === 'choice') return s.options.map((o) => ({ label: o.label, g: o.right ? 'green' : 'red', tag: o.right ? 'Right' : 'No', why: o.why }));
  if (s.kind === 'better') return ['Hand 1', 'Hand 2'].map((label, i) => ({ label, g: (s.share > 0.5) === (i === 0) ? 'green' : 'red', tag: (s.share > 0.5) === (i === 0) ? 'Right' : 'No', why: s.why }));
  const a = bestHand([...s.board, ...s.a])!.score, b = bestHand([...s.board, ...s.b])!.score;
  const win = a === b ? 2 : a > b ? 0 : 1;
  return ['Hand 1', 'Hand 2', 'Split the pot'].map((label, i) => ({ label, g: i === win ? 'green' : 'red', tag: i === win ? 'Right' : 'No', why: s.why }));
}

/** One question. A press marks an answer, and it can change until Check Answer. The check gives each choice its grade and opens the
    verdict under them: green or red (blue for a play that needs more thought), with the reason and the cards that decide it.
    After that, a press on another choice shows its reason in the same place. */
export function Question({ spot, label, lesson, was, chosen, onChoose, onLesson, onAnswer, next, flat }: {
  spot: Spot; label?: string;
  /** The lesson that explains it. It shows after the answer, because a title can give the answer away. A wrong answer offers it. */
  lesson?: Lesson; onLesson?: () => void;
  /** The answer that was checked. */
  was?: number;
  /** The answer marked on a card of a lesson, where the card holds the button and the state. */
  chosen?: number; onChoose?: (i: number) => void;
  onAnswer?: (right: boolean, picked: number) => void; next?: { label: string; run: () => void };
  /** On a card of a lesson: no panel and no button of its own. */
  flat?: boolean;
}) {
  const answers = useMemo(() => answersOf(spot), [spot]);
  const [own, setOwn] = useState(was), mark = flat ? chosen : own;
  const [seen, setSeen] = useState<number>();
  const done = was !== undefined, look = seen ?? was;
  const shared = new Set(answers.map((a) => a.why)).size === 1;
  const press = (i: number) => { if (done) { if (!shared) setSeen(i); } else { setOwn(i); onChoose?.(i); } };
  // the verdict comes into view when it opens under the edge
  const verdict = useRef<HTMLDivElement>(null), before = useRef(done);
  useEffect(() => {
    if (before.current === done) return;
    before.current = done;
    if (!done) return;
    const t = setTimeout(() => verdict.current?.scrollIntoView({ block: 'nearest', behavior: calm() || document.documentElement.hasAttribute('data-motion-off') ? 'auto' : 'smooth' }), calm() ? 0 : 360);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <section className={flat ? 'felt-learn-q' : 'sat-glass sat-card felt-learn-q'} aria-label={label}>
      {label && !flat && <span className="sat-small sat-muted">{label}</span>}
      {spot.kind === 'hand' && <HandTable s={spot} tight={flat} />}
      {spot.kind === 'choice' && spot.hand && <Scene s={{ ...spot.hand, hole: spot.hole, board: spot.board }} tight={flat} />}
      {spot.kind === 'choice' && !spot.hand && (spot.hole || spot.board) && <TableCards hole={spot.hole} board={spot.board} />}
      {spot.kind === 'choice' && spot.chips && <Piles of={[['In the pot', spot.chips.pot], [spot.chips.call ? 'Their bet' : 'Your bet', spot.chips.bet], ...(spot.chips.call ? [['Your call', spot.chips.bet] as [string, number]] : [])]} />}
      {(spot.kind === 'showdown' || spot.kind === 'better') && (
        <>
          {spot.board.length > 0 && <TableCards board={spot.board} />}
          <div className="felt-learn-cards"><CardSet label="Hand 1" cards={spot.a} /><CardSet label="Hand 2" cards={spot.b} /></div>
        </>
      )}
      {spot.kind === 'choice' && spot.steps && <Lines of={spot.steps} />}
      <T as="h2" className="sat-h3">{spot.ask}</T>
      <div className="felt-learn-answers" role="group" aria-label="Answers">
        {answers.map((a, i) => (
          <div key={a.label} className="felt-learn-answer" data-g={done ? a.g : undefined} data-picked={(done && was === i) || undefined} data-mark={(!done && mark === i) || undefined}>
            <button type="button" className="felt-learn-pick" onClick={() => press(i)} aria-pressed={(done ? look : mark) === i}>
              <span>{a.label}</span>
              {done && <b className="felt-learn-tag">{was === i && <Icon name={a.g === 'green' ? 'check' : 'close'} size={16} stroke={2.6} />}{a.tag}</b>}
            </button>
          </div>
        ))}
      </div>
      <div role="status" ref={verdict} className="felt-learn-room">
        <Disclose open={done}>{look !== undefined && <Verdict key={look} spot={spot} answers={answers} at={look} own={look === was} shared={shared} />}</Disclose>
      </div>
      {lesson && <Disclose open={done}>{done && (answers[was].g === 'green'
        ? <p className="sat-small sat-muted">From the lesson: {lesson.title}</p>
        : <button type="button" className="sat-btn sat-btn--block" onClick={onLesson}>Read: {lesson.title}</button>)}</Disclose>}
      {next && (
        <div className="felt-learn-check">
          <button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" aria-disabled={(!done && mark === undefined) || undefined} data-why={!done && mark === undefined ? 'Pick an answer first.' : undefined}
            onClick={() => { if (done) next.run(); else if (mark !== undefined) onAnswer?.(answers[mark].g === 'green', mark); }}>{done ? next.label : 'Check Answer'}</button>
        </div>
      )}
    </section>
  );
}

/** What the check says: the grade in words, the reason, the better answer when there is one, and the picture that shows why. */
function Verdict({ spot, answers, at, own, shared }: { spot: Spot; answers: Answer[]; at: number; own: boolean; shared: boolean }) {
  const a = answers[at], good = a.g === 'green', better = own && !good ? answers.filter((x) => x.g === 'green') : [];
  return (
    <div className="felt-learn-verdict" data-g={a.g}>
      <h3><span aria-hidden="true"><Icon name={good ? 'check' : 'close'} size={16} stroke={2.8} /></span>{own ? a.tag : `${a.label}: ${a.tag}`}</h3>
      {shared && better.length > 0 && <p>The answer: <b>{better[0].label}</b></p>}
      <T>{a.why}</T>
      {!shared && better.map((x) => <div key={x.label}><b>{x.label}</b><T>{x.why}</T></div>)}
      <WhyPic s={spot} />
    </div>
  );
}

/** Steps of a hand, one line each (owner, 26 Dec 2026). */
export const Lines = ({ of }: { of: string[] }) => <ol className="felt-learn-lines">{of.map((x, i) => <li key={i}><T>{x}</T></li>)}</ol>;
/** The hand before the decision: the table with the bets, what happened on each street, your cards and the choice in plain words. */
const HandTable = ({ s, tight }: { s: HandSpot; tight?: boolean }) => <Scene s={s} say={plainSpot(s)} tight={tight} />;
/** `tight`: the steps of a street run on in one line, so the question, the table and the answers fit one card of a lesson. */
export function Scene({ s, say, tight }: { s: Omit<HandSpot, 'kind' | 'ask' | 'options' | 'hole'> & { hole?: HandSpot['hole'] }; say?: string[]; tight?: boolean }) {
  const show = (of: string[]) => (tight ? <T>{of.join(' ')}</T> : <Lines of={of} />);
  const log = s.acts.map((a, i) => ({ street: STREETS[i], lines: streetLines(s, a) })).filter((x) => x.lines.length);
  return (
    <div className="felt-learn-hand" data-tight={tight || undefined}>
      <TablePic s={s} />
      {log.length > 0 && <dl className="felt-learn-log">{log.map((x) => <div key={x.street}><dt>{x.street}</dt><dd>{show(x.lines)}</dd></div>)}</dl>}
      {s.hole && (say ? <div className="felt-learn-now"><Cards cards={s.hole} />{show(say)}</div> : <CardSet label="You" cards={s.hole} />)}
    </div>
  );
}

function CardSet({ label, cards, board }: { label: string; cards: Card[]; board?: true }) {
  return <div className="felt-learn-set"><T as="span" className="sat-small sat-muted">{label}</T><Cards cards={cards} board={board} /></div>;
}
export function TableCards({ hole, board }: { hole?: Card[]; board?: Card[] }) {
  if (!hole && !board) return null;
  return (
    <div className="felt-learn-cards">
      {hole && <CardSet label="You" cards={hole} />}
      {board && <CardSet label="Board" cards={board} board />}
    </div>
  );
}

/* ------------------------------- figures ------------------------------- */

export const FigureBody = ({ kind }: { kind: Exclude<Figure, 'walk'> }) => (kind === 'table' ? <Table /> : kind === 'ranks' ? <Ranks /> : kind === 'seats' ? <Seats /> : kind === 'often' ? <Often /> : kind === 'sizes' ? <Sizes /> : <Opens />);

const RANK_ROWS: [string, Card[]][] = [
  ['Straight flush', ['9h', '8h', '7h', '6h', '5h']],
  ['Four of a kind', ['Qs', 'Qh', 'Qd', 'Qc', '4s']],
  ['Full house', ['Ts', 'Th', 'Td', '6c', '6s']],
  ['Flush', ['Ad', 'Jd', '8d', '5d', '3d']],
  ['Straight', ['9s', '8d', '7c', '6h', '5s']],
  ['Three of a kind', ['7s', '7h', '7d', 'Kc', '2s']],
  ['Two pair', ['Js', 'Jc', '4h', '4d', 'As']],
  ['Pair', ['Kh', 'Ks', '9d', '6c', '3h']],
  ['High card', ['Ac', 'Js', '8h', '5d', '2c']],
];
export function Ranks() {
  return (
    <>
      <h2 className="sat-h3">Strongest first</h2>
      <ol className="felt-learn-ranks">{RANK_ROWS.map(([name, cards]) => <li key={name}><span>{name}</span><Cards cards={cards} size="sm" /></li>)}</ol>
    </>
  );
}

const WALK: { title: string; text: string[]; pot: number; board: number; hole?: true; other?: true }[] = [
  { title: 'The forced bets', text: ['Four players sit at the table.', 'Two of them must put in chips before the cards come.', 'The SB puts in 1.', 'The BB puts in 2.'], pot: 3, board: 0 },
  { title: 'Your cards', text: ['Each player gets two cards.', 'You look at yours, and nobody else sees them.'], pot: 3, board: 0, hole: true },
  { title: 'Before the flop', text: ['You can match the 2 chips (call), make it more (raise) or give up (fold).', 'You raise to 6.', 'The BB calls, and the others fold.'], pot: 13, board: 0, hole: true },
  { title: 'The flop', text: ['Three shared cards come, and you now have a pair of kings.', 'The BB does not bet (check).', 'You bet 5.', 'The BB calls.'], pot: 23, board: 3, hole: true },
  { title: 'The turn', text: ['One more card comes. It does not help you, but your kings are still good.', 'The BB checks.', 'You bet 12.', 'The BB calls.'], pot: 47, board: 4, hole: true },
  { title: 'The river', text: ['The last card comes.', 'The BB checks.', 'You check too, so the pot stays the same.'], pot: 47, board: 5, hole: true },
  { title: 'The showdown', text: ['Both players show their cards.', 'The BB has a pair of kings too, but your ace beats the 10 beside it.', 'You win 47 chips.'], pot: 47, board: 5, hole: true, other: true },
];
const WALK_BOARD: Card[] = ['Kc', '7d', '2s', '9h', '4c'];
export const WALK_STEPS = WALK.length;
/** One hand from the forced bets to the showdown. The card holds the button that moves it on. */
export function Walk({ i }: { i: number }) {
  const s = WALK[i];
  return (
    <div className="felt-learn-walk">
      <div className="felt-stage"><div className="felt-stage-cloth">
        {s.hole ? <TableCards hole={['Ah', 'Kd']} board={s.board ? WALK_BOARD.slice(0, s.board) : undefined} /> : <Piles of={[['SB', 1], ['BB', 2]]} />}
        {s.other && <CardSet label="BB" cards={['Kh', 'Ts']} />}
        <p className="felt-flow-pot sat-num"><b><NumericText value={s.pot} /></b> chips in the pot</p>
      </div></div>
      <Swap key={i} first={i === 0}><div className="felt-learn-walk" aria-live="polite"><h3 className="sat-h3">{s.title}</h3><Lines of={s.text} /></div></Swap>
    </div>
  );
}

/** The seats clockwise from the button, with the place in the order before and after the flop. */
const TABLE = [['BTN', 4, 6], ['SB', 5, 1], ['BB', 6, 2], ['UTG', 1, 3], ['HJ', 2, 4], ['CO', 3, 5]] as const;
const ORDER = (n: number) => (n === 1 ? 'first' : n === 6 ? 'last' : `number ${n} of 6`);
/** A table of six seen from above. A press on a seat shows what its name means and when it acts. */
function Table() {
  const [k, setK] = useState<string>('BTN');
  const [name, pre, post] = TABLE.find((x) => x[0] === k)!, word = TERMS.find((w) => w.w === name)!;
  return (
    <>
      <div className="felt-learn-table" role="group" aria-label="Seats">
        {TABLE.map(([s], i) => {
          const a = ((60 + i * 60) * Math.PI) / 180;
          return <button key={s} type="button" className="felt-learn-seat" aria-pressed={s === k} style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%` }} onClick={() => setK(s)}>{s}</button>;
        })}
      </div>
      <div aria-live="polite">
        <T key={k} not={[k]}>{word.t}</T>
        <p className="sat-small sat-muted">Before the flop it acts {ORDER(pre)}. After the flop it acts {ORDER(post)}.</p>
      </div>
      <p className="sat-small sat-muted">Press a seat. The turn to act goes round to the left.</p>
    </>
  );
}

function Seats() {
  const row = (title: string, seats: string[]) => (
    <div className="felt-learn-order">
      <h2 className="sat-h3">{title}</h2>
      <ol>{seats.map((p, i) => <li key={p} data-last={i === seats.length - 1 || undefined}><b>{p}</b><span className="sat-small">{i === 0 ? 'first' : i === seats.length - 1 ? 'last' : i + 1}</span></li>)}</ol>
    </div>
  );
  return <>{row('Before the flop', ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'])}{row('After the flop', ['SB', 'BB', 'UTG', 'HJ', 'CO', 'BTN'])}</>;
}

const SEATS = [
  { k: 'early', label: 'UTG', text: 'the first seat' },
  { k: 'middle', label: 'HJ', text: 'the middle' },
  { k: 'late', label: 'CO, SB', text: 'the CO and the SB' },
  { k: 'button', label: 'BTN', text: 'the BTN' },
] as const;
const RANGE = ['early', 'middle', 'late', 'button'];
const GRID = RANKS.flatMap((a, i) => RANKS.map((b, j) => (i === j ? a + b : i < j ? `${a}${b}s` : `${b}${a}o`)));
const combos = (h: string) => (h.length === 2 ? 6 : h[2] === 's' ? 4 : 12);
const handName = (h: string) => { const t = (r: string) => (r === 'T' ? '10' : r); return `${t(h[0])}-${t(h[1])}${h[2] === 's' ? ' of one suit' : h[2] === 'o' ? ' of two suits' : ''}`; };
/** The opening hands by seat: a grid of all 169 starting hands. A finger on the grid names the hand under it. */
export function Opens() {
  const [seat, setSeat] = useState<(typeof SEATS)[number]['k']>('early');
  const [hand, setHand] = useState('AKs');
  const opens = (h: string, k: string = seat) => { const f = RANGE.indexOf(openFrom(h)); return f >= 0 && f <= RANGE.indexOf(k); };
  const share = Math.round((GRID.filter((h) => opens(h)).reduce((n, h) => n + combos(h), 0) / 1326) * 100);
  const at = (e: React.PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect(), c = (v: number, size: number) => Math.min(12, Math.max(0, Math.floor((v / size) * 13)));
    setHand(GRID[c(e.clientY - b.top, b.height) * 13 + c(e.clientX - b.left, b.width)]);
  };
  const step = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 13, ArrowUp: -13 }[e.key], i = GRID.indexOf(hand);
    if (!d || i + d < 0 || i + d > 168) return;
    e.preventDefault();
    setHand(GRID[i + d]);
  };
  const s = SEATS.find((x) => x.k === seat)!;
  return (
    <>
      <h2 className="sat-h3">Raise these when no player has entered</h2>
      <div className="sat-cluster" role="group" aria-label="Seat" style={{ ['--sat-gap' as string]: 'var(--sat-space-2)' }}>
        {SEATS.map((x) => <button key={x.k} type="button" className="sat-chip" aria-pressed={x.k === seat} onClick={() => setSeat(x.k)}>{x.label}</button>)}
      </div>
      <p><b className="sat-num">{share}%</b> of all hands from {s.text}</p>
      <div className="felt-learn-grid" data-noswipe tabIndex={0} role="application" aria-label="Starting hands. Use the arrow keys to read one." onPointerDown={at} onPointerMove={(e) => { if (e.buttons || e.pointerType === 'touch') at(e); }} onKeyDown={step}>
        {GRID.map((h) => <span key={h} aria-hidden="true" data-on={opens(h) || undefined} data-at={h === hand || undefined}>{h.slice(0, 2)}</span>)}
      </div>
      <p aria-live="polite"><b>{handName(hand)}</b>: {opens(hand) ? 'raise' : 'fold'} from {s.text}</p>
      <p className="sat-small sat-muted">Above the diagonal: one suit. Below it: two suits.</p>
    </>
  );
}

/** A new hand comes in from the right, as a dealt card does. */
export function Swap({ first, children }: { first: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first || !ref.current) return;
    if (calm()) ref.current.animate({ opacity: [0, 1] }, { duration: 150 });
    else spring(ref.current, (p) => ({ opacity: Math.min(1, p), transform: `translateX(${32 * (1 - p)}px)` }), SPRING.dock, { fill: 'none' });
  }, [first]);
  return <div ref={ref}>{children}</div>;
}
