/* A lesson as a row of cards (owner, 30 Dec 2026): the idea, the explanation, a hand to play through, the questions one by one,
   and the takeaways. The bar at the top has a part for each step, and the main button stays under the thumb. A swipe or an
   arrow key turns a card too. The steps and the state are in src/learn/flow.ts; this file draws them. */
import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { back, go } from '../router';
import { Cards, Icon } from '../components/ui';
import { SPRING, calm, spring } from '../lib/motion';
import { swipeCommits } from '../lib/tabSwipe';
import { haptic } from '../lib/haptics';
import { MORE, type More } from '../learn/more';
import { nextAfter, topicOf, type Lesson } from '../learn/lessons';
import { START, canTurn, flow, progressOf, screensOf, stepsOf, type Act, type Flow, type Frame, type Step } from '../learn/flow';
import { DRILLS, DRILL_FOR } from '../learn/drills';
import { READ, finish, hasQuiz, spotKey, useQuiz } from '../learn/progress';
import { mark } from '../learn/review';
import { TERMS, pieces } from '../learn/terms';
import { Piles, TablePic } from './learnPics';
import { Basic, FIGURE_TITLE, FigureBody, Lines, Meanings, Question, Scene, Swap, T, TableCards, WALK_STEPS, Walk, answersOf } from './learnParts';

/** Lessons left before the end, so a player who comes back goes on at the same card. */
const kept = new Map<string, Flow>();

export default function LessonFlow({ lesson, asked: opened }: { lesson: Lesson; /** Opened from a question: the last button returns to it. */ asked: boolean }) {
  const topic = topicOf(lesson.id)!, next = nextAfter(lesson.id), quiz = useQuiz();
  const steps = useMemo(() => stepsOf(lesson, MORE[lesson.id], WALK_STEPS), [lesson]);
  const screens = useMemo(() => screensOf(steps), [steps]);
  const [f, act] = useReducer(useMemo(() => flow(screens), [screens]), lesson.id, (id) => kept.get(id) ?? START);
  const [asked] = useState(opened);
  const n = lesson.spots.length, last = f.at === screens.length - 1, now = screens[f.at], moment = f.frame[f.at] ?? 0;
  const right = (q: number) => f.picks[q] !== undefined && answersOf(lesson.spots[q])[f.picks[q]].g === 'green';
  const score = Object.keys(f.picks).length === n ? lesson.spots.filter((_, q) => right(q)).length : null;
  const open = now.q !== undefined && f.picks[now.q] === undefined && !f.skipped[now.q];
  const ends = topic.lessons[topic.lessons.length - 1] === lesson && hasQuiz(topic) && quiz[topic.id] === undefined;

  // the place is kept until the lesson is over
  useEffect(() => { if (last) kept.delete(lesson.id); else kept.set(lesson.id, f); }, [f, last, lesson]);
  // the last answer finishes the lesson, also when the player leaves before the takeaways. With a question skipped it counts as read
  useEffect(() => { if (score !== null) finish(lesson.id, score); else if (last) finish(lesson.id, READ); }, [score, last, lesson]);

  const pick = (q: number, ok: boolean, i: number) => { mark(spotKey(lesson.id, lesson.spots[q]), ok); act({ do: 'pick', q, i }); };
  const leave = () => { if (asked) back('learn'); else go(ends ? `learn/quiz/${topic.id}` : next ? `learn/${next.id}` : 'learn/practice/mixed', true); };
  const main = last ? { label: asked ? 'Back to the questions' : ends ? 'Take the quiz' : next ? 'Next lesson' : 'Practise', run: leave }
    : { label: open ? 'Pick an answer' : moment < now.frames - 1 ? (steps[now.step].k === 'tour' ? 'Next step' : 'Next action') : 'Continue', run: () => act({ do: 'next' }) };

  const view = useCards(f, act, (by) => canTurn(f, screens, by));
  // the cards beside the open one are ready, so a drag shows them; the one that leaves stays until it is out
  const near = [...new Set([f.at - 1, f.at, f.at + 1, f.from])].filter((i) => i >= 0 && i < screens.length).sort((a, b) => a - b);
  const bar = progressOf(f, screens);
  return (
    <Basic.Provider value={topic.id === 'rules'}>
      <div className="felt-flow-room">
        <div className="felt-flow">
          <Meanings>
            <header className="felt-flow-head">
              <div className="felt-flow-top">
                <button type="button" className="sat-btn sat-btn--ghost" aria-label="Leave the lesson" onClick={() => back('learn')}><Icon name="close" size={24} /></button>
                <h1>{lesson.title}</h1>
                <span className="sat-small sat-muted sat-num" aria-hidden="true">{now.step + 1}/{steps.length}</span>
              </div>
              <div className="felt-flow-bar" role="progressbar" aria-label="Lesson progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={now.step + 1}>
                {bar.map((v, i) => <i key={i} style={{ '--v': v } as CSSProperties} />)}
              </div>
            </header>
            <main className="felt-flow-view" ref={view}>
              {near.map((i) => {
                const on = i === f.at, s = screens[i], step = steps[s.step];
                return (
                  <article key={`${s.q === undefined ? '' : f.round}-${i}`} className="felt-flow-card" data-on={on || undefined} aria-hidden={!on || undefined} {...(on ? {} : { inert: '' })} style={{ '--i': Math.sign(i - f.at) } as CSSProperties}>
                    {s.q !== undefined
                      ? <Ask lesson={lesson} q={s.q} was={f.picks[s.q]} onSkip={f.picks[s.q] === undefined && !f.skipped[s.q] ? () => act({ do: 'skip' }) : undefined} onAnswer={(ok, k) => pick(s.q!, ok, k)} />
                      : <Body step={step} lesson={lesson} icon={topic.icon} moment={f.frame[i] ?? 0}
                          recap={step.k === 'recap' ? <Recap lesson={lesson} score={score} again={() => act({ do: 'again' })} hold={() => kept.set(lesson.id, f)} /> : null} />}
                  </article>
                );
              })}
            </main>
            <footer className="felt-flow-foot">
              {f.at > 0 && <button type="button" className="sat-btn felt-flow-back" aria-label={moment > 0 ? 'Back one step' : 'Back one card'} onClick={() => act({ do: 'back' })}><Icon name="back" size={24} /></button>}
              <button type="button" className="sat-btn sat-btn--primary" aria-disabled={open || undefined} data-why={open ? 'Pick an answer first, or press Skip.' : undefined} onClick={() => !open && main.run()}>{main.label}</button>
            </footer>
          </Meanings>
        </div>
      </div>
    </Basic.Provider>
  );
}

