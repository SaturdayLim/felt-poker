/* A lesson as a row of cards (owner, 30 Dec 2026): the idea, the explanation, a hand to play through, the questions one by one,
   and the takeaways. The bar at the top has a part for each step, and the main button stays under the thumb. A swipe or an
   arrow key turns a card too. The steps and the state are in src/learn/flow.ts; this file draws them. */
import { useContext, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { backInSchool, go, leftSchool } from '../router';
import { CardBack, Cards, Icon, PlayingCard, Sheet } from '../components/ui';
import { SPRING, calm, spring } from '../lib/motion';
import { swipeCommits } from '../lib/tabSwipe';
import { haptic } from '../lib/haptics';
import { MORE, type More } from '../learn/more';
import { nextAfter, topicOf, type Lesson } from '../learn/lessons';
import { START, canTurn, flow, progressOf, screensOf, stepsOf, type Act, type Flow, type Frame, type Step } from '../learn/flow';
import { DRILLS, DRILL_FOR } from '../learn/drills';
import { READ, finish, hasQuiz, spotKey, useQuiz } from '../learn/progress';
import { mark } from '../learn/review';
import { CREDITS, type Credit } from '../learn/credits';
import type { Card } from '../types';
import { TERMS, pieces } from '../learn/terms';
import { TWO_WAYS, pictureOf, tagOf, type Picture, type TwoWays } from '../learn/stage';
import { Bars, Moves, OpenLine, Piles, PotPic, SeatRow, TablePic } from './learnPics';
import { Basic, FIGURE_TITLE, FigureBody, Lines, Meanings, Question, Swap, T, WALK_STEPS, Walk, answersOf } from './learnParts';

/** Lessons left before the end, so a player who comes back goes on at the same card. */
const kept = new Map<string, Flow>();

export default function LessonFlow({ lesson, asked: opened }: { lesson: Lesson; /** Opened from a question: the last button returns to it. */ asked: boolean }) {
  const topic = topicOf(lesson.id)!, next = nextAfter(lesson.id), quiz = useQuiz();
  const steps = useMemo(() => stepsOf(lesson, MORE[lesson.id], WALK_STEPS), [lesson]);
  const screens = useMemo(() => screensOf(steps), [steps]);
  const [f, act] = useReducer(useMemo(() => flow(screens), [screens]), lesson.id, (id) => kept.get(id) ?? START);
  const [asked] = useState(opened), [list, setList] = useState(false);
  const sources = CREDITS[lesson.id] as Credit[] | undefined, [cited, setCited] = useState(false);
  const shut = useRef<((after?: () => void) => void) | null>(null);
  const n = lesson.spots.length, last = f.at === screens.length - 1, now = screens[f.at], moment = f.frame[f.at] ?? 0;
  const right = (q: number) => f.picks[q] !== undefined && answersOf(lesson.spots[q])[f.picks[q]].g === 'green';
  const score = Object.keys(f.picks).length === n ? lesson.spots.filter((_, q) => right(q)).length : null;
  const open = now.q !== undefined && f.picks[now.q] === undefined && !f.skipped[now.q];
  const ends = topic.lessons[topic.lessons.length - 1] === lesson && hasQuiz(topic) && quiz[topic.id] === undefined;

  // the place is kept, also while another tab is open. A lesson left at its last card is over, so it starts again the next time
  const over = useRef(last), holds = useRef(false);
  useEffect(() => { over.current = last; kept.set(lesson.id, f); }, [f, last, lesson]);
  useEffect(() => () => { if (over.current && !holds.current && !leftSchool()) kept.delete(lesson.id); }, [lesson]);
  // the last answer finishes the lesson, also when the player leaves before the takeaways. With a question skipped it counts as read
  useEffect(() => { if (score !== null) finish(lesson.id, score); else if (last) finish(lesson.id, READ); }, [score, last, lesson]);

  const marked = now.q !== undefined && f.chosen[now.q] !== undefined;
  const check = () => {
    if (now.q === undefined || !marked) return;
    const spot = lesson.spots[now.q];
    mark(spotKey(lesson.id, spot), answersOf(spot)[f.chosen[now.q]].g === 'green');
    act({ do: 'check' });
  };
  // the last button ends the lesson and goes back to where it was opened: School, or the question that sent the player here
  const onward = asked ? null : ends ? { label: 'Take the quiz', to: `learn/quiz/${topic.id}` } : next ? { label: `Next lesson: ${next.title}`, to: `learn/${next.id}` } : null;
  const main = last ? { label: 'Complete Lesson', run: backInSchool }
    : open ? { label: 'Check Answer', run: check }
    : { label: moment < now.frames - 1 ? (steps[now.step].k === 'tour' ? 'Next step' : 'Next action') : 'Continue', run: () => act({ do: 'next' }) };

  const view = useCards(f, act, (by) => canTurn(f, screens, by));
  // the cards beside the open one are ready, so a drag shows them; the one that leaves stays until it is out
  const near = [...new Set([f.at - 1, f.at, f.at + 1, f.from])].filter((i) => i >= 0 && i < screens.length).sort((a, b) => a - b);
  const bar = progressOf(f, screens), more = useMore(view, `${f.at} ${moment} ${now.q === undefined ? '' : f.picks[now.q]}`);
  return (
    <Basic.Provider value={topic.id === 'rules'}>
      <div className="felt-flow-room">
        <div className="felt-flow">
          <Meanings>
            <header className="felt-flow-head">
              <div className="felt-flow-top">
                <button type="button" className="sat-btn sat-btn--ghost" onClick={backInSchool}><Icon name="back" size={20} />{asked ? 'Question' : 'School'}</button>
                <h1>{lesson.title}</h1>
                <button type="button" className="sat-btn sat-btn--ghost felt-tnum" aria-haspopup="dialog" aria-label={`Step ${now.step + 1} of ${steps.length}. Show all cards`} onClick={() => setList(true)}>{now.step + 1}/{steps.length}<Icon name="chevron" size={16} /></button>
              </div>
              <div className="felt-flow-bar" role="progressbar" aria-label="Lesson progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={now.step + 1}>
                {bar.map((v, i) => <i key={i} style={{ '--v': v } as CSSProperties} />)}
              </div>
            </header>
            <main className="felt-flow-view" ref={view} data-more={more || undefined}>
              {near.map((i) => {
                const on = i === f.at, s = screens[i], step = steps[s.step];
                return (
                  <article key={`${s.q === undefined ? '' : f.round}-${i}`} className="felt-flow-card" data-on={on || undefined} aria-hidden={!on || undefined} {...(on ? {} : { inert: '' })} style={{ '--i': Math.sign(i - f.at) } as CSSProperties}>
                    {s.q !== undefined
                      ? <Ask lesson={lesson} q={s.q} was={f.picks[s.q]} chosen={f.chosen[s.q]} onChoose={(k) => act({ do: 'choose', q: s.q!, i: k })} onSkip={f.picks[s.q] === undefined && !f.skipped[s.q] ? () => act({ do: 'skip' }) : undefined} />
                      : <Body step={step} lesson={lesson} topic={topic.id} on={on} moment={f.frame[i] ?? 0}
                          recap={step.k === 'recap' ? <Recap lesson={lesson} score={score} onward={onward} again={() => act({ do: 'again' })} hold={() => { holds.current = true; }} credits={sources && (() => setCited(true))} /> : null} />}
                  </article>
                );
              })}
            </main>
            <footer className="felt-flow-foot">
              {f.at > 0 && <button type="button" className="sat-btn felt-flow-back" aria-label={moment > 0 ? 'Back one step' : 'Back one card'} onClick={() => act({ do: 'back' })}><Icon name="back" size={24} /></button>}
              <button type="button" className="sat-btn sat-btn--primary" aria-disabled={(open && !marked) || undefined} data-why={open && !marked ? 'Pick an answer first, or press Skip.' : undefined} onClick={() => main.run()}>{main.label}</button>
            </footer>
            {sources && <Sheet open={cited} onClose={() => setCited(false)} title={sources.length === 1 ? 'Source' : 'Sources'}><Sources of={sources} /></Sheet>}
            <Sheet open={list} onClose={() => setList(false)} title={lesson.title} dismissRef={shut}>
              <ol className="felt-flow-list">
                {screens.map((s, i) => {
                  const answer = s.q === undefined ? '' : f.picks[s.q] !== undefined ? (right(s.q) ? 'Right' : 'Missed') : f.skipped[s.q] ? 'Skipped' : '';
                  return (
                    <li key={i}><button type="button" className="felt-row felt-row--slim" aria-current={i === f.at ? 'step' : undefined} onClick={() => { const to = () => act({ do: 'jump', to: i }); if (shut.current) shut.current(to); else { setList(false); to(); } }}>
                      {/* the questions are one step, so only the first one has its number */}
                      <span className="felt-learn-mark" aria-hidden="true">{screens[i - 1]?.step === s.step ? '' : s.step + 1}</span>
                      <span className="felt-row-main felt-row-title">{nameOf(steps[s.step], s.q)}</span>
                      <span className="sat-small sat-muted">{i === f.at ? 'You are here' : answer}</span>
                    </button></li>
                  );
                })}
              </ol>
            </Sheet>
          </Meanings>
        </div>
      </div>
    </Basic.Provider>
  );
}

/** The name of a card in the list of all cards. */
function nameOf(step: Step, q?: number): string {
  switch (step.k) {
    case 'hook': return 'The idea';
    case 'part': return step.more.head;
    case 'points': case 'play': return step.head;
    case 'figure': return FIGURE_TITLE[step.kind];
    case 'tour': return 'A hand from start to end';
    case 'quiz': return `Question ${q! + 1}`;
    default: return 'Key takeaways';
  }
}

/** The part of a touch that a swipe reads. A mouse drag comes in the same form. */
interface Swipe { type: string; target: EventTarget | null; touches: ArrayLike<{ clientX: number; clientY: number }>; cancelable: boolean; preventDefault: () => void }
/** Swipes and arrow keys turn the cards. The cards follow the finger, and the CSS transition carries them on from where it lets go. */
function useCards(f: Flow, act: (a: Act) => void, can: (by: 1 | -1) => boolean) {
  const ref = useRef<HTMLElement>(null), live = useRef({ act, can });
  live.current = { act, can };
  useEffect(() => {
    const el = ref.current!;
    let s: { x: number; y: number; t: number; on: boolean } | null = null, dx = 0;
    const paint = (x: number | null) => { el.toggleAttribute('data-drag', x !== null); el.style.setProperty('--dx', `${x ?? 0}px`); };
    const start = (e: Swipe) => {
      const t = e.touches[0], at = e.target as Element;
      // the edges belong to the back swipe of the phone, and the hand chart follows a finger by itself
      s = e.touches.length > 1 || t.clientX <= 24 || t.clientX >= innerWidth - 24 || at.closest('[data-noswipe]') ? null : { x: t.clientX, y: t.clientY, t: performance.now(), on: false };
    };
    const move = (e: Swipe) => {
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
    const end = (e: Swipe) => {
      const g = s; s = null;
      if (!g?.on) return;
      paint(null);
      if (e.type === 'touchcancel') return;
      const by = dx < 0 ? 1 : -1;
      if (swipeCommits(dx, dx / Math.max(1, performance.now() - g.t), el.offsetWidth)) { haptic(6); live.current.act({ do: 'turn', by }); }
    };
    // a mouse drags a card like a finger does. The click at the end of a drag presses nothing
    let dragged = false;
    const as = (e: MouseEvent, type: string): Swipe => ({ type, target: e.target, touches: [{ clientX: e.clientX, clientY: e.clientY }], cancelable: e.cancelable, preventDefault: () => e.preventDefault() });
    const mouseMove = (e: MouseEvent) => { if (!(e.buttons & 1)) { mouseUp(e); return; } move(as(e, 'mousemove')); dragged ||= !!s?.on; };
    const mouseUp = (e: MouseEvent) => { window.removeEventListener('mousemove', mouseMove); window.removeEventListener('mouseup', mouseUp); end(as(e, 'mouseup')); };
    const mouseDown = (e: MouseEvent) => { dragged = false; if (e.button !== 0) return; start(as(e, 'mousedown')); window.addEventListener('mousemove', mouseMove); window.addEventListener('mouseup', mouseUp); };
    const click = (e: MouseEvent) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } dragged = false; };
    const key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowRight') live.current.act({ do: 'next' });
      if (e.key === 'ArrowLeft') live.current.act({ do: 'back' });
    };
    el.addEventListener('touchstart', start, { passive: true }); el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    el.addEventListener('mousedown', mouseDown); el.addEventListener('click', click, true);
    window.addEventListener('keydown', key);
    return () => {
      el.removeEventListener('touchstart', start); el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end); el.removeEventListener('touchcancel', end);
      el.removeEventListener('mousedown', mouseDown); el.removeEventListener('click', click, true);
      window.removeEventListener('mousemove', mouseMove); window.removeEventListener('mouseup', mouseUp);
      window.removeEventListener('keydown', key);
    };
  }, []);
  const was = useRef(f.at);
  useLayoutEffect(() => {
    const card = ref.current!.querySelector<HTMLElement>('.felt-flow-card[data-on]');
    if (card) card.scrollTop = 0;
    // a jump over several cards (the list, Try again): the card was not there to slide in, so it comes from its side here
    const by = f.at - was.current;
    if (Math.abs(by) > 1 && card && !calm()) spring(card, (p) => ({ transform: `translateX(${Math.sign(by) * 100 * (1 - p)}%)` }), SPRING.grow, { fill: 'none' });
    was.current = f.at;
  }, [f.at, f.round]);
  return ref;
}

