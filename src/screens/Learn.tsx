import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { back, backTo, go, learnFrom } from '../router';
import { Cards, Disclose, Empty, Header, Icon } from '../components/ui';
import { SPRING, calm, spring } from '../lib/motion';
import { RANKS, bestHand } from '../lib/cards';
import type { Card } from '../types';
import { LESSONS, TOPICS, nextAfter, topicOf, type Figure, type Lesson } from '../learn/lessons';
import { STREETS, openFrom, optionLabel, streetText, tableOf, type Grade, type HandSpot, type Spot } from '../learn/spots';
import { DRILLS, drill, type DrillId } from '../learn/drills';
import { WORDS } from '../learn/words';
import { lessonFor } from '../learn/reads';
import { useFocusRead } from '../learn/forYou';
import { READ, finish, mark, mixedFrom, nextLesson, readDone, readMissed, spotKey, useDone, useMissed, type Missed } from '../learn/progress';

/* School: a course for new players. A main tab, and a page with Back when it is opened from Start or from a game (host or player). The list shows the next lesson
   as the main action, then the topics as closed rows with their lesson counts. A lesson shows the points to remember; the rest
   opens on a tap, one part at a time. So both pages fit a phone with little scrolling (owner, 24 Dec 2026). No lesson is
   locked. Practice deals new questions without end. The content and its grades live in src/learn. */

export default function Learn({ id, sub, tab = false }: { id?: string; sub?: string; tab?: boolean }) {
  if (id === 'practice') { const d = DRILLS.find((x) => x.id === sub); if (d) return <Practice key={d.id} id={d.id} title={d.title} />; }
  if (id === 'practice' && sub === 'missed') return <Round key="missed" title="Missed" missed />;
  if (id === 'practice' && sub === 'mixed') return <Round key="mixed" title="Mixed questions" />;
  if (id === 'words') return <Words />;
  if (id === 'points') return <Points />;
  if (id === 'ranks') return <Look title={FIGURE_TITLE.ranks}><Ranks /></Look>;
  if (id === 'chart') return <Look title={FIGURE_TITLE.opens}><Opens /></Look>;
  const lesson = LESSONS.find((l) => l.id === id);
  if (lesson) return <LessonPage key={lesson.id} lesson={lesson} />;
  if (id) return <div className="felt-page"><Header back={() => backTo('learn')} title="School" /><Empty title="Lesson not found">Open School to see all lessons.</Empty></div>;
  return <LearnList tab={tab} />;
}

/* ------------------------------- the list ------------------------------- */

/** A row that opens and closes the part under it. A part that opens moves its row into view when it is out of it. */
function Fold({ icon, title, sub, open, step, toggle, children }: { icon?: string; title: string; sub?: string; open: boolean; /** Changes when the part shows something new: its row then comes back into view. */ step?: number; toggle: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!open) return;
    // after the parts have opened and closed: another part that closed above can take this row off the screen
    const t = setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect(), top = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      if (r.top >= top && r.bottom <= innerHeight - 96) return;
      const off = calm() || document.documentElement.hasAttribute('data-motion-off');
      el.scrollIntoView({ block: 'start', behavior: off ? 'auto' : 'smooth' });
    }, calm() ? 0 : 420);
    return () => clearTimeout(t);
  }, [open, step]);
  return (
    <div ref={ref} className="felt-learn-fold felt-fold">
      <button type="button" className="felt-row felt-row--slim felt-fold-head" aria-expanded={open} onClick={toggle}>
        {icon && <span className="felt-learn-ic" aria-hidden="true"><Icon name={icon} size={20} /></span>}
        <span className="felt-row-main felt-row-title">{title}</span>
        {sub && <span className="sat-small sat-muted sat-num">{sub}</span>}
        <span className="felt-fold-chev" aria-hidden="true"><Icon name="chevron" size={18} /></span>
      </button>
      <Disclose open={open}>{children}</Disclose>
    </div>
  );
}