/** Swipes and arrow keys turn the cards. The cards follow the finger, and the CSS transition carries them on from where it lets go. */
function useCards(f: Flow, act: (a: Act) => void, can: (by: 1 | -1) => boolean) {
  const ref = useRef<HTMLElement>(null), live = useRef({ act, can });
  live.current = { act, can };
  useEffect(() => {
    const el = ref.current!;
    let s: { x: number; y: number; t: number; on: boolean } | null = null, dx = 0;
    const paint = (x: number | null) => { el.toggleAttribute('data-drag', x !== null); el.style.setProperty('--dx', `${x ?? 0}px`); };
    const start = (e: TouchEvent) => {
      const t = e.touches[0], at = e.target as Element;
      // the edges belong to the back swipe of the phone, and the hand chart follows a finger by itself
      s = e.touches.length > 1 || t.clientX <= 24 || t.clientX >= innerWidth - 24 || at.closest('[data-noswipe]') ? null : { x: t.clientX, y: t.clientY, t: performance.now(), on: false };
    };
    const move = (e: TouchEvent) => {
      if (!s) return;
      const t = e.touches[0], x = t.clientX - s.x, y = Math.abs(t.clientY - s.y);
      if (!s.on) {
        if (y > 10 && y > Math.abs(x)) { s = null; return; }
        if (Math.abs(x) < 14 || Math.abs(x) < y * 1.5) return;
        s.on = true;
      }
      if (e.cancelable) e.preventDefault();
      dx = x;
      // no card on that side, or a question with no answer yet: the card pulls against a band
      if (!calm()) paint(live.current.can(x < 0 ? 1 : -1) ? x : Math.sign(x) * Math.min(44, Math.abs(x) * 0.2));
    };
    const end = (e: TouchEvent) => {
      const g = s; s = null;
      if (!g?.on) return;
      paint(null);
      if (e.type === 'touchcancel') return;
      const by = dx < 0 ? 1 : -1;
      if (swipeCommits(dx, dx / Math.max(1, performance.now() - g.t), el.offsetWidth)) { haptic(6); live.current.act({ do: 'turn', by }); }
    };
    const key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowRight') live.current.act({ do: 'next' });
      if (e.key === 'ArrowLeft') live.current.act({ do: 'back' });
    };
    el.addEventListener('touchstart', start, { passive: true }); el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    window.addEventListener('keydown', key);
    return () => {
      el.removeEventListener('touchstart', start); el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end); el.removeEventListener('touchcancel', end);
      window.removeEventListener('keydown', key);
    };
  }, []);
  const round = useRef(f.round);
  useLayoutEffect(() => {
    const card = ref.current!.querySelector<HTMLElement>('.felt-flow-card[data-on]');
    if (card) card.scrollTop = 0;
    // Try again jumps back over several cards: the first question was not there to slide in, so it comes from the left here
    if (round.current !== f.round && card && !calm()) spring(card, (p) => ({ transform: `translateX(${-100 * (1 - p)}%)` }), SPRING.grow, { fill: 'none' });
    round.current = f.round;
  }, [f.at, f.round]);
  return ref;
}

