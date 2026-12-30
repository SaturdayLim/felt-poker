/* Trial report pages (Game Summary, Players, Compare), built from a Nightcap backup with the app's own logic,
   CSS and chart parts, for a layout review before they go into the app. Data stays in trial/.
   Review rules: chips only (no money, no unit word); graphics before words; a number never runs straight
   into a word ("Flop (33)", "Bel: +78"); every tip line on its own line; legends where a colour is not
   named in the chart; sections in game order.
   Two modes:
   - Host view: opened from the dev server with a backup (?src=...). Every player is open.
   - Shared report: one HTML file with the data inside (#felt-report). Game Summary and Compare are open to
     everyone; each player page opens only with that player's code (see trial-lock.ts). */
import { Fragment, StrictMode, createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { CodeBoxes } from '../src/components/codeBoxes';
import '../src/saturday/css/tokens.css';
import '../src/saturday/css/skin-felt.css';

document.documentElement.setAttribute('data-skin', 'felt');
import '../src/saturday/css/saturday.css';
import '../src/styles.css';
import '../src/css/stats.css';
import './trial-report.css';
import { Cards, Help, Icon, Info, Toggle } from '../src/components/ui';
import { bountyFromRules, critiqueFor, streetPots, type CritClose, type CritNote, type HandCrit, type PlayerCrit } from '../src/report/critique';
import { against, decisionsOf, replays, topReads } from '../src/report/reads';
import { ReadList, SURE_WORD } from '../src/components/reads';
import { plainWords } from '../src/report/plain';
import { BackToBack, CountBars } from '../src/components/charts';
import { Headline, StatRows } from '../src/components/statRows';
import type { Luck } from '../src/report/luck';
import { niceStep, units } from '../src/lib/format';
import { RANKS } from '../src/lib/cards';
import { AWARD_LIST, buildModel, type Award, type HandView, type TrialModel, type TrialPlayer } from '../src/report/model';
import { ICON_DETAIL, ICON_GRID, ICON_STROKE, awardPaths } from '../src/report/awardIcons';
import { unlock, type LockBox } from '../src/report/lock';
import type { Joint72, JointAct, JointHand } from '../src/report/joint';
import { haptic } from '../src/lib/haptics';
import { HELP, type HelpKey } from '../src/lib/help';

type View = 'summary' | 'players' | 'compare' | 'settings' | 'log';
interface ReportFile { model: TrialModel; locks: Record<string, LockBox>; joint?: boolean }
const TAB_LABEL: Record<View, string> = { summary: 'Summary', players: 'Players', compare: 'Compare', settings: 'Settings', log: 'Game Log' };
const gap = (n: number) => ({ ['--sat-gap' as string]: `var(--sat-space-${n})` });
const signed = (v: number) => `${v > 0 ? '+' : ''}${units(Math.round(v))}`;
const REDUCED = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
/** Hides closed content from the keyboard and screen readers (React 18 has no inert prop). */
const inertWhen = (on: boolean) => (on ? ({ inert: '' } as object) : {});
const tone = (v: number) => (v > 0 ? 'felt-up' : v < 0 ? 'felt-down' : '');

/** Info tip with one line per entry (standing rule: separate lines, never one run-on paragraph). */
function Tip({ title, lines }: { title: string; lines: string[] }) {
  return <Info title={title}>{lines.map((l) => <span key={l} className="felt-tip-line">{l}</span>)}</Info>;
}

function App() {
  const inline = useRef<ReportFile | null | undefined>(undefined);
  if (inline.current === undefined) { const t = document.getElementById('felt-report')?.textContent; inline.current = t ? (JSON.parse(t) as ReportFile) : null; }
  const [m, setM] = useState<TrialModel | null>(inline.current?.model ?? null);
  const [locks, setLocks] = useState<Record<string, LockBox> | null>(inline.current?.locks ?? null);
  /** Joint report: every player agreed on the host phone, so no player page is locked. */
  const [joint, setJoint] = useState<boolean>(!!inline.current?.joint);
  const [err, setErr] = useState('');
  const [view, setView] = useState<View>('summary');
  const [pid, setPid] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'));
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);
  // a tab or player change cross-fades: the old view fades out (120 ms), then the new one fades in (200 ms)
  const [shown, setShown] = useState<{ view: View; pid: string | null }>({ view, pid });
  const [out, setOut] = useState(false);
  const want = { view, pid: view === 'players' ? pid : null };
  const same = shown.view === want.view && (shown.view !== 'players' || shown.pid === want.pid);
  useEffect(() => {
    if (same) { setOut(false); return; }
    setOut(true);
    const t = window.setTimeout(() => { setShown(want); setOut(false); }, REDUCED() ? 150 : 120);
    return () => window.clearTimeout(t);
  }, [view, pid]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (inline.current) return;
    const src = new URLSearchParams(location.search).get('src') ?? '/trial/potato-backup.json';
    fetch(src).then((r) => r.json()).then((b) => (b.model ? (setM(b.model), setLocks(b.locks), setJoint(!!b.joint)) : setM(buildModel(b)))).catch((e) => setErr(String(e)));
  }, []);
  if (err) return <p className="sat-small">Report unable to load: {err}</p>;
  if (!m) return <p className="sat-small sat-muted" style={{ padding: 16 }}>Loading the report.</p>;
  const tabs = ['summary', 'players', 'compare', 'settings', ...(m.log ? ['log'] : [])] as View[];
  const sel = m.players.find((p) => p.id === pid) ?? [...m.players].sort((a, b) => b.net - a.net)[0];
  const selShown = m.players.find((p) => p.id === shown.pid) ?? sel;
  const open = (id: string) => { setPid(id); setView('players'); window.scrollTo({ top: 0, behavior: REDUCED() ? 'auto' : 'smooth' }); };
  // a joint report adds the Joint chip after the players: the table's view with every entered card
  const jointOn = joint && !!m.joint;
  const isJoint = jointOn && shown.pid === JOINT;
  const unlocked = (p: TrialPlayer) => setM({ ...m, players: m.players.map((x) => (x.id === p.id ? { ...p, locked: false } : x)) });
  return (
    <div className="felt-app">
      <div className="felt-page trial">
        <header className="trial-head">
          <div>
            <div className="felt-header-title">{m.game}</div>
            <small className="sat-muted">{m.date}, {m.hands} {m.hands === 1 ? 'hand' : 'hands'}, {m.minutes} min</small>
            {joint && <JointMark />}
          </div>
          <div className="sat-seg" role="radiogroup" aria-label="Theme">
            <button type="button" role="radio" aria-checked={theme === 'dark'} aria-label="Dark" onClick={() => setTheme('dark')}><Icon name="moon" size={16} /></button>
            <button type="button" role="radio" aria-checked={theme === 'light'} aria-label="Light" onClick={() => setTheme('light')}><Icon name="sun" size={16} /></button>
          </div>
        </header>
        <div className="sat-seg sat-seg--block trial-tabs" role="radiogroup" aria-label="Report" style={{ ['--n' as string]: tabs.length, ['--i' as string]: Math.max(0, tabs.indexOf(view)) }}>
          <span className="trial-tabs-mark" aria-hidden="true" />
          {tabs.map((v) => (
            <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setView(v)}>{TAB_LABEL[v]}</button>
          ))}
        </div>
        {/* the content fades out, swaps, then fades in (the key restarts the fade) */}
        <div className={`trial-swapwrap ${out ? 'is-out' : ''}`} {...inertWhen(out)}>
          {shown.view === 'summary' && <div key="summary" className="trial-view"><Summary m={m} onPlayer={open} /></div>}
          {shown.view === 'players' && (
            <div key="players" className="trial-view sat-stack" style={gap(4)}>
              <PlayerChips m={m} p={pid === JOINT && jointOn ? null : sel} setPid={setPid} joint={jointOn} />
              <div key={isJoint ? JOINT : `${selShown.id}${selShown.locked ? 'L' : ''}`} className="trial-fade sat-stack" style={gap(4)}>
                {isJoint ? <JointView m={m} /> : selShown.locked && locks?.[selShown.id] ? <PlayerLock p={selShown} box={locks[selShown.id]} onOpen={unlocked} /> : <PlayerView m={m} p={selShown} />}
              </div>
            </div>
          )}
          {shown.view === 'compare' && <div key="compare" className="trial-view"><Compare m={m} onPlayer={open} /></div>}
          {shown.view === 'settings' && <div key="settings" className="trial-view"><Settings m={m} /></div>}
          {shown.view === 'log' && m.log && <div key="log" className="trial-view"><GameLog m={m} /></div>}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- shared parts ------------------------------- */

/** Fixed player colour by seat order (categorical slots 1 to 8): one colour per player on every chart. */
const colorOf = (m: TrialModel, id: string) => `var(--trial-s${(m.players.findIndex((p) => p.id === id || p.name === id) % 8) + 1})`;
const Dot = ({ m, id }: { m: TrialModel; id: string }) => <i className="trial-dot" style={{ background: colorOf(m, id) }} />;

/** The mark of one award (see src/report/awardIcons.ts): strokes in the colour of the text around it. */
export function AwardIcon({ title, size = 20 }: { title: string; size?: number }) {
  const mark = awardPaths(title);
  if (!mark.main.length) return <Icon name="trophy" size={size} />;
  return (
    <svg viewBox={`0 0 ${ICON_GRID} ${ICON_GRID}`} width={size} height={size} fill="none" stroke="currentColor" strokeWidth={ICON_STROKE}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {mark.main.map((d, i) => <path key={`m${i}`} d={d} />)}
      {mark.detail.map((d, i) => <path key={`d${i}`} d={d} strokeWidth={ICON_DETAIL} />)}
    </svg>
  );
}

function Section({ title, tip, children }: { title: ReactNode; tip?: string[]; children: ReactNode }) {
  return (
    <section className="sat-glass sat-card sat-stack" style={gap(3)}>
      <div className="sat-split"><h2 className="sat-h3">{title}</h2>{tip && <Tip title={String(title)} lines={tip} />}</div>
      {children}
    </section>
  );
}

function Legend({ m }: { m: TrialModel }) {
  return <div className="trial-legend">{m.players.map((p) => <span key={p.id}><Dot m={m} id={p.id} />{p.name}</span>)}</div>;
}

/** A table award: trophy, title and winner. Expanding it shows one sentence with the figures behind it. */
function AwardCard({ m, a, showWho = true }: { m: TrialModel; a: Award; showWho?: boolean }) {
  const [open, setOpen] = useState(false);
  const who = a.to.map((id) => m.players.find((p) => p.id === id)?.name).join(' and ');
  return (
    <div className={`trial-award ${open ? 'is-open' : ''}`}>
      <button type="button" className="trial-award-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="trial-award-icon"><AwardIcon title={a.title} size={20} /></span>
        <span className="trial-award-title"><b>{a.title}</b>{showWho && <span className="sat-muted">{who}</span>}</span>
        <span className="trial-chev" aria-hidden="true"><Icon name="chevron" size={16} /></span>
      </button>
      <div className="trial-grow"><div><p className="trial-award-body" {...inertWhen(!open)}>{a.detail}</p></div></div>
    </div>
  );
}

/** The virtual felt: a pill-shaped table with a cushioned rail, a soft drop shadow and textured cloth.
    Seats sit around it, the first at 12 o'clock and the rest clockwise. A seat shows its name, an optional
    small line under it, and its +/- result at the top right. */