/* ------------------------------- the cards ------------------------------- */

function Body({ step, lesson, topic, on, moment, recap }: { step: Step; lesson: Lesson; topic: string; on: boolean; moment: number; recap: ReactNode }) {
  switch (step.k) {
    case 'hook': return <Hook lesson={lesson} topic={topic} on={on} />;
    case 'part': return <Part m={step.more} />;
    case 'points': return <div className="felt-flow-in"><h2 className="felt-flow-title">{step.head}</h2><ul className="felt-learn-points felt-flow-say">{step.points.map((p) => <li key={p}><T as="span">{p}</T></li>)}</ul></div>;
    case 'figure': return <div className="felt-flow-in"><h2 className="sat-h2">{FIGURE_TITLE[step.kind]}</h2>{step.kind !== 'walk' && <FigureBody kind={step.kind} />}</div>;
    case 'tour': return <div className="felt-flow-in"><Walk i={moment} /></div>;
    case 'play': return <Play head={step.head} frames={step.frames} at={moment} end={step.end} />;
    default: return recap;
  }
}

/** The felt at the top of a card, where the picture stands. */
const Stage = ({ children, half }: { children: ReactNode; /** Takes the top half of the card. */ half?: boolean }) => <div className="felt-stage" data-half={half || undefined}>{children}</div>;