/* ------------------------------- the cards ------------------------------- */

function Body({ step, lesson, icon, moment, recap }: { step: Step; lesson: Lesson; icon: string; moment: number; recap: ReactNode }) {
  switch (step.k) {
    case 'hook': return <Hook lesson={lesson} icon={icon} />;
    case 'part': return <Part m={step.more} />;
    case 'points': return <div className="felt-flow-in" data-mid=""><h2 className="felt-flow-title">{step.head}</h2><ul className="felt-learn-points felt-flow-say">{step.points.map((p) => <li key={p}><T as="span">{p}</T></li>)}</ul></div>;
    case 'figure': return <div className="felt-flow-in" data-mid=""><h2 className="sat-h2">{FIGURE_TITLE[step.kind]}</h2>{step.kind !== 'walk' && <FigureBody kind={step.kind} />}</div>;
    case 'tour': return <div className="felt-flow-in"><Walk i={moment} /></div>;
    case 'play': return <Play head={step.head} frames={step.frames} at={moment} />;
    default: return recap;
  }
}

/** The idea of the lesson: a picture, the title and two sentences at most. A word that this lesson explains is not a link here. */
function Hook({ lesson, icon }: { lesson: Lesson; icon: string }) {
  const rules = topicOf(lesson.id)?.id === 'rules', more = MORE[lesson.id], ex = lesson.example;
  const idea = useMemo(() => pieces(lesson.idea, new Set(TERMS.filter((w) => w.in === lesson.id).map((w) => w.w)), rules), [lesson, rules]);
  const sum = more?.find((m) => m.sum)?.sum, seat = ex?.hand ?? more?.find((m) => m.hand)?.hand, cards = ex ?? more?.find((m) => m.hole || m.board);
  return (
    <div className="felt-flow-in" data-mid="">
      <div className="felt-flow-art">
        {seat ? <><TablePic s={{ ...seat, acts: [[]] }} />{ex?.hole && <Cards cards={ex.hole} />}</>
          : cards ? <TableCards hole={cards.hole} board={cards.board} />
            : sum ? <Piles of={sum} /> : <span className="felt-flow-sign" aria-hidden="true"><Icon name={icon} size={48} /></span>}
      </div>
      <h2 className="felt-flow-title">{lesson.title}</h2>
      <T className="felt-flow-say" pieces={idea}>{lesson.idea}</T>
    </div>
  );
}

/** One part of the explanation, with its picture above the words. */
function Part({ m }: { m: More }) {
  return (
    <div className="felt-flow-in" data-mid="">
      {m.hand ? <Scene s={{ ...m.hand, hole: m.hole, board: m.board }} /> : <TableCards hole={m.hole} board={m.board} />}
      {m.sum && <Piles of={m.sum} />}
      <h2 className="sat-h2">{m.head}</h2>
      {m.steps && <Lines of={m.steps} />}
      <T className={m.hand || m.steps ? undefined : 'felt-flow-say'}>{m.text}</T>
    </div>
  );
}

