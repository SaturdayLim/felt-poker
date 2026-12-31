import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { back, backInSchool, backTo, go, goTop, learnFrom, leftSchool } from '../router';
import { Disclose, Empty, Header, Icon } from '../components/ui';
import { calm } from '../lib/motion';
import { LESSONS, TOPICS, type Lesson, type Topic } from '../learn/lessons';
import { DRILLS, TOPIC_DRILL, deal1, oddsKinds, type DrillId } from '../learn/drills';
import { Often, Sizes } from './learnPics';
import { Basic, FIGURE_TITLE, Meanings, Opens, Question, Ranks, Swap, T } from './learnParts';
import LessonFlow from './LessonFlow';
import { WORDS } from '../learn/words';
import { lessonFor } from '../learn/reads';
import { useFocusRead } from '../learn/forYou';
import { QUIZ_PASS, QUIZ_SIZE, READ, finish, finishQuiz, hasQuiz, keepDrill, mixedFrom, nextStep, quizFrom, readDone, useDone, useDrills, useQuiz, type Asked } from '../learn/progress';
import { dealReview, mark, useReview } from '../learn/review';

/* School: a course for new players. A main tab, and a page with Back when it is opened from Start or from a game (host or player). The list shows the next lesson
   as the main action, then the topics as closed rows with their lesson counts. A lesson is a row of cards
   (LessonFlow.tsx, owner, 30 Dec 2026). No lesson is locked. Practice deals new questions without end. The content and its grades live in src/learn. */

export default function Learn(p: { id?: string; sub?: string; tab?: boolean }) { return <Meanings><Page {...p} /></Meanings>; }
function Page({ id, sub, tab = false }: { id?: string; sub?: string; tab?: boolean }) {
  if (id === 'practice') { const d = DRILLS.find((x) => x.id === sub); if (d) return <Practice key={d.id} id={d.id} title={d.title} />; }
  if (id === 'practice' && (sub === 'review' || sub === 'mixed')) return <Round key={sub} k={sub} />;
  const quiz = id === 'quiz' && TOPICS.find((t) => t.id === sub && hasQuiz(t));
  if (quiz) return <Round key={quiz.id} k={quiz.id} topic={quiz} />;
  if (id === 'words') return <Words />;
  if (id === 'points') return <Points />;
  if (id === 'ranks') return <Look title={FIGURE_TITLE.ranks}><Ranks /></Look>;
  if (id === 'chances') return <Look title={FIGURE_TITLE.often}><Often /></Look>;
  if (id === 'sizes') return <Look title={FIGURE_TITLE.sizes}><Sizes /></Look>;
  if (id === 'chart') return <Look title={FIGURE_TITLE.opens}><Opens /></Look>;
  const lesson = LESSONS.find((l) => l.id === id);
  if (lesson) return <LessonFlow key={lesson.id} lesson={lesson} asked={held.size > 0} />;
  if (id) return <div className="felt-page"><Header back={() => backTo('learn')} title="School" /><Empty title="Lesson not found">Open School to see all lessons.</Empty></div>;
  return <LearnList tab={tab} />;
}

/* ------------------------------- the list ------------------------------- */

/** A row that opens and closes the part under it. A part that opens moves its row into view when it is out of it. */
function Fold({ icon, title, sub, done, open, step, toggle, children }: { icon?: string; title: string; sub?: string; /** The share of the lessons done, from 0 to 1, as a bar under the title. */ done?: number; open: boolean; /** Changes when the part shows something new: its row then comes back into view. */ step?: number; toggle: () => void; children: ReactNode }) {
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
        <span className="felt-row-main felt-row-title">{title}{done !== undefined && <span className="felt-learn-bar" aria-hidden="true"><i style={{ width: `${done * 100}%` }} /></span>}</span>
        {sub && <span className="sat-small sat-muted felt-tnum">{sub}</span>}
        <span className="felt-fold-chev" aria-hidden="true"><Icon name="chevron" size={18} /></span>
      </button>
      <Disclose open={open}>{children}</Disclose>
    </div>
  );
}