/** Real cards or chips on the cloth. */
function OnFelt({ p }: { p: Picture }) {
  const set = (label: string, cards: Card[], k: number) => (
    <div key={k} className="felt-stage-set" data-many={cards.length > 2 || undefined}>
      <span className="felt-cards">{cards.length ? cards.map((c) => <PlayingCard key={c} card={c} />) : <><CardBack /><CardBack /></>}</span>{label && <span className="sat-small">{label}</span>}
    </div>
  );
  return (
    <div className="felt-stage-cloth" data-column={(p.sets?.[0][1].length ?? 0) > 2 || undefined}>
      {p.sum && <Piles of={p.sum} />}
      {p.board && <div className="felt-stage-board"><Cards cards={p.board} board /></div>}
      {(p.sets || p.hole) && <div className="felt-stage-sets">{p.sets?.map(([label, cards], k) => set(label, cards, k))}{p.hole && set(p.board ? 'Your cards' : '', p.hole, 9)}</div>}
    </div>
  );
}

const BEAT = 1000;
/** Two ways the same hand can end. A press on a tab plays that ending once; the pot goes to you at the end. */
function Endings({ of, on }: { of: TwoWays; on: boolean }) {
  const [tab, setTab] = useState(0), [run, setRun] = useState(0), end = of.ways[tab].beats.length - 1;
  const still = () => calm() || document.documentElement.hasAttribute('data-motion-off');
  const [beat, setBeat] = useState(() => (still() ? end : 0));
  // it plays while the card is open, and waits when the card is not
  useEffect(() => {
    if (!on || beat >= end) return;
    const t = setTimeout(() => setBeat(beat + 1), BEAT);
    return () => clearTimeout(t);
  }, [on, beat, end, run]);
  const play = (k: number) => { setTab(k); setRun(run + 1); setBeat(still() ? of.ways[k].beats.length - 1 : 0); };
  const b = of.ways[tab].beats[beat];
  return (
    <Stage half>
      <div className="felt-stage-tabs" role="group" aria-label="How the pot is won" style={{ '--at': tab } as CSSProperties}>
        {of.ways.map((w, k) => <button key={w.tab} type="button" aria-pressed={k === tab} onClick={() => play(k)}>{w.tab}</button>)}
      </div>
      <Swap key={tab} first={run === 0}><TablePic key={run} stage s={{ ...b.hand, board: b.board }} names={of.names} hole={of.hole} show={b.show} win={b.win} /></Swap>
      <p className="felt-stage-say" aria-live="polite">{b.say}</p>
    </Stage>
  );
}

