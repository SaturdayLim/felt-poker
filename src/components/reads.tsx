import { Icon } from './ui';
import type { HandRef, Read, Sure, Trend } from '../report/reads';

/* The player reads on a page: the one leak to work on first, with its likely range drawn, then the other leaks and the
   strengths as rows. The report's player page and Players > Stats share it. */

export const SURE_WORD = { clear: 'Clear pattern', early: 'Early sign' } as const;
const pct = (v: number) => `${Math.round(v * 100)}%`;
const TREND: Record<Trend, string> = { better: 'better', worse: 'worse', same: 'no real change' };
export type Trends = Partial<Record<Read['key'], { was: number; now: number; hit: number; n: number; trend: Trend } | null>>;

/** The rate on a 0 to 100% line: the band is where the true rate likely is, the dot this player, the tick a solid player. */
function RateLine({ r }: { r: Read }) {
  const rate = r.hit / r.n;
  return (
    <div className="felt-rate" role="img" aria-label={`${pct(rate)}, likely between ${pct(r.lo)} and ${pct(r.hi)}. A solid player: about ${pct(r.solid)}.`}>
      <div className="felt-rate-track">
        <i className="felt-rate-band" style={{ left: `${r.lo * 100}%`, width: `${(r.hi - r.lo) * 100}%` }} />
        <i className="felt-rate-solid" style={{ left: `${r.solid * 100}%` }} />
        <i className="felt-rate-dot" style={{ left: `${rate * 100}%` }} />
      </div>
      <div className="felt-rate-key sat-small sat-muted"><span><i className="felt-rate-dot" />{pct(rate)}</span><span><i className="felt-rate-solid" />Solid {pct(r.solid)}</span></div>
    </div>
  );
}

/** `dayOf` names the game of a hand when the reads cover more than one game: hand 32 exists in each. */
/** `lessonOf`: the lesson for a weakness. Only the app gives it: the report has no lessons. */
interface HandLinks { lessonOf?: (r: Read) => { title: string; open: () => void } | undefined; onHand?: (h: HandRef) => void; dayOf?: (h: HandRef) => string }
function Hands({ hands, onHand, dayOf }: { hands: HandRef[] } & HandLinks) {
  if (!hands.length || !onHand) return null;
  return (
    <span className="felt-read-hands">
      <span className="sat-small sat-muted">Biggest hands</span>
      {hands.slice(0, 3).map((h) => <button key={`${h.g ?? ''}${h.n}`} type="button" className="felt-read-hand" onClick={() => onHand(h)} aria-label={`Open hand ${h.n}${dayOf ? `, ${dayOf(h)}` : ''}`}>#{h.n}{dayOf ? ` (${dayOf(h)})` : ''}</button>)}
    </span>
  );
}

const TrendLine = ({ t }: { t: Trends[Read['key']] | undefined }) => (t
  ? <span className={`sat-small felt-read-trend is-${t.trend}`}>Last game {pct(t.now)}, before {pct(t.was)}: {TREND[t.trend]}</span> : null);

function LessonLink({ to }: { to: ReturnType<NonNullable<HandLinks['lessonOf']>> }) {
  return to ? <button type="button" className="felt-read-hand felt-read-lesson" onClick={to.open}>Lesson: {to.title}</button> : null;
}

export function ReadList({ focus, leaks, strengths, onHand, dayOf, trends, lessonOf }: { focus: Read | null; leaks: Read[]; strengths: Read[]; trends?: Trends } & HandLinks) {
  const rows = [...leaks, ...strengths];
  return (
    <div className="felt-reads">
      {focus && (
        <div className="felt-read-focus">
          <h3 className="sat-h3">Work on this first: {lowFirst(focus.title)}</h3>
          <span className="sat-small"><b>{SURE_WORD[focus.sure]}.</b> {focus.stat}.</span>
          <RateLine r={focus} />
          <span>{focus.advice}</span>
          <TrendLine t={trends?.[focus.key]} />
          <Hands hands={focus.hands} onHand={onHand} dayOf={dayOf} />
          <LessonLink to={lessonOf?.(focus)} />
        </div>
      )}
      {rows.length > 0 && (
        <ul className="felt-read-rows">
          {rows.map((r) => (
            <li key={r.key} className={`is-${r.kind}`}>
              <Icon name={r.kind === 'strength' ? 'up' : 'down'} size={16} />
              <span className="felt-read-row">
                <b>{r.kind === 'strength' ? 'Strength' : 'Weakness'}: {r.title}</b>
                <span className="sat-small sat-muted">{SURE_WORD[r.sure]}. {r.stat}.</span>
                <span className="sat-small">{r.advice}</span>
                <TrendLine t={r.kind === 'weakness' ? trends?.[r.key] : undefined} />
                <Hands hands={r.hands} onHand={onHand} dayOf={dayOf} />
                <LessonLink to={lessonOf?.(r)} />
              </span>
            </li>
          ))}
        </ul>
      )}
      {!focus && !rows.length && <p className="sat-small sat-muted">No pattern stands out yet. More logged hands give more reads.</p>}
    </div>
  );
}

const lowFirst = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
/** Another player: the habit to use against them, then their other habits. From the action at the table only. */
export function RivalRead({ plan, habits }: { plan: { key: string; title: string; stat: string; sure: Sure; plan: string } | null; habits: Read[] }) {
  const rest = habits.filter((r) => r.key !== plan?.key);
  if (!plan && !rest.length) return <p className="sat-small sat-muted">No habit stands out yet. More logged hands give more reads.</p>;
  return (
    <div className="felt-reads">
      {plan && (
        <div className="felt-read-focus">
          <h3 className="sat-h3">{plan.title}</h3>
          <span className="sat-small"><b>{SURE_WORD[plan.sure]}.</b> {plan.stat}.</span>
          <span>{plan.plan}</span>
        </div>
      )}
      {rest.map((r) => <span key={r.key} className="felt-read-row"><b className="sat-small">Also: {lowFirst(r.title)}</b><span className="sat-small sat-muted">{SURE_WORD[r.sure]}. {r.stat}.</span></span>)}
    </div>
  );
}