/** The topic left open, so Back from a lesson returns to the same list. Every topic is closed when Felt starts. */
let openTopic: string | null = null;
const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function LearnList({ tab }: { tab: boolean }) {
  const done = useDone();
  const missed = useMissed();
  const next = nextLesson(done);
  const focus = useFocusRead(), forYou = focus ? lessonFor(focus) : undefined;
  const n = LESSONS.filter((l) => done[l.id] !== undefined).length;
  const [open, setOpen] = useState(openTopic);
  const toggle = (k: string) => { openTopic = open === k ? null : k; setOpen(openTopic); };
  return (
    <div className="felt-page">
      {tab ? <Header banner="School" /> : <Header back={() => back(learnFrom())} title="School" />}
      <div className="sat-stack">
        <section className="sat-glass sat-card felt-learn-next">
          <h2 className="sat-h2">{next ? next.title : 'All lessons done'}</h2>
          <button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" onClick={() => go(next ? `learn/${next.id}` : missed.length ? 'learn/practice/missed' : 'learn/practice/mixed')}>{!next ? 'Practise' : n === 0 ? 'Start' : 'Next lesson'}</button>
          <span className="felt-learn-bar" aria-hidden="true"><i style={{ width: `${(n / LESSONS.length) * 100}%` }} /></span>
          <span className="sat-small sat-muted">{n} of {LESSONS.length} lessons done</span>
        </section>

        {/* the vertical version of the view tabs on the other pages: one icon for each part, and the open one opens out */}
        <nav className="sat-glass-2 felt-learn-folds" aria-label="Topics">
          {/* the phone owner's own hands pick this lesson. It opens out once the hands are read */}
          <Disclose open={!!forYou}>
            {focus && forYou && (
              <button type="button" className="felt-row felt-row--slim felt-learn-link felt-learn-you" onClick={() => go(`learn/${forYou.id}`)}>
                <span className="felt-learn-ic" aria-hidden="true"><Icon name="chart" size={20} /></span>
                <span className="felt-row-main"><span className="felt-row-title">For you: {forYou.title}</span><span className="felt-row-sub">Your hands: {focus.title.charAt(0).toLowerCase() + focus.title.slice(1)}</span></span>
              </button>
            )}
          </Disclose>
          {TOPICS.map((t) => {
            const of = t.lessons.length, d = t.lessons.filter((l) => done[l.id] !== undefined).length;
            return (
              <Fold key={t.id} icon={t.icon} title={t.title} sub={d === 0 ? count(of, 'lesson') : `${d} of ${of} done`} open={open === t.id} toggle={() => toggle(t.id)}>
                <div className="felt-list felt-learn-in">
                  {t.lessons.map((x, i) => {
                    const score = done[x.id];
                    return (
                      <button key={x.id} type="button" className="felt-row felt-row--slim" onClick={() => go(`learn/${x.id}`)}>
                        <span className="felt-learn-mark" data-done={score !== undefined} aria-hidden="true">{score !== undefined ? <Icon name="check" size={16} stroke={2.6} /> : i + 1}</span>
                        <span className="felt-row-main felt-row-title">{x.title}</span>
                        {score !== undefined && (score === READ
                          ? <span className="sat-small sat-muted">Read</span>
                          : <span className="sat-small sat-muted sat-num" aria-label={`${score} of ${x.spots.length} right at the first try`}>{score} of {x.spots.length}</span>)}
                      </button>
                    );
                  })}
                </div>
              </Fold>
            );
          })}
          <Fold icon="shuffle" title="Practice" sub={missed.length > 0 ? `${missed.length} missed` : 'New hands, no end'} open={open === 'practice'} toggle={() => toggle('practice')}>
            <div className="felt-list felt-learn-in">
              {missed.length > 0 && (
                <button type="button" className="felt-row felt-row--slim" onClick={() => go('learn/practice/missed')}>
                  <span className="felt-row-main"><span className="felt-row-title">Questions you missed</span><span className="felt-row-sub">{missed.length} to answer again</span></span>
                </button>
              )}
              {n > 0 && (
                <button type="button" className="felt-row felt-row--slim" onClick={() => go('learn/practice/mixed')}>
                  <span className="felt-row-main"><span className="felt-row-title">Mixed questions</span><span className="felt-row-sub">From the lessons you finished</span></span>
                </button>
              )}
              {DRILLS.map((d) => (
                <button key={d.id} type="button" className="felt-row felt-row--slim" onClick={() => go(`learn/practice/${d.id}`)}>
                  <span className="felt-row-main"><span className="felt-row-title">{d.title}</span><span className="felt-row-sub">{d.sub}</span></span>
                </button>
              ))}
            </div>
          </Fold>
          <Fold icon="search" title="Look up" sub="Hands and words" open={open === 'lookup'} toggle={() => toggle('lookup')}>
            <div className="felt-list felt-learn-in">
              {LOOK_UP.map(([path, title]) => (
                <button key={path} type="button" className="felt-row felt-row--slim" onClick={() => go(`learn/${path}`)}><span className="felt-row-main felt-row-title">{title}</span></button>
              ))}
            </div>
          </Fold>
        </nav>
      </div>
    </div>
  );
}