/** The idea of the lesson: the stage, a tag, the title and two sentences at most. A word that this lesson explains is not a link here. */
function Hook({ lesson, topic, on }: { lesson: Lesson; topic: string; on: boolean }) {
  const idea = useMemo(() => pieces(lesson.idea, new Set(TERMS.filter((w) => w.in === lesson.id).map((w) => w.w)), topic === 'rules'), [lesson, topic]);
  const p = pictureOf(lesson), two = TWO_WAYS[lesson.id];
  return (
    <div className="felt-flow-in">
      {two ? <Endings of={two} on={on} /> : p && <Stage half>{p.hand ? <TablePic stage s={{ ...p.hand, board: p.board }} hole={p.hole} /> : <OnFelt p={p} />}</Stage>}
      <span className="felt-flow-tag">{tagOf(lesson.id, topic)}</span>
      <h2 className="felt-flow-title">{lesson.title}</h2>
      <T className="felt-flow-say" pieces={idea}>{lesson.idea}</T>
    </div>
  );
}

/** True while the open card has more below, so the page can show it: a card may look complete where the screen cuts it off. */
function useMore(view: RefObject<HTMLElement>, key: string) {
  const [more, setMore] = useState(false);
  useEffect(() => {
    const card = view.current?.querySelector<HTMLElement>('.felt-flow-card[data-on]');
    if (!card) return;
    const read = () => setMore(card.scrollHeight - card.clientHeight - card.scrollTop > 12);
    read();
    const size = new ResizeObserver(read);
    size.observe(card);
    if (card.firstElementChild) size.observe(card.firstElementChild);
    card.addEventListener('scroll', read, { passive: true });
    return () => { size.disconnect(); card.removeEventListener('scroll', read); };
  }, [view, key]);
  return more;
}