/** Opens out after it is on the page, so what comes late never jumps in. */
function Opening({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  return <Disclose open={on}>{children}</Disclose>;
}

/** The topic left open, so Back from a lesson returns to the same list. Every topic is closed when Felt starts. */
let openTopic: string | null = null, openPart: string | null = null;
const Score = ({ right, of, say }: { right: number; of: number; say: string }) => <span className="sat-small sat-muted felt-tnum" aria-label={`${right} of ${of} ${say}`}>{right} of {of}</span>;
const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function LearnList({ tab }: { tab: boolean }) {
  const done = useDone();
  // on the list no question waits for its player
  useEffect(() => held.clear(), []);
  const quiz = useQuiz(), kept = useDrills(), { due, later } = useReview();
  const step = nextStep(done, quiz);
  const focus = useFocusRead(), forYou = focus ? lessonFor(focus) : undefined;
  const n = LESSONS.filter((l) => done[l.id] !== undefined).length;
  // the section in hand, because a small goal is easier to reach than all lessons
  const of = step ? step.topic.lessons : LESSONS, got = of.filter((l) => done[l.id] !== undefined).length;
  const [open, setOpen] = useState(openTopic);
  const toggle = (k: string) => { openTopic = open === k ? null : k; setOpen(openTopic); };
  const [part, setPart] = useState(openPart);
  const drills = (at: 'practice' | 'exercises') => DRILLS.filter((d) => d.at === at).map((d) => (
    <button key={d.id} type="button" className="felt-row felt-row--slim" onClick={() => go(`learn/practice/${d.id}`)}>
      <span className="felt-row-main"><span className="felt-row-title">{d.title}</span><span className="felt-row-sub">{d.sub}</span></span>
      {/* a few answers say nothing yet */}
      {(kept[d.id]?.length ?? 0) >= 5 && <Score right={kept[d.id].split('1').length - 1} of={kept[d.id].length} say="right in your last answers" />}
    </button>
  ));
  const rows = (of: Lesson[]) => of.map((x, i) => {
    const score = done[x.id];
    return (
      <button key={x.id} type="button" className="felt-row felt-row--slim" onClick={() => go(`learn/${x.id}`)}>
        <span className="felt-learn-mark" data-done={score !== undefined} aria-hidden="true">{score !== undefined ? <Icon name="check" size={16} stroke={2.6} /> : i + 1}</span>
        <span className="felt-row-main felt-row-title">{x.title}</span>
        {score === undefined && x.since && n > 0 && <span className="sat-small sat-muted">New</span>}
        {score !== undefined && (score === READ
          ? <span className="sat-small sat-muted">Read</span>
          : <Score right={score} of={x.spots.length} say="right at the first try" />)}
      </button>
    );
  });
  // open from the start: a player who knows the section needs no lesson first
  const quizRow = (t: Topic) => hasQuiz(t) && (
    <button type="button" className="felt-row felt-row--slim" onClick={() => go(`learn/quiz/${t.id}`)}>
      <span className="felt-learn-mark" data-done={quiz[t.id] !== undefined} aria-hidden="true">{quiz[t.id] !== undefined && <Icon name="check" size={16} stroke={2.6} />}</span>
      <span className="felt-row-main felt-row-title">{t.title} quiz</span>
      {quiz[t.id] !== undefined && <Score right={quiz[t.id]} of={QUIZ_SIZE} say="right, your best" />}
    </button>
  );
  const practice = (
    <Fold icon="shuffle" title="Practice" sub={due > 0 ? `${due} to review` : `${DRILLS.filter((d) => d.at === 'practice').length} kinds`} open={open === 'practice'} toggle={() => toggle('practice')}>
      <div className="felt-list felt-learn-in">
        {due + later > 0 && (
          <button type="button" className="felt-row felt-row--slim" onClick={() => go('learn/practice/review')}>
            <span className="felt-row-main"><span className="felt-row-title">Review</span><span className="felt-row-sub">{due > 0 ? `${count(due, 'missed question')} for today` : `${count(later, 'question')} for a later day`}</span></span>
          </button>
        )}
        {n > 0 && (
          <button type="button" className="felt-row felt-row--slim" onClick={() => go('learn/practice/mixed')}>
            <span className="felt-row-main"><span className="felt-row-title">Mixed questions</span><span className="felt-row-sub">From the lessons you finished</span></span>
          </button>
        )}
        {drills('practice')}
      </div>
    </Fold>
  );
  const doneText = (of: Lesson[]) => { const d = of.filter((l) => done[l.id] !== undefined).length; return d === 0 ? count(of.length, 'lesson') : `${d} of ${of.length} done`; };
  return (
    <div className="felt-page">
      {tab ? <Header banner="School" /> : <Header back={() => back(learnFrom())} title="School" />}
      <div className="sat-stack">
        <section className="sat-glass sat-card felt-learn-next">
          <h2 className="sat-h2">{!step ? 'All lessons done' : step.kind === 'quiz' ? `${step.topic.title} quiz` : step.lesson.title}</h2>
          <button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" onClick={() => go(!step ? (due > 0 ? 'learn/practice/review' : 'learn/practice/mixed') : step.kind === 'quiz' ? `learn/quiz/${step.topic.id}` : `learn/${step.lesson.id}`)}>{!step ? (due > 0 ? `Review ${count(due, 'question')}` : 'Practise') : step.kind === 'quiz' ? 'Take the quiz' : n === 0 ? 'Start' : 'Next lesson'}</button>
          {step && due > 0 && <button type="button" className="sat-btn sat-btn--block" onClick={() => go('learn/practice/review')}>Review {count(due, 'question')}</button>}
          {/* a player who knows the game skips Rules with its quiz */}
          {n === 0 && quiz.rules === undefined && <button type="button" className="sat-btn sat-btn--block" onClick={() => go('learn/quiz/rules')}>I know the rules</button>}
          <span className="felt-learn-bar" aria-hidden="true"><i style={{ width: `${(got / of.length) * 100}%` }} /></span>
          <span className="sat-small sat-muted">{step ? `${step.topic.title}: ` : ''}{got} of {of.length} lessons done</span>
        </section>

        {/* the phone owner's own hands pick this lesson. The card opens out once the hands are read */}
        {focus && forYou && (
          <Opening>
            <button type="button" className="felt-learn-you" onClick={() => go(`learn/${forYou.id}`)}>
              <span className="felt-learn-ic" aria-hidden="true"><Icon name="chart" size={24} /></span>
              <span><span className="felt-learn-foryou">For you</span><b>{forYou.title}</b><span className="sat-small">Your hands: {focus.title.charAt(0).toLowerCase() + focus.title.slice(1)}</span></span>
              <span className="felt-learn-go" aria-hidden="true"><Icon name="chevron" size={20} /></span>
            </button>
          </Opening>
        )}

        {/* the vertical version of the view tabs on the other pages: one icon for each part, and the open one opens out */}
        <nav className="sat-glass-2 felt-learn-folds" aria-label="Topics">
          {TOPICS.map((t) => {
            const parts = [...new Set(t.lessons.map((l) => l.part))];
            return (
              <Fragment key={t.id}>
                {t.id === 'exercises' && practice}
                <Fold icon={t.icon} title={t.title} sub={doneText(t.lessons)} done={t.lessons.filter((l) => done[l.id] !== undefined).length / t.lessons.length} open={open === t.id} toggle={() => toggle(t.id)}>
                  {/* a topic with many lessons opens into its parts */}
                  {parts.length > 1 ? (
                    <div className="felt-learn-in felt-learn-parts">
                      {parts.map((p) => {
                        const of = t.lessons.filter((l) => l.part === p), k = `${t.id} ${p}`;
                        return <Fold key={k} title={p!} sub={doneText(of)} open={part === k} toggle={() => { openPart = part === k ? null : k; setPart(openPart); }}><div className="felt-list felt-learn-in">{rows(of)}</div></Fold>;
                      })}
                      {quizRow(t)}
                    </div>
                  ) : <div className="felt-list felt-learn-in">{rows(t.lessons)}{t.id === 'exercises' && drills('exercises')}{quizRow(t)}</div>}
                </Fold>
              </Fragment>
            );
          })}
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

const LOOK_UP = [['ranks', FIGURE_TITLE.ranks], ['chart', FIGURE_TITLE.opens], ['chances', FIGURE_TITLE.often], ['sizes', FIGURE_TITLE.sizes], ['points', 'One line per lesson'], ['words', 'Poker words']];

/* ------------------------------- practice ------------------------------- */

/** The questions left to read a lesson, by practice or quiz, so Back returns to the same one with its answer. */
const held = new Map<string, unknown>();
function useHeld<T>(k: string, make: () => T): [T, (q: T) => void, (lesson: string) => void] {
  const [q, setQ] = useState<T>(() => (held.has(k) ? held.get(k) as T : make()));
  const live = useRef(q);
  live.current = q;
  // another tab keeps the round: the School tab opens it again at the same question
  useEffect(() => { held.delete(k); return () => { if (leftSchool()) held.set(k, live.current); }; }, [k]);
  return [q, setQ, (lesson) => { held.set(k, q); goTop(`learn/${lesson}`); }];
}

function Practice({ id, title }: { id: DrillId; title: string }) {
  const deal = () => { const d = deal1(id, oddsKinds(readDone())); return { ...d, lesson: LESSONS.find((l) => l.id === d.lesson)! }; };
  const [q, setQ, read] = useHeld(id, () => ({ n: 0, ask: deal() as Asked, was: undefined as number | undefined, right: 0, of: 0, row: 0 }));
  return (
    <div className="felt-page">
      <Header back={backInSchool} title={title} sub={q.of === 0 ? 'New questions, no end' : `${q.right} of ${q.of} right, ${q.row} in a row`} />
      <div className="sat-stack">
        <Swap key={q.n} first={q.n === 0 || q.was !== undefined}>
          <Question spot={q.ask.spot} lesson={q.ask.lesson} was={q.was} onLesson={() => read(q.ask.lesson.id)}
            onAnswer={(ok, was) => { mark(q.ask.key, ok); keepDrill(id, ok); setQ({ ...q, was, right: q.right + (ok ? 1 : 0), of: q.of + 1, row: ok ? q.row + 1 : 0 }); }}
            next={{ label: 'Next question', run: () => { setQ({ ...q, n: q.n + 1, ask: deal(), was: undefined }); window.scrollTo(0, 0); } }} />
        </Swap>
      </div>
    </div>
  );
}
/** A round with an end: the review of today, a mix from the finished lessons, or the quiz of a section. Each wrong answer goes
    on the review list. Lesson scores do not change. */
function Round({ k, topic }: { k: string; topic?: Topic }) {
  const review = k === 'review';
  const deal = (): Asked[] => (topic ? quizFrom(topic) : review ? dealReview() : mixedFrom(readDone()));
  const [q, setQ, read] = useHeld(topic ? `quiz ${k}` : k, () => ({ list: deal(), at: 0, n: 0, right: 0, was: undefined as number | undefined, wrong: [] as Lesson[] }));
  const m = q.list[q.at], of = q.list.length;
  const on = (to: Partial<typeof q>) => { setQ({ ...q, n: q.n + 1, was: undefined, ...to }); window.scrollTo(0, 0); };
  const answer = (ok: boolean, was: number) => {
    mark(m.key, ok);
    const right = q.right + (ok ? 1 : 0);
    // the last answer ends the quiz, also when the player leaves before the result
    if (topic && q.at + 1 === of) finishQuiz(topic.id, right);
    setQ({ ...q, was, right, wrong: ok || q.wrong.includes(m.lesson) ? q.wrong : [...q.wrong, m.lesson] });
  };
  return (
    <Basic.Provider value={k === 'rules'}>
    <div className="felt-page">
      <Header back={backInSchool} title={topic ? `${topic.title} quiz` : review ? 'Review' : 'Mixed questions'} sub={m ? `Question ${q.at + 1} of ${of}` : undefined} />
      <div className="sat-stack">
        <Swap key={q.n} first={q.n === 0 || q.was !== undefined}>
          {m ? (
            <Question spot={m.spot} lesson={m.lesson} was={q.was} onLesson={() => read(m.lesson.id)} onAnswer={answer}
              next={{ label: q.at + 1 < of ? 'Next question' : 'See result', run: () => on({ at: q.at + 1 }) }} />
          ) : <Result k={k} topic={topic} right={q.right} of={of} wrong={q.wrong} read={read} again={() => on({ list: deal(), at: 0, right: 0, wrong: [] })} />}
        </Swap>
      </div>
    </div>
    </Basic.Provider>
  );
}
/** The end of a round: the score, the lessons to read again, and one next step. */
function Result({ k, topic, right, of, wrong, read, again }: { k: string; topic?: Topic; right: number; of: number; wrong: Lesson[]; read: (lesson: string) => void; again: () => void }) {
  const done = useDone(), { due, later } = useReview();
  const pass = !!topic && right >= QUIZ_PASS, after = topic && TOPICS[TOPICS.indexOf(topic) + 1];
  const open = topic?.lessons.filter((l) => done[l.id] === undefined).length ?? 0;
  const drill = pass ? DRILLS.find((d) => d.id === TOPIC_DRILL[topic!.id]) : undefined;
  // a pass finishes the section: the lessons not opened count as read, and no score changes
  const goOn = () => { topic!.lessons.forEach((l) => finish(l.id, READ)); const l = after!.lessons.find((x) => done[x.id] === undefined); go(l ? `learn/${l.id}` : 'learn', true); };
  const main = pass && after ? { label: `Go to ${after.title}`, run: goOn } : topic && wrong.length > 0 ? { label: `Read: ${wrong[0].title}`, run: () => read(wrong[0].id) }
    : k === 'review' && due > 0 ? { label: `Review ${count(due, 'question')}`, run: again } : k === 'mixed' && of > 0 ? { label: 'New questions', run: again } : { label: 'All lessons', run: () => backTo('learn') };
  const list = main.label.startsWith('Read: ') ? wrong.slice(1) : wrong;
  return (
    <section className="sat-glass sat-card felt-learn-read" role="status">
      <h2 className="sat-h2">{of ? `${right} of ${of} right` : k === 'review' ? 'Nothing to review today' : 'No lessons finished yet'}</h2>
      {pass && <p>{topic!.id === 'rules' ? 'You know enough to join a game.' : 'You know this section.'}{open > 0 && ` The next button marks ${open === 1 ? 'the last lesson' : `the ${open} lessons`} of ${topic!.title} as read.`}</p>}
      {topic && !pass && <p>{QUIZ_PASS} right is a pass. Read the lessons you missed, then take the quiz again.</p>}
      {!of && k === 'mixed' && <p>Finish a lesson first. Its questions then show here.</p>}
      {k === 'review' && later > 0 && <p>{later === 1 ? '1 question comes' : `${later} questions come`} back on a later day. A question leaves the list after right answers on 3 days.</p>}
      <button type="button" className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" onClick={main.run}>{main.label}</button>
      {drill && <button type="button" className="sat-btn sat-btn--block" onClick={() => go(`learn/practice/${drill.id}`)}>Practise: {drill.title}</button>}
      {topic && !pass && <button type="button" className="sat-btn sat-btn--block" onClick={again}>New questions</button>}
      {list.length > 0 && (
        <div className="felt-learn-again">
          <h3 className="sat-h3">Lessons to read</h3>
          <div className="felt-list">{list.map((l) => <button key={l.id} type="button" className="felt-row felt-row--slim" onClick={() => read(l.id)}><span className="felt-row-main felt-row-title">{l.title}</span></button>)}</div>
        </div>
      )}
    </section>
  );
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
  <dl className="felt-learn-words">{g.words.map(({ w, t }) => <div key={w}><dt>{w}</dt><dd><T not={[w]}>{t}</T></dd></div>)}</dl>) }))} />;