/** A hand to play through. The main button moves it on; the table shows the move and the line under it says it. */
function Play({ head, frames, at }: { head: string; frames: Frame[]; at: number }) {
  const s = frames[at];
  return (
    <div className="felt-flow-in">
      <div className="felt-flow-hand"><h2 className="sat-h2">{head}</h2><span className="sat-small sat-muted sat-num">{at + 1} of {frames.length}</span></div>
      {s.hand ? <TablePic s={{ ...s.hand, board: s.board }} hot={s.hot} /> : <TableCards hole={s.hole} board={s.board} />}
      {s.hand && s.hole && <div className="felt-flow-you"><span className="sat-small sat-muted">Your cards</span><Cards cards={s.hole} /></div>}
      <div className="felt-flow-now" aria-live="polite"><Swap key={at} first={at === 0}><T className="felt-flow-say">{s.say}</T></Swap></div>
    </div>
  );
}

/** One question. The answer shows its grade at once, and the reason moves into view when it is under the edge. */
function Ask({ lesson, q, was, onAnswer, onSkip }: { lesson: Lesson; q: number; was?: number; onAnswer: (ok: boolean, picked: number) => void; onSkip?: () => void }) {
  const ref = useRef<HTMLDivElement>(null), first = useRef(true), label = `Question ${q + 1} of ${lesson.spots.length}`;
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (was === undefined) return;
    // after the reason has opened
    const t = setTimeout(() => {
      const card = ref.current?.closest('.felt-flow-card'), el = ref.current?.querySelector('.felt-learn-answer[data-picked]');
      if (!card || !el) return;
      const c = card.getBoundingClientRect(), r = el.getBoundingClientRect(), under = ref.current!.getBoundingClientRect().bottom - c.bottom + 24;
      // as far as the picked answer can go without leaving the top
      if (under > 0) card.scrollBy({ top: Math.min(under, Math.max(0, r.top - c.top - 24)), behavior: calm() || document.documentElement.hasAttribute('data-motion-off') ? 'auto' : 'smooth' });
    }, calm() ? 0 : 360);
    return () => clearTimeout(t);
  }, [was]);
  return (
    <div className="felt-flow-in" ref={ref}>
      <div className="felt-flow-row"><span className="sat-small sat-muted">{label}</span>{onSkip && <button type="button" className="sat-btn sat-btn--ghost" onClick={onSkip}>Skip</button>}</div>
      <Question flat spot={lesson.spots[q]} label={label} was={was} onAnswer={onAnswer} />
    </div>
  );
}

/** The takeaways, with one thing to do at the next game. */
function Recap({ lesson, score, again, hold }: { lesson: Lesson; score: number | null; again: () => void; hold: () => void }) {
  const n = lesson.spots.length, drill = DRILLS.find((d) => d.id === DRILL_FOR[lesson.id]);
  return (
    <div className="felt-flow-in">
      <h2 className="felt-flow-title">Key takeaways</h2>
      <ul className="felt-learn-points">{[lesson.idea, ...lesson.points].map((p) => <li key={p}><T as="span">{p}</T></li>)}</ul>
      <section className="felt-flow-tip"><Icon name="flag" size={24} /><h3 className="sat-h3">Try at your next game</h3><T>{lesson.tryIt}</T></section>
      {score !== null && <p className="felt-flow-score sat-num">{score === n && <span aria-hidden="true"><Icon name="check" size={24} stroke={2.6} /></span>}{score} of {n} right{score < n && (n - score === 1 ? '. The one you missed comes back in Review.' : '. The ones you missed come back in Review.')}</p>}
      {drill && <button type="button" className="sat-btn sat-btn--block" onClick={() => { hold(); go(`learn/practice/${drill.id}`); }}>Practise: {drill.title}</button>}
      <button type="button" className="sat-btn sat-btn--ghost sat-btn--block" onClick={again}>{score === null ? 'Go to the questions' : 'Try the questions again'}</button>
    </div>
  );
}