/** Each poker word is a link once on a card, so the blocks share the words that they have linked. */
function useCardWords(m: More | undefined) {
  const basic = useContext(Basic);
  return useMemo(() => { const seen = new Set<string>(); return m && { say: sentences(m.text).map((t) => pieces(t, seen, basic)), rest: [...m.points, m.key, m.note ?? ''].map((t) => pieces(t, seen, basic)) }; }, [m, basic]);
}
/** A text with each sentence on a line of its own (owner, 31 Dec 2026). */
const sentences = (t: string) => t.replace(/([.?!]"?) (?=[A-Z"])/g, '$1\n').split('\n');
const Setup = ({ t, words }: { t: string; words: Words }) => <div className="felt-flow-setup">{sentences(t).map((x, i) => <T key={x} bold className="felt-flow-say" pieces={words.say[i]}>{x}</T>)}</div>;
type Words = NonNullable<ReturnType<typeof useCardWords>>;
/** The logic in two points, and the one rule to remember. */
const Points = ({ m, words }: { m: More; words: Words }) => <>
  <ul className="felt-learn-points">{m.points.map((p, i) => <li key={p}><T as="span" pieces={words.rest[i]}>{p}</T></li>)}</ul>
  <T className="felt-flow-key" pieces={words.rest[2]}>{m.key}</T>
  {m.note && <p className="felt-flow-note"><b>Note:</b> <T as="span" pieces={words.rest[3]}>{m.note}</T></p>}
</>;

/** One part of the explanation in four blocks: the setup, a picture, two points and the rule (src/learn/more.ts). */
function Part({ m }: { m: More }) {
  const words = useCardWords(m)!;
  return (
    <div className="felt-flow-in felt-flow-part">
      <h2 className="sat-h2">{m.head}</h2>
      <Setup t={m.text} words={words} />
      {m.hand ? <Stage><TablePic stage s={{ ...m.hand, board: m.board }} hole={m.hole} /></Stage> : !m.pay && (m.hole || m.board || m.sum || m.sets) && <Stage><OnFelt p={m} /></Stage>}
      {m.acts && <Stage><div className="felt-stage-cloth"><Moves of={m.acts} /></div></Stage>}
      {m.pay && <Stage><PotPic of={m.pay} /></Stage>}
      {m.opens && <OpenLine />}
      {m.seats && <SeatRow on={m.seats} />}
      {m.steps && <Lines of={m.steps} />}
      {m.bars && <Bars of={m.bars} />}
      <Points m={m} words={words} />
    </div>
  );
}