function FeltTable({ m, seats, center }: { m: TrialModel; seats: { id: string; label: string; value: number; sub?: string; onClick?: () => void }[]; center?: ReactNode }) {
  const n = seats.length;
  return (
    <div className="trial-felt-wrap" role="list">
      <div className="trial-felt"><div className="trial-felt-cloth">{center}</div></div>
      {seats.map((s, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const color = m.players.some((p) => p.id === s.id) ? colorOf(m, s.id) : undefined;
        return (
          <button type="button" key={s.id} role="listitem" className="trial-seat" onClick={s.onClick} disabled={!s.onClick}
            style={{ left: `${50 + Math.cos(a) * 44}%`, top: `${50 + Math.sin(a) * 40}%`, ...(color ? { ['--seat' as string]: color } : {}) }}>
            <span className="trial-seat-name">{s.label}</span>
            {s.sub && <small className="trial-seat-sub">{s.sub}</small>}
            <sup className={`trial-seat-val ${tone(s.value)}`}>{signed(s.value)}</sup>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------- game summary ------------------------------- */

function Summary({ m, onPlayer }: { m: TrialModel; onPlayer: (id: string) => void }) {
  const top = [...m.players].sort((a, b) => b.net - a.net)[0];
  const big = m.biggest[0];
  return (
    <div className="sat-stack" style={gap(4)}>
      <section className="sat-glass sat-card sat-stack" style={gap(3)}>
        <p className="trial-lead">Winner: <b>{top.name}</b> <b className="felt-up">({signed(top.net)})</b></p>
        <FeltTable m={m} center={<span className="trial-felt-mark">Hands ({m.hands})</span>}
          seats={[...m.players].sort((a, b) => a.seat - b.seat).map((p) => ({ id: p.id, label: p.name, value: p.net, onClick: () => onPlayer(p.id) }))} />
      </section>

      <Section title="Awards" tip={['The best player in each category wins, once past the minimum. A tie shares it. Tap an award for the figures.', ...AWARD_LIST.map((a) => `${a.title}: ${a.best}. Minimum: ${a.min}.`)]}>
        <div className="trial-awards">{m.awards.map((a) => <AwardCard key={a.title} m={m} a={a} />)}</div>
      </Section>

      <Section title="Stack Size" tip={['Result against par after each hand.', 'Par (0) = the chips a player bought so far.', 'Circle on a line = a rebuy by that player. The number is the size of that rebuy in buy-ins (2 = a 400 rebuy in a 200 game).', 'Par rises with a rebuy, so the line stays level.', 'The last point uses the final count.']}>
        <StackChart m={m} />
      </Section>

      <Section title="Swings" tip={['Every player starts at 0 (par).', 'Thin line = lowest to highest point of the game.', 'Thick bar = the final result.']}>
        <Swings m={m} />
      </Section>

      <Section title="Style Map" tip={['Across = VPIP: share of hands played.', 'Up = aggression: bets and raises against calls after the flop.', 'Dashed lines = table averages.', `Grey dot = target for ${m.players4} players. A guide, not an exact answer.`]}>
        <StyleMap m={m} />
      </Section>

      <Section title="Hand Progression" tip={['Hands that reached each stage.', 'Each stage includes the stages after it: a hand that saw the river also saw the turn.']}>
        <Funnel m={m} />
      </Section>

      <Section title="Pots by Hand" tip={['Sizes of each pot won throughout the session', 'Taller bars = bigger pots', 'Colour = player (grey = split pot)']}>
        <p className="sat-small"><b>Biggest: {big.pot}</b> (hand #{big.n}, {big.winners.join(' and ')}). Median: {median(m.pots.map((p) => p.pot))}.</p>
        <PotBars m={m} />
        <Legend m={m} />
      </Section>

      <Section title="Biggest Pots">
        <div className="sat-stack" style={gap(3)}>
          {m.biggest.map((h) => (
            <div key={h.n} className="trial-hand">
              <div className="sat-split"><span><b>#{h.n}</b> <span className="sat-muted">{h.winners.join(' and ')}</span></span><b className="sat-num">{h.pot}</b></div>
              <Cards cards={h.board} size="sm" board />
              {h.shown.map((s) => (
                <div key={s.p} className={`trial-shown ${h.winners.includes(s.p) ? 'is-won' : ''}`}>
                  <span><Dot m={m} id={s.p} />{s.p}</span><Cards cards={s.cards} size="sm" /><span className="sat-small sat-muted">{s.rank}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Side Action" tip={['Chips that moved outside the pots.', '7-2 = 7-2 bounty.', 'Move = chip move (side bet, tip).']}>
        <div className="sat-glass-2 felt-list">
          {m.bounties.map((b) => <div key={`b${b.n}`} className="felt-row"><span className="trial-tag">7-2</span><span className="felt-row-main">{b.to}, hand #{b.n}</span><b className="felt-up">+{b.total}</b></div>)}
          {m.moves.map((x, i) => <div key={`m${i}`} className="felt-row"><span className="trial-tag">Move</span><span className="felt-row-main">{x.from} to {x.to}, after hand #{x.afterN}{x.note ? <span className="felt-row-sub">{x.note}</span> : null}</span><b>{x.amount}</b></div>)}
        </div>
      </Section>
      {(m.ledger ?? []).length > 0 && (
        <Section title="Event Ledger" tip={['Every event off the felt, in time order: buy-ins, rebuys, cash-outs, counts, chip moves and 7-2 bounties.', 'Each event has a reference (E1, E2 ...). The same reference is in the Event ledger CSV and in the Game Log.', 'After hand = the last hand finished before the event.']}>
          <div className="sat-glass-2 felt-list trial-ledger">
            {m.ledger.map((r) => <LedgerLine key={r.ref} r={r} />)}
          </div>
        </Section>
      )}
      <Section title="Settle Up" tip={['Smallest set of payments that closes every account.', 'Chips, before any money rate.', 'Copy puts the list on your clipboard.']}>
        <div className="sat-glass-2 felt-list">
          {m.settle.length === 0 && <div className="felt-row"><span className="felt-row-main">All square.</span></div>}
          {m.settle.map((t, i) => <div key={i} className="felt-row"><span className="felt-row-main">{t.from} pays {t.to}</span><b className="sat-num">{t.amount}</b></div>)}
        </div>
        {m.settle.length > 0 && <CopyButton text={[`${m.game}, ${m.date}`, ...m.settle.map((t) => `${t.from} pays ${t.to} ${t.amount} chips`)].join(String.fromCharCode(10))} />}
      </Section>
    </div>
  );
}

/** The settings page: the rules this game used. */
/** The help tip of each house rule, by its label. */
const TIP_OF: Record<string, HelpKey> = { 'Minimum raise': 'minRaise', '7-2 win': 'bountyWin', '7-2 hand': 'bountyHand', '7-2 amount': 'bountyAmount' };
/** The house rules in three sections: the game itself, the minimum raise, and the 7-2 bounty. Each rule with a
    definition carries its tip beside its name. */
function Settings({ m }: { m: TrialModel }) {
  type Rule = TrialModel['rules'][number];
  const raise = m.rules.filter((r) => r.label === 'Minimum raise');
  const bounty = m.rules.filter((r) => r.label.startsWith('7-2 '));
  const game = m.rules.filter((r) => !raise.includes(r) && !bounty.includes(r));
  // inside a titled section the section name is not repeated in each row ("7-2 win" reads "Win")
  const short: Record<string, string> = { 'Minimum raise': 'Rule', '7-2 bounty': 'Bounty', '7-2 win': 'Win', '7-2 hand': 'Hand', '7-2 amount': 'Amount' };
  const row = (r: Rule) => {
    const k = TIP_OF[r.label], h = k ? HELP[k] : undefined;
    const lines = h ? ([] as readonly unknown[]).concat(h.text).filter((l): l is string => typeof l === 'string') : [];
    return (
      <div key={r.label} className="felt-row trial-rule">
        <span className="trial-rule-name">{short[r.label] ?? r.label}{h && <Tip title={h.title} lines={lines} />}</span>
        <span className="trial-rule-value">{r.value}</span>
      </div>
    );
  };
  const part = (title: string, rules: Rule[]) => rules.length > 0 && (
    <Section title={title}><div className="sat-glass-2 felt-list">{rules.map(row)}</div></Section>
  );
  return (
    <div className="sat-stack" style={gap(4)}>
      {part('Game', game)}
      {part('Minimum Raise', raise)}
      {part('7-2 Bounty', bounty)}
    </div>
  );
}

/** Gameplay critique of the open player page: on = comments show under the log lines and the card rows. */
const CritCtx = createContext<{ on: boolean; adv: boolean; jargon: boolean; crit: PlayerCrit | null }>({ on: false, adv: false, jargon: true, crit: null });
/** The critique text as written (Use jargon ticked), or in plain words for a new player. */
const useSay = () => { const { jargon } = useContext(CritCtx); return (t: string) => (jargon ? t : plainWords(t)); };

/** Comments that open and close with the critique switch, on the same grow as the log itself. */
function CritNotes({ notes, on }: { notes: CritNote[] | undefined; on: boolean }) {
  const say = useSay();
  if (!notes?.length) return null;
  return (
    <div className={`trial-grow trial-crit ${on ? 'is-on' : ''}`} {...inertWhen(!on)}><div><div className="trial-crit-body">
      {notes.map((x, i) => (x.a ? <QuizNote key={i} q={say(x.text)} a={say(x.a)} /> : <span key={i} className={`trial-crit-note is-${x.g ?? x.tone}`}>{say(x.text)}</span>))}
    </div></div></div>
  );
}

/** The closing comment on one of the player's own actions: the grade (green good, blue think again, red do not do this)
    and the takeaway. It shows in both the short and the advanced critique. */
function CloseNote({ c, on }: { c: CritClose | undefined; on: boolean }) {
  const say = useSay();
  if (!c) return null;
  return (
    <div className={`trial-grow trial-crit ${on ? 'is-on' : ''}`} {...inertWhen(!on)}><div><div className="trial-crit-body">
      <span className={`trial-crit-note trial-close is-${c.g ?? 'none'}`}>{c.v && <b>{say(c.v)}. </b>}{say(c.text)}</span>
    </div></div></div>
  );
}

/** A question to think about first. The answer (the recommended action and its reason) grows open on a tap. */
function QuizNote({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className={`trial-crit-note is-ask trial-quiz ${open ? 'is-open' : ''}`}>
      <span>{q}</span>
      <button type="button" className="trial-quiz-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide answer' : 'Show answer'}<span className="trial-chev" aria-hidden="true"><Icon name="chevron" size={14} /></span>
      </button>
      <span className="trial-grow trial-quiz-grow" {...inertWhen(!open)}><span><span className="trial-quiz-a">{a}</span></span></span>
    </span>
  );
}

/** The grade of one hand: a coloured tag left of the cards. Hover (mouse) or a tap shows why. It grows in and out with
    the critique switch. */
function CritTag({ hc, on }: { hc: HandCrit | undefined; on: boolean }) {
  const say = useSay();
  const vd = hc?.verdict;
  if (!vd) return null;
  const tone = vd.g ?? vd.tone;
  return (
    <span className={`trial-tagwrap ${on ? 'is-on' : ''}`} {...inertWhen(!on)}><span>
      <Info title={vd.label} label={`${say(vd.label)}. Show why`} className={`trial-grade is-${tone}`} trigger={<span className="trial-grade-pill">{say(vd.label)}</span>}>
        <span className="felt-tip-line"><b>{say(vd.label)}</b></span>
        {vd.why && <span className="felt-tip-line">{say(vd.why)}</span>}
      </Info>
    </span></span>
  );
}

/** The blinds of the game, from the image subtitle "(1/2 * S$0.10 Cash)". */
const blindsOf = (m: TrialModel) => { const b = /\((\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)/.exec(m.sub ?? ''); return { sb: b ? +b[1] : 1, bb: b ? +b[2] : 2 }; };

/** One hand in a hand list: a card whose whole row opens the action (every street open). The row content is `row`;
    the tag sits above the hit area so it can open its own tip. `epoch` changes with Expand all and Collapse all. */
function HandCard({ v, me, open, onToggle, epoch, blinds, row, say }: {
  v: HandView; me?: string; open: boolean; onToggle: () => void; epoch: number; blinds: { sb: number; bb: number }; row: ReactNode; say: string;
}) {
  return (
    <div className={`sat-glass-2 trial-hcard ${open ? 'is-open' : ''}`}>
      <div className="trial-hrow">
        <button type="button" className="trial-hrow-hit" aria-expanded={open} aria-label={`Hand ${v.n}, ${say}. ${open ? 'Close' : 'Open'} the action`} onClick={onToggle} />
        {row}
      </div>
      <div className="trial-grow trial-hcard-grow" {...inertWhen(!open)}><div>
        <HandBody v={v} me={me} open={open} epoch={epoch} blinds={blinds} />
      </div></div>
    </div>
  );
}

/** One hand's action, street by street. Each street head (name, cards, closing pot) opens or closes that street; a
    closed street keeps only its head. A hand that opens shows every street.
    `me` (a player page): only that player's name and position keep their colour; every other player reads as plain text. */
function HandBody({ v, me, open, epoch, blinds }: { v: HandView; me?: string; open: boolean; epoch: number; blinds: { sb: number; bb: number } }) {
  const { on, adv, crit } = useContext(CritCtx);
  const hc = crit?.hands.find((x) => x.n === v.n);
  const pots = useMemo(() => streetPots(v, blinds), [v, blinds.sb, blinds.bb]);
  // closed streets; every street opens again when the hand opens or Expand all runs
  const [shut, setShut] = useState<Set<number>>(() => new Set());
  useEffect(() => { if (open) setShut(new Set()); }, [open, epoch]);
  const flip = (i: number) => setShut((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  // the player's colour index in this hand: the segment that names them ("BTN (Mike)", or the name alone)
  const myC = me === undefined ? undefined : v.streets.flatMap((st) => st.segs.flat()).find((sg) => sg.c !== undefined && (sg.t === me || sg.t.endsWith(` (${me})`)))?.c;
  const lit = (c: number | undefined) => c !== undefined && (me === undefined || c === myC);
  return (
    <div className="trial-hbody">
      {hc?.status === 'invalid' && <CritNotes on={on} notes={[{ tone: 'info', text: 'Invalid hand: your entry clashes with the board or a card shown at the table. The critique skips it.' }]} />}
      {hc?.status === 'nocards' && <CritNotes on={on && adv} notes={[{ tone: 'info', text: 'No cards entered for this hand. The insights read the action only, with no grades.' }]} />}
      {v.streets.map((st, si) => {
        const stOpen = !shut.has(si);
        return (
          <div key={st.street} className={`trial-st ${stOpen ? 'is-open' : ''}`}>
            <button type="button" className="trial-st-head" aria-expanded={stOpen} onClick={() => flip(si)}>
              <b>{st.street}</b>
              {st.cards.length > 0 && <Cards cards={st.cards} size="sm" board />}
              {pots[si] !== undefined && <span className="trial-st-pot">Pot {pots[si]}</span>}
              <span className="trial-chev" aria-hidden="true"><Icon name="chevron" size={14} /></span>
            </button>
            <div className="trial-grow" {...inertWhen(!stOpen)}><div><div className="trial-st-body">
              {/* basic analysis (a commentator, no cards) or advanced insights (first person, your cards): the street's cards first, then each line */}
              <CritNotes on={on && !adv} notes={hc?.lines[si]?.[-1]} />
              <CritNotes on={on && adv} notes={hc?.deep?.[si]?.[-1]} />
              {st.lines.length === 0 ? <span className="sat-small sat-muted">No action recorded.</span> : st.segs.map((l, i) => (
                <Fragment key={i}>
                  <span className="trial-log-line">{l.map((sg, k) => (!lit(sg.c) ? sg.t : <span key={k} className="trial-pc" style={{ color: `var(--trial-t${(sg.c! % 8) + 1})` }}>{sg.t}</span>))}</span>
                  <CritNotes on={on && !adv} notes={hc?.lines[si]?.[i]} />
                  <CritNotes on={on && adv} notes={hc?.deep?.[si]?.[i]} />
                  <CloseNote on={on && adv} c={hc?.close?.[si]?.[i]} />
                </Fragment>
              ))}
            </div></div></div>
          </div>
        );
      })}
      {v.shown.map((x) => (
        <div key={x.p} className="trial-shown"><span>{x.p}</span><Cards cards={x.cards} size="sm" /><span className="sat-small sat-muted">{x.rank}</span></div>
      ))}
      <span className="sat-small"><b>{v.result}</b></span>
      {v.note && <span className="sat-small sat-muted">{v.note}</span>}
    </div>
  );
}

/** Which hands of a list are open, with Expand all and Collapse all. */
function useHandList(ns: number[]) {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const show = (n: number) => setOpen((s) => new Set(s).add(n));
  const [epoch, setEpoch] = useState(0);
  const all = ns.length > 0 && ns.every((n) => open.has(n));
  const toggle = (n: number) => setOpen((s) => { const x = new Set(s); if (x.has(n)) x.delete(n); else x.add(n); return x; });
  const bar = (
    <div className="trial-hands-bar">
      <button type="button" className="trial-link-btn" aria-pressed={all} onClick={() => { setOpen(all ? new Set() : new Set(ns)); setEpoch((e) => e + 1); }}>
        <span key={String(all)} className="trial-swap">{all ? 'Collapse all' : 'Expand all'}</span>
      </button>
    </div>
  );
  return { isOpen: (n: number) => open.has(n), toggle, show, epoch, bar };
}

type HandSortKey = 'n' | 'result';
/** Sorts a hand list by hand number (default, oldest first) or by result (biggest win first). A tap on a column head
    sorts by it; a second tap turns the order over. The order is for this view only, never saved. The cards glide to
    their new place (FLIP): each `[data-flip]` card's top before the change, then a slide from there. */
function useHandSort<T>(items: T[], num: (x: T) => number, val: (x: T) => number, label: string) {
  const [sort, setSort] = useState<{ key: HandSortKey; dir: 1 | -1 }>({ key: 'n', dir: 1 });
  const ref = useRef<HTMLDivElement>(null);
  const tops = useRef<Record<string, number>>({});
  const sorted = useMemo(() => [...items].sort((a, b) => (sort.key === 'n' ? num(a) - num(b) : val(b) - val(a) || num(a) - num(b)) * sort.dir),
    [items, sort]); // eslint-disable-line react-hooks/exhaustive-deps
  const by = (key: HandSortKey) => {
    const out: Record<string, number> = {};
    ref.current?.querySelectorAll<HTMLElement>(':scope > [data-flip]').forEach((el) => { out[el.dataset.flip!] = el.getBoundingClientRect().top; });
    tops.current = out;
    haptic();
    setSort((s) => (s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: 1 }));
  };
  useLayoutEffect(() => {
    const was = tops.current;
    tops.current = {};
    if (REDUCED() || !ref.current) return;
    ref.current.querySelectorAll<HTMLElement>(':scope > [data-flip]').forEach((el) => {
      const before = was[el.dataset.flip!];
      const dy = before === undefined ? 0 : before - el.getBoundingClientRect().top;
      if (Math.abs(dy) >= 1) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(0.2, 0, 0, 1)' });
    });
  }, [sort]);
  const col = (key: HandSortKey, text: string) => {
    const on = sort.key === key;
    return (
      <button type="button" className={`trial-sort ${on ? 'is-on' : ''} ${on && sort.dir === -1 ? 'is-rev' : ''}`} onClick={() => by(key)}
        aria-label={`Sort by ${text}`} aria-pressed={on}>
        {text}<span className="trial-sort-mark" aria-hidden="true"><Icon name="chevron" size={12} /></span>
      </button>
    );
  };
  const head = <div className="trial-hands-head" role="group" aria-label="Sort hands">{col('n', 'Hand')}{col('result', label)}</div>;
  return { sorted, ref, head };
}

/** One event of the ledger. Its id (ledger-E3) lets a link point to it. */
function LedgerLine({ r }: { r: TrialModel['ledger'][number] }) {
  return (
    <div id={`ledger-${r.ref}`} className="felt-row trial-ledger-row">
      <span className="trial-tag">{r.ref}</span>
      <span className="felt-row-main">{r.label}{r.who ? `, ${r.who}` : ''}{r.to ? ` to ${r.to}` : ''}
        <span className="felt-row-sub">{r.afterN ? `After hand #${r.afterN}` : 'Before the first hand'}{r.detail ? `, ${r.detail}` : ''}</span></span>
      <b className="sat-num">{r.chips ?? r.money ?? ''}</b>
    </div>
  );
}

function GameLog({ m }: { m: TrialModel }) {
  // events off the felt sit between the hands, as dashed rows with their ledger reference
  const events = (n: number) => (m.ledger ?? []).filter((r) => r.afterN === n);
  const log = m.log ?? [];
  const list = useHandList(log.map((v) => v.n));
  const blinds = useMemo(() => blindsOf(m), [m]);
  const order = useHandSort(log, (v) => v.n, (v) => v.pot, 'Pot');
  return (
    <Section title="Game Log" tip={['Every recorded hand in order.', 'Tap Hand or Pot above the list to sort by it. Tap again to turn the order over. Events off the felt stay under their hand.', 'Tap a hand to open its actions, the cards shown and the result.', 'Tap a street to close or open it. A street shows its cards and the pot at its close.', 'Amounts are chips.']}>
      {list.bar}
      {order.head}
      <div className="trial-hands" ref={order.ref}>
        {events(0).map((r) => <div key={r.ref} className="trial-log-event"><LedgerLine r={r} /></div>)}
        {order.sorted.map((v) => (
          <div key={v.n} data-flip={v.n} className="trial-hgroup">
            <HandCard v={v} open={list.isOpen(v.n)} onToggle={() => list.toggle(v.n)} epoch={list.epoch} blinds={blinds} say={v.result} row={<>
              <span className="trial-hrow-n">#{v.n}</span>
              <span className="trial-hrow-main"><span className="trial-hrow-title">{v.result}</span>{v.button && <span className="trial-hrow-sub">Button: {v.button}</span>}</span>
              <span className="trial-hrow-end"><b className="sat-num">{v.pot}</b></span>
            </>} />
            {events(v.n).map((r) => <div key={r.ref} className="trial-log-event"><LedgerLine r={r} /></div>)}
          </div>
        ))}
      </div>
    </Section>
  );
}

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    setDone(true); setTimeout(() => setDone(false), 1800);
  };
  return <button type="button" className="sat-btn" onClick={copy}><Icon name="file" /> <span key={String(done)} className="trial-swap" aria-live="polite">{done ? 'Copied' : 'Copy payments'}</span></button>;
}

const median = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)] ?? 0; };

/* ------------------------------- players ------------------------------- */

function PlayerChips({ m, p, setPid, joint }: { m: TrialModel; p: TrialPlayer | null; setPid: (id: string) => void; joint?: boolean }) {
  return (
    <div className="trial-chips" role="radiogroup" aria-label="Player">
      {m.players.map((x) => (
        <button key={x.id} type="button" className="sat-chip" role="radio" aria-checked={x.id === p?.id} aria-pressed={x.id === p?.id} onClick={() => setPid(x.id)}>
          <Dot m={m} id={x.id} />{x.name}{x.locked && <LockMark />}
        </button>
      ))}
      {joint && (
        <button type="button" className="sat-chip trial-chip-joint" role="radio" aria-checked={!p} aria-pressed={!p} onClick={() => setPid(JOINT)}>
          <JointGlyph />Joint
        </button>
      )}
    </div>
  );
}

/** Small padlock beside a locked player's name. */
const LockMark = () => (
  <svg className="trial-lock-mark" viewBox="0 0 16 16" width="12" height="12" aria-label="Locked" role="img">
    <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" /><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

/** The joint report mark under the title: an open lock and the words. Every player typed their code to agree. */
const JointMark = () => (
  <span className="trial-joint">
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" /><path d="M5 7V5a3 3 0 0 1 5.6-1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
    Joint report
    <Tip title="Joint report" lines={['Every player entered their code on the host phone to agree.', 'No player page is locked. Player pages show the hidden cards that each player entered.']} />
  </span>
);

/** A locked player page: the player types the code the host sent them. A wrong code opens nothing. */
function PlayerLock({ p, box, onOpen }: { p: TrialPlayer; box: LockBox; onOpen: (p: TrialPlayer) => void }) {
  const [leaving, setLeaving] = useState(false);
  const go = async (code: string) => {
    try {
      const data = await unlock<TrialPlayer>(box, code);
      // the lock fades out, then the page fades in (the new page mounts with the view fade)
      setLeaving(true);
      window.setTimeout(() => onOpen(data), REDUCED() ? 150 : 200);
      return true;
    } catch { return false; }
  };
  return (
    <section className={`sat-glass sat-card sat-stack trial-lock ${leaving ? 'is-leaving' : ''}`} style={gap(3)}>
      <h2 className="sat-h2">{p.name}</h2>
      <p className="sat-small sat-muted">Enter player code to access player stats.</p>
      <div className="sat-field">
        <label>Player code <Tip title="Player code" lines={['Each player has a 6-character code, in their player settings in Nightcap.', 'Only that code opens the page.', 'Lost code: ask the host for a new one.']} /></label>
        <CodeBoxes onSubmit={go} autoFocus={false} />
      </div>
    </section>
  );
}

function PlayerView({ m, p }: { m: TrialModel; p: TrialPlayer }) {
  const s = p.s, st = s.style;
  const mine = m.awards.filter((a) => a.to.includes(p.id));
  // Gameplay critique: the basic analysis reads the public log only; the advanced insights add the player's own entries.
  const [critOn, setCritOn] = useState(false);
  const [advOn, setAdvOn] = useState(false);
  // Use jargon (owner, 16 Nov 2026): ticked by default, so the critique reads as written; unticked swaps terms for plain words
  const [jargonOn, setJargonOn] = useState(true);
  const crit = useMemo(() => {
    if (!p.logs?.length) return null;
    const cards = Object.fromEntries((p.mine ?? []).map((h) => [h.n, { cards: h.cards, lvl: h.lvl }]));
    return critiqueFor(p.logs, p.name, cards, blindsOf(m), { bounty: bountyFromRules(m.rules) });
  }, [m.sub, m.rules, p]);
  const blinds = useMemo(() => blindsOf(m), [m]);
  const list = useHandList((p.logs ?? []).map((v) => v.n));
  // the player's result in a hand: chips won or lost (reports before 1.15 carry it only for entries and shown cards)
  const netOf = (v: HandView) => {
    const h = p.mine.find((x) => x.n === v.n), sh = p.shown.find((x) => x.n === v.n);
    return v.nets?.[p.name] ?? h?.net ?? (sh ? (sh.won ? sh.got : -sh.pot) : 0);
  };
  const order = useHandSort(p.logs ?? [], (v) => v.n, netOf, 'Result');
  // the reads: what the hands say about how this player plays (src/report/reads.ts), worked out here so they never sit in the open part
  const reads = useMemo(() => topReads({ s, vpipTarget: m.target.vpip, decisions: decisionsOf(crit) }), [s, m.target.vpip, crit]);
  const again = useMemo(() => {
    const cut = replays(crit), graded = new Set((crit?.hands ?? []).filter((x) => x.status !== 'nocards').map((x) => x.n));
    // hands without cards keep the plays that the action alone can judge
    return { graded: cut, plain: (p.advice ?? []).filter((a) => !graded.has(a.n)).slice(0, Math.max(0, 5 - cut.length)) };
  }, [crit, p.advice]);
  const plans = useMemo(() => m.players.filter((x) => x.id !== p.id).flatMap((x) => { const a = against({ s: x.s, vpipTarget: m.target.vpip }); return a ? [{ id: x.id, name: x.name, ...a }] : []; }), [m, p.id]);
  /** Opens one hand of the action log with its grades and brings it into view. */
  const openHand = (n: number) => {
    setCritOn(true); setAdvOn(true); list.show(n);
    // the grade tags and the critique options grow in above the hand: scroll once they have their size
    setTimeout(() => order.ref.current?.querySelector(`[data-flip="${n}"]`)?.scrollIntoView({ block: 'start', behavior: REDUCED() ? 'auto' : 'smooth' }), REDUCED() ? 50 : 380);
  };
  const critBy = (n: number) => crit?.hands.find((x) => x.n === n);
  const rate = (a: number, b: number) => (b < 5 ? 'NA' : `${Math.round((a / b) * 100)}%`);
  const lines: [string, string, string, string[]][] = [
    ['VPIP', rate(s.vpip, s.logged), `${s.vpip}/${s.logged}`, ['Voluntary Put-in-Pot', 'Frequency of pre-flop call/raise (not including blinds)']],
    ['PFR', rate(s.pfr, s.logged), `${s.pfr}/${s.logged}`, ['Pre-Flop-Raise', 'Frequency of raising pre-flop']],
    ['3-Bet', rate(st.threeBet, st.threeBetOpp), `${st.threeBet}/${st.threeBetOpp}`, ['Frequency of pre-flop re-raising']],
    ['BB Defense', rate(st.bbDefend, st.bbDefendOpp), `${st.bbDefend}/${st.bbDefendOpp}`, ['Big Blind Defense', 'Frequency of raising or calling from the Big Blind position']],
    ['Aggression', p.af.toFixed(1), `${st.betsRaises} bet/raise, ${st.calls} calls`, ['Post-flop (Bets + Raises) / Calls', '>1 = Bets > Calls']],
  ];
  return (
    <CritCtx.Provider value={{ on: critOn, adv: advOn, jargon: jargonOn, crit }}>
    <div className="sat-stack" style={gap(4)}>
      <section className="sat-glass sat-card sat-stack" style={gap(4)}>
        <div className="trial-who">
          <h2 className="sat-h2">{p.name}</h2>
          <b className={`trial-net ${tone(p.net)}`}>{signed(p.net)}</b>
        </div>
        <Scale m={m} p={p} label="Range" lo="Tight" hi="Loose" min={0} max={100} unit="%" you={p.vpip} avg={m.avgVpip} target={m.target.vpip}
          tip={['How many hands you play (VPIP).', 'Left = tight: few hands. Right = loose: many hands.', 'Coloured dot = you.', 'Tick = table average.', `Grey dot = target for ${m.players4} players.`]} />
        <Scale m={m} p={p} label="Aggression" lo="Passive" hi="Aggressive" min={0} max={Math.max(3.5, ...m.players.map((x) => x.af)) * 1.05} you={p.af} avg={m.avgAf} target={m.target.af}
          tip={['How often you bet or raise after the flop instead of calling.', 'Left = passive: mostly calls. Right = aggressive: mostly bets and raises.', 'Coloured dot = you.', 'Tick = table average.', `Grey dot = target for ${m.players4} players.`]} />
        {mine.length > 0 && <div className="trial-awards">{mine.map((a) => <AwardCard key={a.title} m={m} a={a} showWho={false} />)}</div>}
      </section>

      <Section title="How to Improve" tip={HELP.reads.text as unknown as string[]}>
        <ReadList {...reads} onHand={(h) => openHand(h.n)} />
        {crit && crit.hands.length > 0 && !crit.hands.some((x) => x.status === 'cards') && <span className="sat-small sat-muted">No cards entered. With your cards, Nightcap also reads your calls, bets and bluffs.</span>}
      </Section>

      {plans.length > 0 && (
        <Section title="Against This Table" tip={HELP.readsAgainst.text as unknown as string[]}>
          <ul className="trial-notes">
            {plans.map((x) => (
              <li key={x.id}><Dot m={m} id={x.id} /><span><b>{x.name}: {x.title.charAt(0).toLowerCase() + x.title.slice(1)}</b> <span className="trial-advice">{SURE_WORD[x.sure]}. {x.stat}.</span><span>{x.plan}</span></span></li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Playing Style" tip={['NA: fewer than 5 chances.']}>
        <dl className="trial-lines">
          {lines.map(([k, v, n, tip]) => (
            <div key={k}><dt>{k} <Tip title={k} lines={tip} /></dt><dd><b className={v === 'NA' ? 'sat-muted' : ''}>{v}</b> <span className="sat-muted">({n})</span></dd></div>
          ))}
        </dl>
        <div className="trial-duel">
          <Pips label="C-bet" hint="Bets the flop after raising" hit={st.cbet} total={st.cbetOpp} />
          <Pips label="Fold to C-bet" hint="Folds to a flop bet" hit={st.foldCbet} total={st.foldCbetOpp} bad />
        </div>
      </Section>

      <Section title="Stack Size" tip={['Result against par after each hand.', 'Par (0) = the chips bought so far.', 'Circle on your line = your rebuy. The number is the size of that rebuy in buy-ins (2 = a 400 rebuy in a 200 game).', 'Other players in grey.']}>
        <StackChart m={m} focus={p} />
      </Section>

      <Section title="Where Hands Were Won" tip={['Pre-flop to River = all others folded on that street.', 'Showdown = 2 or more players at the end.']}>
        <CountBars unit="hands" rows={[
          { label: 'Pre-flop', value: s.wonAt.preflop }, { label: 'Flop', value: s.wonAt.flop }, { label: 'Turn', value: s.wonAt.turn },
          { label: 'River', value: s.wonAt.river }, { label: 'Showdown', value: s.wonAt.showdown },
        ]} />
      </Section>

      <Section title="Chips Won and Lost" tip={['Folds = won when all others folded, or lost before folding.', 'Showdown = hands that went to showdown.', 'Others = 7-2 bounties and chip moves.']}>
        <BackToBack format={(v) => units(v)} rows={[
          { label: 'Folds', win: s.flow.winFold, loss: s.flow.lossFold },
          { label: 'Showdown', win: s.flow.winShowdown, loss: s.flow.lossShowdown },
          { label: 'Others', win: s.flow.winOther, loss: s.flow.lossOther },
        ]} />
      </Section>

      {p.luck && <LuckBlock l={p.luck} />}

      <Section title="Result by Seat" tip={['Net result in each position.', 'Every seat of the table shows, not only those played.', 'Button at the top, then clockwise.', 'Small number = hands played in that seat.']}>
        <FeltTable m={m} seats={(m.positions ?? Object.keys(p.byPos)).map((k) => ({ id: k, label: k, value: p.byPos[k] ?? 0, sub: `${p.byPosN[k] ?? 0}` }))} />
      </Section>

      <HandRecord p={p} />

      <Section title="Alternate Plays" tip={HELP.readsAgain.text as unknown as string[]}>
        {again.graded.length + again.plain.length === 0
          ? <span className="sat-small sat-muted">Nothing stands out in the hands logged.</span>
          : <ul className="trial-notes trial-again">
            {again.graded.map((a) => <li key={a.n}><button type="button" className="felt-read-hand" onClick={() => openHand(a.n)} aria-label={`Open hand ${a.n}`}>#{a.n}</button><span><b>{a.label}</b><span className="trial-advice">{jargonOn ? a.text : plainWords(a.text)}</span></span></li>)}
            {again.plain.map((a, i) => <li key={`p${i}`}><button type="button" className="felt-read-hand" onClick={() => openHand(a.n)} aria-label={`Open hand ${a.n}`}>#{a.n}</button><span className="trial-advice">{a.text}</span></li>)}
          </ul>}
      </Section>

      {p.logs.length > 0 && (
        <Section title={`Action Log (${p.logs.length})`} tip={['Every hand you were dealt, in order. Tap a hand to open its actions, the cards shown and the result.', 'Tap a street to close or open it. A street shows its cards and the pot at its close.', 'Tap Hand or Result above the list to sort by it. Result = chips won or lost in the hand. Tap again to turn the order over.', 'With the critique on, a coloured tag grades the hand: green = good or reasonable, blue = give it more thought, red = do not do this. Tap or point at a tag for the reason.', 'Your cards: your own entry, else the cards you showed at the table. Only you see your entries, with your player code.', 'Shown = also shown at the table.', 'Red ! = a card is on the board or in a card shown at the table. The hand stays out of the hand record and the critique.', "Blue ! = a card is also in another player's entry."]}>
          {crit && (
            <div className="trial-crit-head">
              <span className="trial-crit-switch">
                <b>Gameplay critique</b>
                <Tip title="Gameplay critique" lines={[
                  'Basic analysis: a commentator reads every action at the table and says what it can mean. It uses no cards.',
                  'Advanced insights: your own cards, the action you faced and your options at each decision, with a grade on each of your actions.',
                  'Grades: green = good or reasonable, blue = give it more thought, red = do not do this.',
                  "A player's habits count only from the hands before.",
                  'It is a set of rules, not a solver. Use it to review the night.',
                ]} />
              </span>
              <Toggle on={critOn} onChange={setCritOn} label="Gameplay critique" />
            </div>
          )}
          {crit && (
            <div className={`trial-grow trial-crit ${critOn ? 'is-on' : ''}`} {...inertWhen(!critOn)}><div className="sat-stack" style={gap(2)}>
              {/* add-ons to the critique: checkboxes under the switch, so they read as extras, not as equal options */}
              <div className="trial-addons" role="group" aria-label="Critique add-ons">
                <span className="trial-addon">
                  <label><input type="checkbox" checked={advOn} onChange={(e) => setAdvOn(e.target.checked)} /><span>Advanced insights</span></label>
                  <Tip title="Advanced insights" lines={[
                    'Your own view of each hand: your cards, the action you faced and the options open to you.',
                    'Each of your actions gets a grade and a note on what it shows the table.',
                    'It replaces the basic analysis in the action log. Hands with no cards entered get no grades.',
                  ]} />
                </span>
                <span className="trial-addon">
                  <label><input type="checkbox" checked={jargonOn} onChange={(e) => setJargonOn(e.target.checked)} /><span>Use jargon</span></label>
                  <Tip title="Use jargon" lines={[
                    'Ticked: the comments use poker terms, such as draw, outs and range.',
                    'Not ticked: plain words replace the terms. For example, a draw is a hand that needs one more card.',
                  ]} />
                </span>
              </div>
              {p.mine.length > 0 && (
                <p className="sat-small trial-crit-sum">
                  {jargonOn
                    ? <>{crit.valueBets} value {crit.valueBets === 1 ? 'bet' : 'bets'}, {crit.semis} {crit.semis === 1 ? 'semi-bluff' : 'semi-bluffs'}, {crit.bluffs} {crit.bluffs === 1 ? 'bluff' : 'bluffs'}</>
                    : <>{crit.valueBets} {crit.valueBets === 1 ? 'bet' : 'bets'} that worse hands call, {crit.semis} {crit.semis === 1 ? 'bet' : 'bets'} with a hand that can still improve, {crit.bluffs} {crit.bluffs === 1 ? 'bluff' : 'bluffs'}</>}
                  {crit.bluffs > 0 ? ` (${crit.bluffsWon} won, average size ${Math.round(crit.bluffSize * 100)}% of the pot)` : ''}.
                  {' '}{crit.hands.filter((x) => x.verdict?.tone === 'warn').length} of {crit.hands.filter((x) => x.status === 'cards').length} hands with cards have a point to review.
                </p>
              )}
            </div></div>
          )}
          {list.bar}
          {order.head}
          <div className="trial-hands" ref={order.ref}>
            {order.sorted.map((v) => {
              const h = p.mine.find((x) => x.n === v.n), sh = p.shown.find((x) => x.n === v.n);
              const cards = h?.cards ?? sh?.cards;
              const won = h ? h.net > 0 : !!sh?.won;
              const rank = (h ? [h.rank, h.shownAtTable ? 'Shown' : ''] : sh ? [sh.rank, 'Shown'] : ['No cards']).filter(Boolean).join(', ') || '-';
              const net = netOf(v);
              return (
                <div key={v.n} data-flip={v.n} className="trial-hgroup">
                <HandCard v={v} me={p.name} open={list.isOpen(v.n)} onToggle={() => list.toggle(v.n)} epoch={list.epoch} blinds={blinds} say={rank} row={<>
                  <span className="trial-hrow-n">#{v.n}</span>
                  <CritTag hc={critBy(v.n)} on={critOn} />
                  <span className={`trial-hrow-main ${won ? 'is-won' : ''}`}>
                    {cards ? <Cards cards={cards} size="sm" /> : null}
                    <span className="trial-hrow-sub">{rank}</span>
                    {!h && !sh && <span className="trial-hrow-sub">{v.result}</span>}
                  </span>
                  {h?.lvl && <span className={`trial-bang is-${h.lvl}`} role="img" aria-label={h.lvl === 'red' ? 'A card is on the board or in a card shown at the table' : "A card is also in another player's entry"}>!</span>}
                  {h ? <span className="trial-hrow-end"><b className={`sat-small ${h.net > 0 ? 'felt-up' : h.net < 0 ? 'felt-down' : 'sat-muted'}`}>{h.net > 0 ? 'Won' : h.net < 0 ? 'Lost' : 'Even'} {Math.abs(h.net)}</b><span className="trial-hrow-sub">{h.street}</span></span>
                    : v.nets ? <span className="trial-hrow-end"><b className={`sat-small ${net > 0 ? 'felt-up' : net < 0 ? 'felt-down' : 'sat-muted'}`}>{net > 0 ? 'Won' : net < 0 ? 'Lost' : 'Even'} {Math.abs(net)}</b>{sh?.split && sh.won && <span className="trial-hrow-sub">Split</span>}</span>
                    : sh ? <span className="trial-hrow-end"><b className={`sat-small ${sh.won ? 'felt-up' : 'sat-muted'}`}>{sh.won ? `${sh.split ? 'Split' : 'Won'}: ${sh.got}` : `Lost: ${sh.pot}`}</b></span> : null}
                </>} />
                </div>
              );
            })}
          </div>
        </Section>
      )}
    </div>
    </CritCtx.Provider>
  );
}

/** Luck from the cards (src/report/luck.ts): the rating and luck in chips as the headline, then the detail rows. */
function LuckBlock({ l }: { l: Luck }) {
  const na = l.rating === null;
  return (
    <>
      <Headline label="Luck" items={[
        { label: 'Luck rating', value: na ? <span className="sat-muted">NA</span> : l.rating, note: '50 = average', tip: 'luckRating' },
        { label: 'Luck in chips', value: na ? <span className="sat-muted">NA</span> : <span className={tone(l.chips)}>{signed(l.chips)}</span>, note: `${l.hands} ${l.hands === 1 ? 'hand' : 'hands'} counted`, tip: 'luckChips' },
      ]} />
      <StatRows title="Luck" tip="luck" rows={[
        { label: 'Draws hit', value: `${l.draws.hit} of ${l.draws.n}`, note: `Expected ${l.draws.expected}`, share: l.draws.n ? l.draws.hit / l.draws.n : 0 },
        ...(!na && l.best ? [{ label: 'Luckiest hand', value: <>#{l.best.n}: <span className={tone(l.best.chips)}>{signed(l.best.chips)}</span></> }] : []),
        ...(!na && l.worst ? [{ label: 'Unluckiest hand', value: <>#{l.worst.n}: <span className={tone(l.worst.chips)}>{signed(l.worst.chips)}</span></> }] : []),
      ]} />
    </>
  );
}

/* ------------------------------- joint ------------------------------- */

/** The pid of the Joint chip: no player id can match it. */
const JOINT = '__joint';
const JointGlyph = () => (
  <svg className="trial-joint-glyph" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
    <circle cx="6" cy="8" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="10" cy="8" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
/** A rate, or NA below 5 decisions (owner rule). */
const rate5 = (a: number, b: number) => (b < 5 ? 'NA' : `${Math.round((a / b) * 100)}%`);
/** The words of a call or fold grade: green = good (the right choice) or reasonable (less than 1 BB given up),
    blue = give it more thought, red = do not do this. */
const gradeWord = (a: JointAct) => {
  if (a.g !== 'green') return a.g === 'blue' ? 'Give it more thought' : 'Do not do this';
  const right = a.k === 'call' ? (a.ev ?? 0) >= 0 : (a.ev ?? 0) < 0;
  return right ? 'Good' : 'Reasonable';
};

/** Joint page: every hand with every entered card (a joint report only). Headline, then the rows, then the hands. */
function JointView({ m }: { m: TrialModel }) {
  const j = m.joint!;
  const rows = m.players.map((p) => ({ p, x: j.players[p.id] })).filter((r) => r.x);
  const sum = (f: (r: (typeof rows)[number]) => number) => rows.reduce((t, r) => t + f(r), 0);
  const right = sum((r) => r.x.calls.right), n = sum((r) => r.x.calls.n), gave = sum((r) => r.x.calls.gaveUp);
  const ah = sum((r) => r.x.bets.ahead), be = sum((r) => r.x.bets.behind), bw = sum((r) => r.x.bets.behindWon);
  return (
    <>
      <div className="sat-split"><h2 className="sat-h2">Joint</h2>
        <Tip title="Joint" lines={['Every hand, replayed with every card that the players entered or showed.', 'Each action shows each seat at that moment and the true odds.']} />
      </div>
      <Headline label="Joint" items={[
        { label: 'Cards known', value: j.seats.dealt ? `${Math.round((j.seats.known / j.seats.dealt) * 100)}%` : 'NA', note: `${j.seats.known} of ${j.seats.dealt} seats`, tip: 'jointKnown' },
        { label: 'Folds ahead', value: j.bestFolded[1] ? j.bestFolded[0] : <span className="sat-muted">NA</span>, note: j.bestFolded[1] ? `Of ${j.bestFolded[1]} folds` : 'No folds to read', tip: 'jointBestFolded' },
        { label: 'Bluffs won', value: j.bluffsWon[1] ? j.bluffsWon[0] : <span className="sat-muted">NA</span>, note: j.bluffsWon[1] ? `Of ${j.bluffsWon[1]} bluffs` : 'No bluffs to read', tip: 'jointBluffs' },
      ]} />
      <StatRows title="Calls and Folds Against the Cards" tip="jointCalls" rows={[
        ...rows.map(({ p, x }) => ({ label: p.name, value: x.calls.n ? `${x.calls.right} of ${x.calls.n} right` : <span className="sat-muted">None</span>, share: x.calls.n >= 5 ? x.calls.right / x.calls.n : undefined, note: x.calls.n ? `Gave up ${units(x.calls.gaveUp)} chips` : undefined })),
        { label: 'Table', value: n ? `${right} of ${n} right` : <span className="sat-muted">None</span>, share: n >= 5 ? right / n : undefined, note: n ? `Gave up ${units(gave)} chips` : undefined },
      ]} />
      <StatRows title="Bets and Raises Against the Cards" tip="jointBets" rows={[
        ...rows.map(({ p, x }) => { const t = x.bets.ahead + x.bets.behind; return { label: p.name, value: t ? `Ahead ${x.bets.ahead}, behind ${x.bets.behind}` : <span className="sat-muted">None</span>, share: t >= 5 ? x.bets.ahead / t : undefined, note: x.bets.behind ? `Won ${x.bets.behindWon} of the hands bet from behind` : undefined }; }),
        { label: 'Table', value: ah + be ? `Ahead ${ah}, behind ${be}` : <span className="sat-muted">None</span>, share: ah + be >= 5 ? ah / (ah + be) : undefined, note: be ? `Won ${bw} of the hands bet from behind` : undefined },
      ]} />
      {j.b72 && <Bounty72 m={m} b={j.b72} />}
      <JointHands title="Every Hand, Every Seat" tip="jointHands" hands={j.hands} />
    </>
  );
}

/** The 7-2 Bounty review: how the bounty changed aggression, per player and for the table. */
function Bounty72({ m, b }: { m: TrialModel; b: Joint72 }) {
  const name = (id: string) => m.players.find((p) => p.id === id)?.name ?? id;
  const moved = m.bounties.reduce((t, x) => t + x.total, 0);
  const t = b.table;
  const ids = Object.keys(b.players);
  const hands72 = m.joint!.hands.filter((h) => b.hands.some((x) => x.n === h.n));
  return (
    <>
      <div className="sat-split"><h2 className="sat-h2">7-2 Bounty</h2>
        <Tip title="7-2 Bounty" lines={['How the 7-2 bounty changed the play: 7-2 hands dealt, played and bet with, and what chasing the bounty won or lost.', 'Only seats with known cards count.']} />
      </div>
      <Headline label="7-2 Bounty" items={[
        { label: '7-2 dealt', value: t.dealt, note: `Expected ${b.expected}`, tip: 'b72Dealt' },
        { label: 'Bounties paid', value: m.bounties.length, note: `${units(moved)} chips moved`, tip: 'b72Paid' },
        { label: 'Chase result', value: t.dealt ? <span className={tone(t.chase)}>{signed(t.chase)}</span> : <span className="sat-muted">NA</span>, note: `${t.played} of ${t.dealt} played`, tip: 'b72Chase' },
      ]} />
      <StatRows title="7-2 by Player" tip="b72Players" rows={ids.length ? ids.map((id) => {
        const r = b.players[id], bn = m.players.find((p) => p.id === id)?.bounty ?? 0;
        return { label: name(id), value: <span className={tone(r.chase)}>{signed(r.chase)}</span>, note: `Dealt ${r.dealt}, played ${r.played}, bet or raised ${r.betRaise}, bounty won ${r.won}, bounty net ${signed(bn)}` };
      }) : [{ label: 'No 7-2 hands', value: '-' }]} />
      <StatRows title="7-2 Aggression" tip="b72Aggr" rows={[
        ...ids.map((id) => {
          const r = b.players[id];
          return { label: name(id), value: `7-2 ${rate5(...r.aggr72)}, other ${rate5(...r.aggrBase)}`, share: r.aggr72[1] >= 5 ? r.aggr72[0] / r.aggr72[1] : undefined, note: `7-2: ${r.aggr72[0]} of ${r.aggr72[1]}. Other: ${r.aggrBase[0]} of ${r.aggrBase[1]}.` };
        }),
        { label: 'Table', value: `7-2 ${rate5(...t.aggr72)}, other ${rate5(...t.aggrBase)}`, share: t.aggr72[1] >= 5 ? t.aggr72[0] / t.aggr72[1] : undefined,
          note: `7-2: ${t.aggr72[0]} of ${t.aggr72[1]}. Other: ${t.aggrBase[0]} of ${t.aggrBase[1]}. Folds to a 7-2 bet: ${t.foldsTo72[0]} of ${t.foldsTo72[1]}.` },
      ]} />
      {hands72.length > 0 && <JointHands title="7-2 Hands" tip="jointHands" hands={hands72} sub={(h) => {
        const word = { won: 'bounty won', folded: 'folded', missed: 'bounty missed' } as const;
        return b.hands.filter((y) => y.n === h.n).map((x) => `7-2: ${name(x.p)}, ${word[x.bounty]}, chase ${signed(x.chase)}`).join('. ');
      }} />}
    </>
  );
}

/** Whose cards the hand knows: by name, so a reader can find the hands of one player. */
const coverText = (h: JointHand) => {
  if (h.cover === 'all') return 'Every hand known';
  if (h.cover === 'none') return 'No hands known';
  return `Known: ${h.seats.filter((s) => s.cards).map((s) => s.name).join(', ')}`;
};
/** The grades of the calls and folds in one hand, worst first, so a hand with a red call stands out in the list. */
const GRADE_ORDER = { red: 0, blue: 1, green: 2 } as const;
const handGrades = (h: JointHand) => h.streets.flatMap((st) => st.acts.flatMap((a) => (a.g ? [a.g] : []))).sort((a, b) => GRADE_ORDER[a] - GRADE_ORDER[b]);

/** A list of joint hands: each card opens its streets; each action opens the view of each seat. */
function JointHands({ title, tip, hands, sub = coverText }: { title: string; tip: HelpKey; hands: JointHand[]; sub?: (h: JointHand) => string }) {
  const list = useHandList(hands.map((h) => h.n));
  const order = useHandSort(hands, (h) => h.n, (h) => h.pot, 'Pot');
  return (
    <section className="sat-glass sat-card sat-stack" style={gap(3)}>
      <div className="sat-split"><h2 className="sat-h3">{title} ({hands.length})</h2><Help k={tip} /></div>
      {list.bar}
      {order.head}
      <div className="trial-hands" ref={order.ref}>
        {order.sorted.map((h) => {
          const open = list.isOpen(h.n);
          return (
            <div key={h.n} data-flip={h.n} className="trial-hgroup">
              <div className={`sat-glass-2 trial-hcard ${open ? 'is-open' : ''}`}>
                <div className="trial-hrow">
                  <button type="button" className="trial-hrow-hit" aria-expanded={open} aria-label={`Hand ${h.n}, ${h.result}. ${open ? 'Close' : 'Open'} each seat`} onClick={() => list.toggle(h.n)} />
                  <span className="trial-hrow-n">#{h.n}</span>
                  <span className="trial-hrow-main"><span className="trial-hrow-title">{h.result}</span><span className="trial-hrow-sub">{sub(h)}{(() => { const gs = handGrades(h); return gs.length > 0 && <span className="trial-jdots" aria-hidden="true">{gs.map((g, i) => <i key={i} className={`trial-jdot is-${g}`} />)}</span>; })()}</span></span>
                  <span className="trial-hrow-end"><b className="sat-num">{h.pot}</b></span>
                </div>
                <div className="trial-grow trial-hcard-grow" {...inertWhen(!open)}><div>
                  <JointBody h={h} open={open} epoch={list.epoch} />
                </div></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** One joint hand, street by street. Under each street head: the true odds of each known seat at the street start,
    then one row per action. A tap on an action opens each seat's view of it. */
function JointBody({ h, open, epoch }: { h: JointHand; open: boolean; epoch: number }) {
  const [shut, setShut] = useState<Set<number>>(() => new Set());
  const [pick, setPick] = useState<string | null>(null);
  useEffect(() => { if (open) setShut(new Set()); setPick(null); }, [open, epoch]);
  const flip = (i: number) => setShut((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  if (h.count) return <div className="trial-hbody"><span className="sat-small sat-muted">Pot count only: no action order to read.</span><span className="sat-small"><b>{h.result}</b></span></div>;
  return (
    <div className="trial-hbody">
      {h.streets.map((st, k) => {
        const stOpen = !shut.has(k);
        const si = h.states.findIndex((x) => x.st === st.st);
        const start = h.states[si];
        const odds = start ? start.live.filter((i) => start.tru[i] !== null) : [];
        // the leader is marked only when every seat still in is known (the Ahead rule)
        const best = start && odds.length === start.live.length ? Math.max(0, ...odds.map((i) => start.tru[i] ?? 0)) : -1;
        return (
          <div key={st.label} className={`trial-st ${stOpen ? 'is-open' : ''}`}>
            <button type="button" className="trial-st-head" aria-expanded={stOpen} onClick={() => flip(k)}>
              <b>{st.label}</b>
              {st.board.length > 0 && <Cards cards={st.board} size="sm" board />}
              <span className="trial-chev" aria-hidden="true"><Icon name="chevron" size={14} /></span>
            </button>
            <div className="trial-grow" {...inertWhen(!stOpen)}><div><div className="trial-st-body">
              {odds.length > 0 && (
                <div className="trial-jodds" aria-label="True odds at the street start">
                  {odds.map((i) => (
                    <div key={i} className={`trial-jodds-row ${start.tru[i] === best ? 'is-best' : ''}`}>
                      <span className="felt-ellipsis">{h.seats[i].pos} ({h.seats[i].name})</span>
                      <Cards cards={h.seats[i].cards!} size="sm" />
                      <span className="trial-jbar" aria-hidden="true"><i style={{ width: `${start.tru[i]}%` }} /></span>
                      <b className="sat-num">{start.tru[i]}%</b>
                    </div>
                  ))}
                </div>
              )}
              {st.acts.length === 0 ? <span className="sat-small sat-muted">No action recorded.</span> : st.acts.map((a, i) => {
                const key = `${k}-${i}`, on = pick === key;
                return (
                  <Fragment key={key}>
                    <button type="button" className={`trial-jact ${on ? 'is-open' : ''}`} aria-expanded={on} onClick={() => setPick(on ? null : key)}>
                      <span className="trial-jact-t">{a.t}</span>
                      {a.g && <i className={`trial-jdot is-${a.g}`} role="img" aria-label={gradeWord(a)} />}
                    </button>
                    <div className={`trial-grow trial-jgrow ${on ? 'is-on' : ''}`} {...inertWhen(!on)}><div>
                      <JointViews h={h} a={a} />
                    </div></div>
                  </Fragment>
                );
              })}
            </div></div></div>
          </div>
        );
      })}
      <span className="sat-small"><b>{h.result}</b></span>
    </div>
  );
}

/** Each seat at one action: the actor first, then each player still in. One line per seat. */
function JointViews({ h, a }: { h: JointHand; a: JointAct }) {
  const state = h.states[a.si];
  if (!state) return null;
  const seats = [a.a, ...state.live.filter((i) => i !== a.a)];
  const best = a.ahead === undefined ? -1 : state.live.reduce((b, i) => ((state.tru[i] ?? -1) > (state.tru[b] ?? -1) ? i : b), state.live[0]);
  return (
    <div className="trial-jviews">
      {seats.map((i) => {
        const s = h.seats[i];
        return (
          <div key={i} className="trial-jview">
            <b>{s.pos} ({s.name})</b>
            {s.cards ? <Cards cards={s.cards} size="sm" /> : <span className="sat-muted">Cards not known</span>}
            {s.cards && state.seen[i] !== null && <span>Seen {state.seen[i]}%</span>}
            {state.tru[i] !== null && <span>True {state.tru[i]}%</span>}
            {i === a.a && a.toCall > 0 && <span>Needs {Math.round((a.toCall / (a.pot + a.toCall)) * 100)}%</span>}
            {i === a.a && a.ev !== undefined && <span>Call value <span className={tone(a.ev)}>{signed(a.ev)}</span></span>}
            {i === a.a && a.g && <span className={`trial-jgrade is-${a.g}`}>{gradeWord(a)}</span>}
          </div>
        );
      })}
      {best >= 0 && <div className="trial-jview"><span>Ahead: <b>{h.seats[best].name}</b></span></div>}
    </div>
  );
}

/** The starting-hand grid: the pre-flop actions with each starting hand. */
function HandRecord({ p }: { p: TrialPlayer }) {
  const [sel, setSel] = useState<string | null>(null);
  const range = p.range ?? {};
  const logs = p.logs ?? [];
  const key = (i: number, j: number) => (i === j ? `${RANKS[i]}${RANKS[i]}` : i < j ? `${RANKS[i]}${RANKS[j]}s` : `${RANKS[j]}${RANKS[i]}o`);
  const cur = sel ? range[sel] : undefined;
  if (!logs.length) return null;
  return (
    <Section title="Hand Record" tip={['A guide, not a verdict. It uses only what was logged: your cards, your actions and your position.', 'Each square is a starting hand, ace down to two on both sides. Pairs run down the middle, suited hands above it, offsuit hands below it.', 'Each square shows your pre-flop actions with that hand: red = fold, orange = call or check, green = raise. The mix fills the square.', 'Grey = never dealt. A hand counts when your cards are known: shown at the table, or entered by you (an entry with a red ! stays out).', `${p.known} ${p.known === 1 ? 'hand' : 'hands'} counted. ${p.unknown} left out for no known cards.`, 'Tap a square for the counts.']}>
      <div className="trial-legend"><span><i style={{ background: 'var(--sat-neg)' }} />Fold</span><span><i style={{ background: 'var(--trial-s2)' }} />Call or check</span><span><i style={{ background: 'var(--sat-pos)' }} />Raise</span><span><i style={{ background: 'var(--sat-well)' }} />Never dealt</span></div>
      <div className="trial-range-scroll"><div className="trial-range" role="grid" aria-label="Pre-flop actions for each starting hand">
        <div className="trial-range-row"><span />{RANKS.map((r) => <span key={r} className="trial-range-axis">{r}</span>)}</div>
        {RANKS.map((r, i) => (
          <div key={r} className="trial-range-row" role="row">
            <span className="trial-range-axis">{r}</span>
            {RANKS.map((_, j) => {
              const k = key(i, j), c = range[k];
              const n = c ? c.fold + c.call + c.raise : 0;
              const f = c ? (c.fold / n) * 100 : 0, f2 = c ? f + (c.call / n) * 100 : 0;
              const say = c ? `${k}: ${c.fold} fold, ${c.call} call or check, ${c.raise} raise` : `${k}: never dealt`;
              return (
                <button key={k} type="button" role="gridcell" aria-label={say} title={say}
                  className={`trial-range-cell ${!c ? 'is-none' : ''} ${sel === k ? 'is-sel' : ''}`}
                  style={c ? { background: `linear-gradient(to top, var(--sat-neg) 0 ${f}%, var(--trial-s2) ${f}% ${f2}%, var(--sat-pos) ${f2}% 100%)` } : undefined}
                  onClick={() => setSel(sel === k ? null : k)}><span>{k}</span></button>
              );
            })}
          </div>
        ))}
      </div></div>
      <p key={sel ?? ''} className="sat-small trial-swap" aria-live="polite">{sel ? (cur ? `${sel}: ${cur.fold} fold, ${cur.call} call or check, ${cur.raise} raise.` : `${sel}: never dealt.`) : 'Tap a square for the counts.'}</p>
    </Section>
  );
}

/* ------------------------------- compare ------------------------------- */

function Compare({ m, onPlayer }: { m: TrialModel; onPlayer: (id: string) => void }) {
  const rate = (a: number, b: number) => (!b ? '-' : b < 5 ? 'NA' : `${Math.round((a / b) * 100)}%`);
  /** A share in %, or null with fewer than 5 chances (it then takes no part in the best value). */
  const pct = (a: number, b: number) => (b < 5 ? null : (a / b) * 100);
  const tv = m.target.vpip;
  // each metric: its value, its text, and the target of balanced play (a number) or 'high' (more is better)
  const rows: { label: string; tip: string[]; v: (p: TrialPlayer) => number | null; fmt: (p: TrialPlayer) => string; target: number | 'high' }[] = [
    { label: 'Result', tip: ['Chips at the end minus chips bought.', 'Best = highest.'], v: (p) => p.net, fmt: (p) => signed(p.net), target: 'high' },
    { label: 'VPIP', tip: ['Hands where you put chips in before the flop by choice (call or raise), divided by hands dealt.', 'Blinds posted do not count.', `Target about ${tv}% for ${m.players4} players.`], v: (p) => pct(p.s.vpip, p.s.logged), fmt: (p) => rate(p.s.vpip, p.s.logged), target: tv },
    { label: 'PFR', tip: ['Hands where you raised before the flop, divided by hands dealt.', `Target about ${Math.round(tv * 0.75)}% (three quarters of VPIP).`], v: (p) => pct(p.s.pfr, p.s.logged), fmt: (p) => rate(p.s.pfr, p.s.logged), target: Math.round(tv * 0.75) },
    { label: 'Aggression', tip: ['Bets and raises after the flop, divided by calls after the flop.', `Target about ${m.target.af}.`], v: (p) => p.af, fmt: (p) => p.af.toFixed(1), target: m.target.af },
    { label: '3-Bet', tip: ['Re-raises before the flop, divided by the times you faced one raise.', 'Target about 8%.'], v: (p) => pct(p.s.style.threeBet, p.s.style.threeBetOpp), fmt: (p) => rate(p.s.style.threeBet, p.s.style.threeBetOpp), target: 8 },
    { label: 'C-bet', tip: ['Flop bets after your raise before the flop, divided by the flops where you could make one.', 'Target about 65%.'], v: (p) => pct(p.s.style.cbet, p.s.style.cbetOpp), fmt: (p) => rate(p.s.style.cbet, p.s.style.cbetOpp), target: 65 },
    { label: 'Fold to C-bet', tip: ['Folds to a flop bet from the raiser before the flop, divided by the times you faced one.', 'Target about 45%.'], v: (p) => pct(p.s.style.foldCbet, p.s.style.foldCbetOpp), fmt: (p) => rate(p.s.style.foldCbet, p.s.style.foldCbetOpp), target: 45 },
    { label: 'Showdowns', tip: ['Hands that went to a showdown, divided by flops you saw.', 'Target about 28%.'], v: (p) => pct(p.s.wtsd, p.s.sawFlop), fmt: (p) => rate(p.s.wtsd, p.s.sawFlop), target: 28 },
    { label: 'Won at SD', tip: ['Showdowns you won, divided by your showdowns.', 'Best = highest.'], v: (p) => pct(p.s.wsd, p.s.wtsd), fmt: (p) => rate(p.s.wsd, p.s.wtsd), target: 'high' },
    { label: 'Pots won', tip: ['Pots you won or split.', 'Best = highest.'], v: (p) => p.s.handsWon, fmt: (p) => String(p.s.handsWon), target: 'high' },
    { label: 'Luck rating', tip: ['How lucky the cards ran, from 0 to 100. 50 = average luck.', 'Compare uses only cards shown at the table. A player page can also use that player\'s own entries.', 'NA: fewer than 5 hands with known cards at a showdown.', 'Best = highest.'],
      v: (p) => p.luckPub?.rating ?? null, fmt: (p) => (!p.luckPub ? '-' : p.luckPub.rating === null ? 'NA' : String(p.luckPub.rating)), target: 'high' },
  ];
  // the value closest to the target is bold (ties share it)
  const gapOf = (r: (typeof rows)[number], p: TrialPlayer) => { const x = r.v(p); return x === null ? null : r.target === 'high' ? -x : Math.abs(x - r.target); };
  const seat = m.players.map((p) => p.id);
  // the column order on this page only: a tap on a metric sorts it, a hold and drag on a name moves that player. Nothing is saved.
  const [order, setOrder] = useState<string[]>(seat);
  const [sort, setSort] = useState<{ label: string; dir: 1 | -1 } | null>(null);
  const [lifted, setLifted] = useState<string | null>(null);
  const players = order.map((id) => m.players.find((p) => p.id === id)!).filter(Boolean);
  const moved = order.some((id, i) => id !== seat[i]);

  // columns glide to their new place (FLIP): the left edge of each column before the change, then a slide from there
  const tableRef = useRef<HTMLTableElement>(null);
  const lefts = useRef<Record<string, number>>({});
  const measure = () => {
    const out: Record<string, number> = {};
    tableRef.current?.querySelectorAll<HTMLElement>('thead [data-col]').forEach((th) => { out[th.dataset.col!] = th.getBoundingClientRect().left; });
    lefts.current = out;
  };
  const reorder = (next: string[]) => { measure(); setOrder(next); };
  useLayoutEffect(() => {
    const t = tableRef.current;
    if (!t || REDUCED()) return;
    t.querySelectorAll<HTMLElement>('thead [data-col]').forEach((th) => {
      const id = th.dataset.col!, was = lefts.current[id];
      const dx = was === undefined ? 0 : was - th.getBoundingClientRect().left;
      if (Math.abs(dx) < 1) return;
      t.querySelectorAll<HTMLElement>(`[data-col="${id}"]`).forEach((el) => el.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(0.2, 0, 0, 1)' }));
    });
    lefts.current = {};
  }, [order]);

  /** A tap on a metric: best first (closest to the target, or highest). A second tap turns the order over. */
  const sortBy = (r: (typeof rows)[number]) => {
    const dir: 1 | -1 = sort?.label === r.label ? (sort.dir === 1 ? -1 : 1) : 1;
    const key = (id: string) => { const g = gapOf(r, m.players.find((p) => p.id === id)!); return g === null ? Infinity : g; };
    // players with too few chances (no value) stay at the end in both directions
    const next = [...order].sort((a, b) => { const x = key(a), y = key(b); return x === Infinity || y === Infinity ? (x === y ? 0 : x === Infinity ? 1 : -1) : (x - y) * dir || seat.indexOf(a) - seat.indexOf(b); });
    setSort({ label: r.label, dir });
    reorder(next);
  };

  // hold a name for 300 ms to lift its column, then drag it left or right; a tap still opens the player
  const drag = useRef<{ id: string; x: number; y: number; timer: number; on: boolean } | null>(null);
  const headRef = useRef<HTMLTableRowElement>(null);
  useEffect(() => {
    const row = headRef.current;
    // a lifted column owns the finger: the table does not scroll under it
    const stop = (e: TouchEvent) => { if (drag.current?.on) e.preventDefault(); };
    row?.addEventListener('touchmove', stop, { passive: false });
    return () => row?.removeEventListener('touchmove', stop);
  }, []);
  const down = (id: string) => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const timer = window.setTimeout(() => {
      if (!drag.current) return;
      drag.current.on = true;
      setLifted(id);
      haptic();
    }, 300);
    try { (e.currentTarget as Element).setPointerCapture(e.pointerId); } catch { /* a pointer the page cannot capture */ }
    drag.current = { id, x: e.clientX, y: e.clientY, timer, on: false };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (!d.on) { if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) { clearTimeout(d.timer); drag.current = null; } return; }
    // the column under the finger takes the lifted player's place
    const ths = [...(headRef.current?.querySelectorAll<HTMLElement>('[data-col]') ?? [])];
    const over = ths.find((th) => { const b = th.getBoundingClientRect(); return e.clientX >= b.left && e.clientX < b.right; })?.dataset.col;
    if (!over || over === d.id) return;
    const next = order.filter((x) => x !== d.id);
    next.splice(order.indexOf(over), 0, d.id);
    setSort(null);
    reorder(next);
  };
  const up = () => {
    const d = drag.current;
    if (!d) return;
    clearTimeout(d.timer);
    drag.current = null;
    if (d.on) { setLifted(null); justDragged.current = true; setTimeout(() => { justDragged.current = false; }, 0); }
  };
  const justDragged = useRef(false);

  return (
    <section className="sat-glass sat-card sat-stack" style={gap(0)}>
      {/* the reset shows only when the order differs from the seat order */}
      <div className={`trial-grow trial-compare-grow ${moved ? 'is-on' : ''}`} {...inertWhen(!moved)}><div>
        <div className="trial-compare-bar">
          <span className="sat-small sat-muted">{sort ? `Sorted by ${sort.label}` : 'Your order'}</span>
          <button type="button" className="trial-link-btn" onClick={() => { setSort(null); reorder(seat); }}>Seat order</button>
        </div>
      </div></div>
      <div className="trial-table-wrap">
        <table className="trial-table trial-compare" ref={tableRef}>
          <thead><tr ref={headRef}><th />{players.map((p) => (
            <th key={p.id} data-col={p.id} className={lifted === p.id ? 'is-lifted' : ''}>
              <button type="button" className="trial-th-btn" data-press="none"
                onPointerDown={down(p.id)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onContextMenu={(e) => e.preventDefault()}
                onClick={() => { if (!justDragged.current) onPlayer(p.id); }}
                aria-label={`${p.name}. Tap to open, hold and drag to move`}><Dot m={m} id={p.id} />{p.name}</button>
            </th>
          ))}</tr></thead>
          <tbody>
            {rows.map((r) => {
              const gaps = players.map((p) => gapOf(r, p)).filter((x): x is number => x !== null);
              const best = gaps.length ? Math.min(...gaps) : null;
              const on = sort?.label === r.label;
              return (
                <tr key={r.label}>
                  <th aria-sort={on ? (sort!.dir === 1 ? 'descending' : 'ascending') : undefined}>
                    <span className="trial-th-tip">
                      <button type="button" className={`trial-sort ${on ? 'is-on' : ''} ${on && sort!.dir === -1 ? 'is-rev' : ''}`} onClick={() => sortBy(r)} aria-label={`Sort by ${r.label}`}>
                        {r.label}<span className="trial-sort-mark" aria-hidden="true"><Icon name="chevron" size={12} /></span>
                      </button>
                      <Tip title={r.label} lines={r.tip} />
                    </span>
                  </th>
                  {players.map((p) => { const t = r.fmt(p); const g = gapOf(r, p); return <td key={p.id} data-col={p.id} className={`${best !== null && g === best ? 'is-best' : ''} ${t === 'NA' ? 'is-few' : ''} ${lifted === p.id ? 'is-lifted' : ''}`}>{t}</td>; })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}


/* ------------------------------- graphics ------------------------------- */

/** One line from one end to the other, with 3 marks named under the line: you (coloured dot), the table
    average (tick) and the target (grey dot). The tip next to the label says what each mark is. */
function Scale({ m, p, label, lo, hi, min, max, unit = '', you, avg, target, tip }: {
  m: TrialModel; p: TrialPlayer; label: string; lo: string; hi: string; min: number; max: number; unit?: string;
  you: number; avg: number; target: number; tip: string[];
}) {
  const pos = (v: number) => ((Math.min(max, Math.max(min, v)) - min) / (max - min)) * 100;
  const fmt = (v: number) => (unit ? `${Math.round(v)}${unit}` : v.toFixed(1));
  // Avg sits right under its tick. You goes above the line and Target on a second row below, so no tag
  // needs to move off its mark.
  const at = (v: number) => ({ left: `${pos(v)}%` });
  return (
    <div className="trial-scale">
      <div className="trial-scale-head"><span className="sat-caption">{label} <Tip title={label} lines={tip} /></span><b>{fmt(you)}</b></div>
      <div className="trial-scale-tags is-top"><span className="is-you" style={at(you)}>You</span></div>
      <div className="trial-scale-track">
        <span className="trial-scale-avg" style={at(avg)} />
        <span className="trial-scale-dot is-target" style={at(target)} />
        <span className="trial-scale-dot is-you" style={{ ...at(you), background: colorOf(m, p.id) }} />
      </div>
      <div className="trial-scale-tags is-low">
        <span className="is-avg" style={at(avg)}>Avg</span>
        <span className="is-target" style={at(target)}>Target</span>
      </div>
      <div className="sat-split trial-scale-ends"><span>{lo}</span><span>{hi}</span></div>
    </div>
  );
}

/** Result against par after each hand, 1 line per player, named at the end with the result.
    A rebuy is a yellow dot on the x-axis; it raises par, so the line stays level. With `focus`, the others
    are grey. Hover or touch shows each result. */
function StackChart({ m, focus }: { m: TrialModel; focus?: TrialPlayer }) {
  const W = 360, H = 210, L = 34, R = 74, T = 10, B = 24;
  const ref = useRef<SVGSVGElement>(null);
  const [hover, setHoverNow] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const setHover = (i: number | null) => { setHoverNow(i); if (i !== null) setLast(i); };
  const n = m.players[0].dev.length;
  const all = m.players.flatMap((p) => p.dev);
  const step = niceStep(Math.max(0, ...all) - Math.min(0, ...all) || 1);
  const lo = Math.floor(Math.min(0, ...all) / step) * step, hi = Math.ceil(Math.max(0, ...all) / step) * step;
  const x = (i: number) => L + (i / (n - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo || 1)) * (H - T - B);
  const ticks = Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => lo + i * step);
  const xt = [0, 10, 20, n - 1].filter((v, i, a) => a.indexOf(v) === i && (v === n - 1 || n - 1 - v >= 4));
  const order = focus ? [...m.players.filter((p) => p !== focus), focus] : m.players;
  const ends = order.map((p) => ({ p, y: y(p.dev[n - 1]) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 13) ends[i].y = ends[i - 1].y + 13;
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const i = Math.round(((((e.clientX - r.left) / r.width) * W - L) / (W - L - R)) * (n - 1));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };
  const dim = (p: TrialPlayer) => !!focus && p !== focus;
  // a rebuy is a circle on the player's line with that rebuy's own size in buy-ins;
  // circles at the same spot are pushed apart sideways so every one stays visible
  const rebuyMarks: { p: TrialPlayer; after: number; amount: number; count: number; cx: number; cy: number }[] = [];
  // with a player in focus, only that player's own rebuys show
  for (const p of focus ? [focus] : m.players) {
    for (const r of p.rebuys) {
      const count = r.buyins;
      let cx = x(r.after);
      const cy = y(p.dev[r.after]);
      while (rebuyMarks.some((o) => Math.abs(o.cx - cx) < 16 && Math.abs(o.cy - cy) < 16)) cx += 17;
      rebuyMarks.push({ p, after: r.after, amount: r.amount, count, cx, cy });
    }
  }
  return (
    <div className="trial-chart">
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Result against par after each hand" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} className={t === 0 ? 'trial-grid is-base' : 'trial-grid'} />
            <text x={L - 6} y={y(t) + 4} className="trial-axis" textAnchor="end">{t === 0 ? 'Par' : signed(t)}</text>
          </g>
        ))}
        {xt.map((i) => <text key={i} x={x(i)} y={H - 4} className="trial-axis" textAnchor="middle">{i}</text>)}
        {order.map((p) => (
          <polyline key={p.id} fill="none" strokeWidth={dim(p) ? 1.5 : 2} strokeLinejoin="round"
            style={{ stroke: dim(p) ? 'var(--sat-line-strong)' : colorOf(m, p.id) }} points={p.dev.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
        ))}
        {rebuyMarks.map((r, i) => (
          <g key={i}>
            <circle cx={r.cx} cy={r.cy} r={8} className="trial-rebuy" style={{ stroke: dim(r.p) ? 'var(--sat-line-strong)' : colorOf(m, r.p.id) }} />
            <text x={r.cx} y={r.cy + 3.5} textAnchor="middle" className="trial-rebuy-n">{r.count}</text>
            <title>{`${r.p.name}: rebuy of ${r.count} ${r.count === 1 ? 'buy-in' : 'buy-ins'}, ${r.amount} chips after hand #${r.after}`}</title>
          </g>
        ))}
        {ends.map(({ p, y: ly }) => (
          <text key={p.id} x={W - R + 6} y={ly + 4} className="trial-endlabel" style={{ fill: dim(p) ? 'var(--sat-muted)' : 'var(--sat-text)' }}>{p.name}: {signed(p.dev[n - 1])}</text>
        ))}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} className="trial-cross" />
            {order.map((p) => <circle key={p.id} cx={x(hover)} cy={y(p.dev[hover])} r={4} style={{ fill: dim(p) ? 'var(--sat-muted)' : colorOf(m, p.id), stroke: 'var(--sat-solid-1)' }} strokeWidth={2} />)}
          </g>
        )}
      </svg>
      <div className={`trial-tip ${hover !== null ? 'is-on' : ''}`} aria-hidden="true" style={{ left: `${Math.min(80, Math.max(20, (x(last) / W) * 100))}%` }}>
        <b>{last === 0 ? 'Start' : `Hand #${last}`}</b>
        {[...m.players].sort((a, b) => b.dev[last] - a.dev[last]).map((p) => <span key={p.id}><Dot m={m} id={p.id} />{p.name}: {signed(p.dev[last])}</span>)}
      </div>
    </div>
  );
}

/** Horizontal candlesticks against par: wick from the lowest to the highest point, body from 0 to the final
    result. Every player opens at 0. */
function Swings({ m }: { m: TrialModel }) {
  const rows = [...m.players].sort((a, b) => b.net - a.net);
  const lo = Math.min(...rows.map((p) => Math.min(p.low, p.net))), hi = Math.max(...rows.map((p) => Math.max(p.high, p.net)));
  const span = hi - lo || 1;
  const at = (v: number) => `${((v - lo) / span) * 100}%`;
  return (
    <div className="trial-swings">
      {rows.map((p) => (
        <div key={p.id} className="trial-swing" title={`${p.name}: high ${signed(p.high)} after hand #${p.highAt}, low ${signed(p.low)} after hand #${p.lowAt}, end ${signed(p.net)}`}>
          <span className="trial-swing-name"><Dot m={m} id={p.id} />{p.name}</span>
          <span className="trial-swing-track">
            <span className="trial-swing-zero" style={{ left: at(0) }} />
            <span className="trial-swing-wick" style={{ left: at(p.low), width: `calc(${at(p.high)} - ${at(p.low)})` }} />
            <span className={`trial-swing-body ${p.net >= 0 ? 'is-up' : 'is-down'}`} style={{ left: at(Math.min(0, p.net)), width: `calc(${at(Math.max(0, p.net))} - ${at(Math.min(0, p.net))})` }} />
            {p.high > 0 && <small className="trial-swing-hi" style={{ left: at(p.high) }}>{signed(p.high)}</small>}
            {p.low < 0 && <small className="trial-swing-lo" style={{ left: at(p.low) }}>{signed(p.low)}</small>}
          </span>
          <b className={`trial-net-s ${tone(p.net)}`}>{signed(p.net)}</b>
        </div>
      ))}
    </div>
  );
}

/** Hand progression: one step per stage, width = hands that reached it, centred so it narrows like a funnel. */
function Funnel({ m }: { m: TrialModel }) {
  const steps: [string, number][] = [['Pre-flop', m.reach.preflop], ['Flop', m.reach.flop], ['Turn', m.reach.turn], ['River', m.reach.river], ['Showdown', m.reach.showdown]];
  const W = 360, rowH = 30, gapH = 12, mid = W / 2, maxW = 340;
  const H = steps.length * rowH + (steps.length - 1) * gapH;
  const w = (v: number) => Math.max(112, (v / m.hands) * maxW);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Hands that reached each stage">
      {steps.map(([label, v], i) => {
        const yTop = i * (rowH + gapH);
        const next = steps[i + 1];
        return (
          <g key={label}>
            <rect x={mid - w(v) / 2} y={yTop} width={w(v)} height={rowH} rx={6} className="trial-funnel-step" style={{ opacity: 1 - i * 0.12 }} />
            <text x={mid} y={yTop + rowH / 2 + 4} textAnchor="middle" className="trial-funnel-label">{label} ({v})</text>
            {next && <path d={`M${mid - w(v) / 2},${yTop + rowH} L${mid + w(v) / 2},${yTop + rowH} L${mid + w(next[1]) / 2},${yTop + rowH + gapH} L${mid - w(next[1]) / 2},${yTop + rowH + gapH} Z`} className="trial-funnel-neck" />}
          </g>
        );
      })}
    </svg>
  );
}

/** Small counts as dots: filled = times it happened, empty = the other chances. The sample size shows itself. */
function Pips({ label, hint, hit, total, bad }: { label: string; hint: string; hit: number; total: number; bad?: boolean }) {
  return (
    <div className="trial-pips">
      <span className="sat-small"><b>{label}</b> <Tip title={label} lines={[`${hint}.`]} /></span>
      <span className="trial-pips-row" aria-label={`${hit} of ${total}`}>
        {total === 0 ? <span className="sat-small sat-muted">No chances</span> : Array.from({ length: total }, (_, i) => <i key={i} className={i < hit ? (bad ? 'is-bad' : 'is-hit') : ''} />)}
        {total > 0 && <b className="sat-small">{hit}/{total}</b>}
      </span>
    </div>
  );
}

/** 1 bar per hand, height = pot, colour = winner (grey for a split). A legend names the colours. */
function PotBars({ m }: { m: TrialModel }) {
  const W = 360, H = 120, B = 16, max = Math.max(...m.pots.map((p) => p.pot));
  const bw = W / m.pots.length;
  const [hover, setHoverNow] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const setHover = (i: number | null) => { setHoverNow(i); if (i !== null) setLast(i); };
  const h = m.pots[last];
  return (
    <div className="trial-chart">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Pot of each hand" onPointerLeave={() => setHover(null)}>
        {m.pots.map((p, i) => {
          const bh = (p.pot / max) * (H - B - 6);
          return (
            <g key={p.n} onPointerEnter={() => setHover(i)}>
              <rect x={i * bw} y={0} width={bw} height={H - B} fill="transparent" />
              <rect x={i * bw + 1} y={H - B - bh} width={bw - 2} height={bh} rx={2}
                style={{ fill: p.winners.length > 1 ? 'var(--sat-line-strong)' : colorOf(m, p.winners[0]), opacity: hover === null || hover === i ? 1 : 0.45 }} />
            </g>
          );
        })}
        {[1, 10, 20, m.pots.length].map((n) => <text key={n} x={(n - 0.5) * bw} y={H - 3} className="trial-axis" textAnchor="middle">{n}</text>)}
      </svg>
      {h && <div className={`trial-tip ${hover !== null ? 'is-on' : ''}`} aria-hidden="true" style={{ left: `${Math.min(80, Math.max(20, ((last + 0.5) / m.pots.length) * 100))}%` }}><b>Hand #{h.n}: {h.pot}</b><span>{h.winners.join(' and ')}</span></div>}
    </div>
  );
}

/** VPIP across, aggression up. Dashed lines: table averages. The target is a grey dot, like a player. */
function StyleMap({ m, focus }: { m: TrialModel; focus?: TrialPlayer }) {
  const W = 360, H = 230, L = 22, R = 10, T = 10, B = 22;
  const y1 = Math.max(3.5, ...m.players.map((p) => p.af)) * 1.1;
  const x = (v: number) => L + (v / 100) * (W - L - R);
  const y = (v: number) => T + (1 - v / y1) * (H - T - B);
  const pts = [
    ...m.players.map((p) => ({ id: p.id, name: p.name, vx: p.vpip, vy: p.af, on: !focus || p === focus, target: false })),
    { id: 'target', name: 'Target', vx: m.target.vpip, vy: m.target.af, on: true, target: true },
  ].sort((a, b) => a.vx - b.vx);
  const placed: { x: number; y: number }[] = [];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Style map: VPIP against aggression">
      <line x1={L} x2={W - R} y1={H - B} y2={H - B} className="trial-grid" />
      <line x1={L} x2={L} y1={T} y2={H - B} className="trial-grid" />
      <line x1={x(m.avgVpip)} x2={x(m.avgVpip)} y1={T} y2={H - B} className="trial-cross" />
      <line x1={L} x2={W - R} y1={y(m.avgAf)} y2={y(m.avgAf)} className="trial-cross" />
      <text x={W - R} y={H - 6} textAnchor="end" className="trial-axis">VPIP</text>
      <text x={8} y={T + 4} className="trial-axis" transform={`rotate(-90 8 ${T + 4})`} textAnchor="end">Aggression</text>
      {pts.map((q) => {
        const cx = x(q.vx), cy = y(q.vy);
        // labels sit left of the dot; one that would overlap a label already placed goes right and lower
        const right = placed.some((o) => Math.abs(o.y - cy) < 14 && Math.abs(o.x - cx) < 60);
        placed.push({ x: cx, y: cy });
        const fill = q.target ? 'var(--sat-muted)' : q.on ? colorOf(m, q.id) : 'var(--sat-line-strong)';
        return (
          <g key={q.id}>
            <circle cx={cx} cy={cy} r={q.on ? 7 : 5} style={{ fill, stroke: 'var(--sat-solid-1)' }} strokeWidth={2}>
              <title>{`${q.name}: VPIP ${Math.round(q.vx)}%, aggression ${q.vy.toFixed(1)}`}</title>
            </circle>
            <text x={right ? cx + 10 : cx - 10} y={right ? cy + 16 : cy + 4} textAnchor={right ? 'start' : 'end'} className="trial-endlabel"
              style={{ fill: q.target || !q.on ? 'var(--sat-muted)' : 'var(--sat-text)' }}>{q.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