/* ------------------------------- a lesson ------------------------------- */

const FIGURE_TITLE: Record<Figure, string> = { ranks: 'All hands in order', seats: 'Who acts when', opens: 'Starting hands chart' };
const LOOK_UP = [['ranks', FIGURE_TITLE.ranks], ['chart', FIGURE_TITLE.opens], ['points', 'One line per lesson'], ['words', 'Poker words']];
type Part = 'figure' | 'example' | 'quiz' | 'try';

/** The points to remember, then the optional parts as closed rows. One part is open at a time. */
function LessonPage({ lesson }: { lesson: Lesson }) {
  const n = lesson.spots.length;
  const [open, setOpen] = useState<Part | null>(null);
  const toggle = (p: Part) => setOpen((o) => (o === p ? null : p));
  // the question on the page (n = the result), and which ones were right at the first try
  const [at, setAt] = useState(0);
  const [right, setRight] = useState<boolean[]>([]);
  const [round, setRound] = useState(0);
  const score = right.filter(Boolean).length;
  const next = nextAfter(lesson.id);
  const topic = topicOf(lesson.id)!;
  const answer = (ok: boolean) => {
    const all = [...right, ok];
    setRight(all);
    mark(spotKey(lesson.id, lesson.spots[all.length - 1]), ok);
    // the last answer finishes the lesson, also when the player leaves before the result
    if (all.length === n) finish(lesson.id, all.filter(Boolean).length);
  };
  const again = () => { setAt(0); setRight([]); setRound(round + 1); };
  // the questions are optional: going on marks the lesson as read, and never lowers a score
  const goOn = () => { finish(lesson.id, READ); go(next ? `learn/${next.id}` : 'learn/practice/mixed', true); };
  const fold = (p: Part) => ({ open: open === p, toggle: () => toggle(p) });
  return (
    <div className="felt-page">
      <Header back={() => back('learn')} title={lesson.title} sub={`${topic.title}, lesson ${topic.lessons.indexOf(lesson) + 1} of ${topic.lessons.length}`} />
      <div className="sat-stack">
        <section className="sat-glass sat-card felt-learn-read felt-learn-take">
          <h2 className="sat-h3">Remember</h2>
          <p className="felt-learn-idea">{lesson.idea}</p>
          <ul className="felt-learn-points">{lesson.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
        <div className="sat-glass-2 felt-learn-folds">
          {lesson.figure && <Fold title={FIGURE_TITLE[lesson.figure]} {...fold('figure')}><div className="felt-learn-part"><FigureBody kind={lesson.figure} /></div></Fold>}
          {lesson.example && (
            <Fold title="Example" {...fold('example')}>
              <div className="felt-learn-part">
                <TableCards hole={lesson.example.hole} board={lesson.example.board} />
                <p>{lesson.example.text}</p>
              </div>
            </Fold>
          )}
          <Fold title="Test yourself" sub={right.length === n ? `${score} of ${n} right` : right.length ? `${right.length} of ${n} answered` : count(n, 'question')} step={at + round * (n + 1)} {...fold('quiz')}>
            <Swap key={`${round}-${at}`} first={at === 0 && round === 0}>
              {at < n ? (
                <Question spot={lesson.spots[at]} label={`Question ${at + 1} of ${n}`} onAnswer={answer}
                  next={{ label: at + 1 < n ? 'Next question' : 'See result', run: () => setAt(at + 1) }} />
              ) : (
                <div className="felt-learn-part" role="status"><h3 className="sat-h2">{score} of {n} right</h3><button type="button" className="sat-btn sat-btn--block" onClick={again}>Try again</button></div>
              )}
            </Swap>
          </Fold>
          <Fold title="Try at your next game" {...fold('try')}><div className="felt-learn-part"><p>{lesson.tryIt}</p></div></Fold>
        </div>
        {/* one primary button at a time: an open question has its own */}
        <Disclose open={open !== 'quiz' || at === n}>
          <button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" onClick={goOn}>{next ? `Next: ${next.title}` : 'Practise'}</button>
        </Disclose>
      </div>
    </div>
  );
}

/* ------------------------------- a question ------------------------------- */

interface Answer { label: string; g: Grade; tag: string; why: string }
const HAND_TAG: Record<Grade, string> = { green: 'Good', blue: 'Think again', red: 'Avoid' };

function answersOf(s: Spot): Answer[] {
  if (s.kind === 'hand') return s.options.map((o) => ({ label: optionLabel(s, o), g: o.g, tag: HAND_TAG[o.g], why: o.why }));
  if (s.kind === 'choice') return s.options.map((o) => ({ label: o.label, g: o.right ? 'green' : 'red', tag: o.right ? 'Right' : 'No', why: o.why }));
  const a = bestHand([...s.board, ...s.a])!.score, b = bestHand([...s.board, ...s.b])!.score;
  const win = a === b ? 2 : a > b ? 0 : 1;
  return ['Hand 1', 'Hand 2', 'Split the pot'].map((label, i) => ({ label, g: i === win ? 'green' : 'red', tag: i === win ? 'Right' : 'No', why: s.why }));
}

/** One question. The first press is the answer: each choice then shows its grade, and the picked and the good ones open
    their reason. After that, a press on a choice opens or closes its reason. */
function Question({ spot, label, from, onAnswer, next }: { spot: Spot; label?: string; /** The lesson it comes from. It shows after the answer, because a title can give the answer away. */ from?: string; onAnswer: (right: boolean) => void; next?: { label: string; run: () => void } }) {
  const answers = useMemo(() => answersOf(spot), [spot]);
  const [picked, setPicked] = useState<number | null>(null);
  const [open, setOpen] = useState<boolean[]>([]);
  const shared = new Set(answers.map((a) => a.why)).size === 1;
  const press = (i: number) => {
    if (picked === null) {
      setPicked(i);
      setOpen(answers.map((a, k) => !shared && (k === i || a.g === 'green')));
      onAnswer(answers[i].g === 'green');
    } else if (!shared) setOpen((o) => o.map((v, k) => (k === i ? !v : v)));
  };
  return (
    <section className="sat-glass sat-card felt-learn-q" aria-label={label}>
      {label && <span className="sat-small sat-muted">{label}</span>}
      {spot.kind === 'hand' && <HandTable s={spot} />}
      {spot.kind === 'choice' && (spot.hole || spot.board) && <TableCards hole={spot.hole} board={spot.board} />}
      {spot.kind === 'showdown' && (
        <>
          <TableCards board={spot.board} />
          <div className="felt-learn-cards"><CardSet label="Hand 1" cards={spot.a} /><CardSet label="Hand 2" cards={spot.b} /></div>
        </>
      )}
      <h2 className="sat-h3">{spot.ask}</h2>
      <div className="felt-learn-answers">
        {answers.map((a, i) => (
          <div key={a.label} className="felt-learn-answer" data-g={picked === null ? undefined : a.g} data-picked={picked === i || undefined}>
            <button type="button" className="felt-learn-pick" onClick={() => press(i)} aria-expanded={picked !== null && !shared ? !!open[i] : undefined}>
              <span>{a.label}</span>
              {picked !== null && <b className="felt-learn-tag">{picked === i && <Icon name={a.g === 'green' ? 'check' : 'close'} size={16} stroke={2.6} />}{a.tag}</b>}
            </button>
            {!shared && <Disclose open={picked !== null && !!open[i]}><p className="felt-learn-why">{a.why}</p></Disclose>}
          </div>
        ))}
      </div>
      <div role="status">
        {shared && <Disclose open={picked !== null}><p>{answers[0].why}</p></Disclose>}
        {from && <Disclose open={picked !== null}><p className="sat-small sat-muted">From the lesson: {from}</p></Disclose>}
      </div>
      {next && <Disclose open={picked !== null}><button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" onClick={next.run}>{next.label}</button></Disclose>}
    </section>
  );
}

/** The hand before the decision: your cards and seat, the board, the action so far, the pot and the price. */
function HandTable({ s }: { s: HandSpot }) {
  const t = tableOf(s);
  const lines = s.acts.map((a, i) => ({ street: STREETS[i], text: streetText(s, a) })).filter((x) => x.text);
  return (
    <div className="felt-learn-hand">
      <TableCards hole={s.hole} board={s.board} seat={s.pos} />
      {lines.length > 0 && <dl className="felt-learn-log">{lines.map((x) => <div key={x.street}><dt>{x.street}</dt><dd>{x.text}</dd></div>)}</dl>}
      <p className="sat-num"><b>{t.pot}</b> in the pot{t.toCall > 0 ? <>, <b>{t.toCall}</b> to call</> : ', nothing to call'}</p>
    </div>
  );
}

function CardSet({ label, cards }: { label: string; cards: Card[] }) {
  return <div className="felt-learn-set"><span className="sat-small sat-muted">{label}</span><Cards cards={cards} /></div>;
}
function TableCards({ hole, board, seat }: { hole?: Card[]; board?: Card[]; seat?: string }) {
  if (!hole && !board) return null;
  return (
    <div className="felt-learn-cards">
      {hole && <CardSet label={seat ? `You, ${seat}` : 'You'} cards={hole} />}
      {board && <CardSet label="Board" cards={board} />}
    </div>
  );
}

/* ------------------------------- figures ------------------------------- */

const FigureBody = ({ kind }: { kind: Figure }) => (kind === 'ranks' ? <Ranks /> : kind === 'seats' ? <Seats /> : <Opens />);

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
function Ranks() {
  return (
    <>
      <h2 className="sat-h3">Strongest first</h2>
      <ol className="felt-learn-ranks">{RANK_ROWS.map(([name, cards]) => <li key={name}><span>{name}</span><Cards cards={cards} size="sm" /></li>)}</ol>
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
  { k: 'late', label: 'CO, BTN, SB', text: 'the late seats' },
] as const;
const RANGE = ['early', 'middle', 'late'];
const GRID = RANKS.flatMap((a, i) => RANKS.map((b, j) => (i === j ? a + b : i < j ? `${a}${b}s` : `${b}${a}o`)));
const combos = (h: string) => (h.length === 2 ? 6 : h[2] === 's' ? 4 : 12);
const handName = (h: string) => { const t = (r: string) => (r === 'T' ? '10' : r); return `${t(h[0])}-${t(h[1])}${h[2] === 's' ? ' of one suit' : h[2] === 'o' ? ' of two suits' : ''}`; };
/** The opening hands by seat: a grid of all 169 starting hands. A finger on the grid names the hand under it. */
function Opens() {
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

/* ------------------------------- practice ------------------------------- */

function Practice({ id, title }: { id: DrillId; title: string }) {
  const [q, setQ] = useState(() => ({ n: 0, spot: drill(id) }));
  const [count, setCount] = useState({ right: 0, of: 0, row: 0 });
  return (
    <div className="felt-page">
      <Header back={() => backTo('learn')} title={title} sub={count.of === 0 ? 'New hands, no end' : `${count.right} of ${count.of} right, ${count.row} in a row`} />
      <div className="sat-stack">
        <Swap key={q.n} first={q.n === 0}>
          <Question spot={q.spot} onAnswer={(ok) => setCount((c) => ({ right: c.right + (ok ? 1 : 0), of: c.of + 1, row: ok ? c.row + 1 : 0 }))}
            next={{ label: 'Next hand', run: () => { setQ({ n: q.n + 1, spot: drill(id) }); window.scrollTo(0, 0); } }} />
        </Swap>
      </div>
    </div>
  );
}
/** A round of lesson questions: the ones missed at the first try, or a mix from the finished lessons. A right answer takes a
    question off the missed list, a wrong one puts it on. Lesson scores do not change. */
function Round({ title, missed = false }: { title: string; missed?: boolean }) {
  const deal = (): Missed[] => (missed ? readMissed() : mixedFrom(readDone()));
  const [q, setQ] = useState(() => ({ list: deal(), at: 0, n: 0, right: 0 }));
  const left = useMissed().length;
  const m = q.list[q.at], of = q.list.length;
  const on = (to: Partial<typeof q>) => { setQ({ ...q, n: q.n + 1, ...to }); window.scrollTo(0, 0); };
  return (
    <div className="felt-page">
      <Header back={() => backTo('learn')} title={title} sub={m ? `Question ${q.at + 1} of ${of}` : undefined} />
      <div className="sat-stack">
        <Swap key={q.n} first={q.n === 0}>
          {m ? (
            <Question spot={m.spot} from={m.lesson.title} onAnswer={(ok) => { mark(m.key, ok); setQ({ ...q, right: q.right + (ok ? 1 : 0) }); }}
              next={{ label: q.at + 1 < of ? 'Next question' : 'See result', run: () => on({ at: q.at + 1 }) }} />
          ) : (
            <section className="sat-glass sat-card felt-learn-read" role="status">
              <h2 className="sat-h2">{of ? `${q.right} of ${of} right` : missed ? 'No questions left' : 'No lessons finished yet'}</h2>
              {of > 0 && <p>{left === 0 ? 'No missed questions are left.' : `Missed questions: ${left}. A question stays on the list until you answer it right.`}</p>}
              {!of && !missed && <p>Finish a lesson first. Its questions then show here.</p>}
              {of > 0 && (!missed || left > 0)
                ? <button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" onClick={() => on({ list: deal(), at: 0, right: 0 })}>{missed ? 'Answer them again' : 'New questions'}</button>
                : <button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" onClick={() => backTo('learn')}>All lessons</button>}
            </section>
          )}
        </Swap>
      </div>
    </div>
  );
}
/** A new hand comes in from the right, as a dealt card does. */
function Swap({ first, children }: { first: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first || !ref.current) return;
    if (calm()) ref.current.animate({ opacity: [0, 1] }, { duration: 150 });
    else spring(ref.current, (p) => ({ opacity: Math.min(1, p), transform: `translateX(${32 * (1 - p)}px)` }), SPRING.dock, { fill: 'none' });
  }, [first]);
  return <div ref={ref}>{children}</div>;
}

/* ------------------------------- look up ------------------------------- */

const Look = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="felt-page"><Header back={() => backTo('learn')} title={title} /><section className="sat-glass sat-card felt-learn-read">{children}</section></div>
);

/** A list of closed rows with one open at a time. The first is open at the start, and Back from a lesson
    returns to the row left open. */
const openRow: Record<string, string> = {};
function FoldPage({ title, rows }: { title: string; rows: { k: string; title: string; icon?: string; sub?: string; body: ReactNode }[] }) {
  const [open, setOpen] = useState<string | null>(() => openRow[title] ?? rows[0].k);
  const toggle = (k: string) => { const to = open === k ? null : k; openRow[title] = to ?? ''; setOpen(to); };
  return (
    <div className="felt-page">
      <Header back={() => backTo('learn')} title={title} />
      <div className="sat-glass-2 felt-learn-folds">
        {rows.map((r) => <Fold key={r.k} icon={r.icon} title={r.title} sub={r.sub} open={open === r.k} toggle={() => toggle(r.k)}>{r.body}</Fold>)}
      </div>
    </div>
  );
}
/** The one thing to remember from each lesson. A press opens the lesson. */
const Points = () => <FoldPage title="One line per lesson" rows={TOPICS.map((t) => ({ k: t.id, title: t.title, icon: t.icon, body: (
  <div className="felt-list felt-learn-in">
    {t.lessons.map((l) => (
      <button key={l.id} type="button" className="felt-row felt-row--slim" onClick={() => go(`learn/${l.id}`)}>
        <span className="felt-row-main"><span className="felt-row-title">{l.title}</span><span className="felt-row-sub">{l.idea}</span></span>
      </button>
    ))}
  </div>) }))} />;
const Words = () => <FoldPage title="Poker words" rows={WORDS.map((g) => ({ k: g.group, title: g.group, sub: count(g.words.length, 'word'), body: (
  <dl className="felt-learn-words">{g.words.map(([w, t]) => <div key={w}><dt>{w}</dt><dd>{t}</dd></div>)}</dl>) }))} />;