/** A hand to play through. The main button moves it on; the table shows the move and the line under it says it. */
function Play({ head, frames, at, end }: { head: string; frames: Frame[]; at: number; end?: More }) {
  const s = frames[at], words = useCardWords(end), over = at === frames.length - 1;
  return (
    <div className="felt-flow-in">
      <Stage>{s.hand ? <TablePic stage s={{ ...s.hand, board: s.board }} hot={s.hot} hole={s.hole} /> : <OnFelt p={s} />}</Stage>
      <div className="felt-flow-hand"><h2 className="sat-h2">{head}</h2><span className="sat-small sat-muted felt-tnum">{at + 1} of {frames.length}</span></div>
      <div className="felt-flow-now" aria-live="polite"><Swap key={at} first={at === 0}>{over && words ? <Setup t={s.say} words={words} /> : <T className="felt-flow-say">{s.say}</T>}</Swap></div>
      {over && end && words && <div className="felt-flow-end"><Points m={end} words={words} /></div>}
    </div>
  );
}

/** One question. The main button of the lesson checks the answer. */
function Ask({ lesson, q, was, chosen, onChoose, onSkip }: { lesson: Lesson; q: number; was?: number; chosen?: number; onChoose: (i: number) => void; onSkip?: () => void }) {
  const label = `Question ${q + 1} of ${lesson.spots.length}`;
  return (
    <div className="felt-flow-in">
      <div className="felt-flow-row"><span className="sat-small sat-muted">{label}</span>{onSkip && <button type="button" className="sat-btn sat-btn--ghost" onClick={onSkip}>Skip</button>}</div>
      <Question flat spot={lesson.spots[q]} label={label} was={was} chosen={chosen} onChoose={onChoose} />
    </div>
  );
}

/** The takeaways, with one thing to do at the next game. */
/** Learn more opens the sources of a lesson, and nothing else (owner, 31 Dec 2026). */
function Sources({ of }: { of: Credit[] }) {
  return (
    <ul className="felt-sources">
      {of.map((c) => (
        <li key={c.url}>
          <span>{c.name ? `${c.name}, ${c.company}` : c.company}</span>
          <a href={c.url} target="_blank" rel="noopener noreferrer"><span className="felt-source-link">{c.title}</span></a>
        </li>
      ))}
    </ul>
  );
}

function Recap({ lesson, score, onward, again, hold, credits }: { /** Opens the sources, when the lesson has any. */ credits?: () => void; lesson: Lesson; score: number | null; onward: { label: string; to: string } | null; again: () => void; hold: () => void }) {
  const n = lesson.spots.length, drill = DRILLS.find((d) => d.id === DRILL_FOR[lesson.id]);
  return (
    <div className="felt-flow-in">
      <h2 className="felt-flow-title">Key takeaways</h2>
      <ul className="felt-learn-points">{[lesson.idea, ...lesson.points].map((p) => <li key={p}><T as="span">{p}</T></li>)}</ul>
      <section className="felt-flow-tip"><Icon name="flag" size={24} /><h3 className="sat-h3">Try at your next game</h3><T>{lesson.tryIt}</T></section>
      {credits && <button type="button" className="felt-source-more" onClick={credits}><span className="felt-source-link">Learn more</span></button>}
      {score !== null && <p className="felt-flow-score felt-tnum">{score === n && <span aria-hidden="true"><Icon name="check" size={24} stroke={2.6} /></span>}{score} of {n} right{score < n && (n - score === 1 ? '. The one you missed comes back in Review.' : '. The ones you missed come back in Review.')}</p>}
      {onward && <button type="button" className="sat-btn sat-btn--block" onClick={() => go(onward.to, true)}>{onward.label}</button>}
      {drill && <button type="button" className="sat-btn sat-btn--block" onClick={() => { hold(); go(`learn/practice/${drill.id}`); }}>Practise: {drill.title}</button>}
      <button type="button" className="sat-btn sat-btn--ghost sat-btn--block" onClick={again}>{score === null ? 'Go to the questions' : 'Try the questions again'}</button>
    </div>
  );
}
