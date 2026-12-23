import { Icon } from './ui';
import type { HandRef, Read, Trend } from '../report/reads';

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

function Hands({ hands, onHand }: { hands: HandRef[]; onHand?: (h: HandRef) => void }) {
  if (!hands.length || !onHand) return null;
  return (
    <span className="felt-read-hands">
      <span className="sat-small sat-muted">Biggest hands</span>
      {hands.slice(0, 3).map((h) => <button key={`${h.g ?? ''}${h.n}`} type="button" className="felt-read-hand" onClick={() => onHand(h)} aria-label={`Open hand ${h.n}`}>#{h.n}</button>)}
    </span>
  );
}

const TrendLine = ({ t }: { t: Trends[Read['key']] | undefined }) => (t
  ? <span className={`sat-small felt-read-trend is-${t.trend}`}>Last game {pct(t.now)}, before {pct(t.was)}: {TREND[t.trend]}</span> : null);

export function ReadList({ focus, leaks, strengths, onHand, trends }: { focus: Read | null; leaks: Read[]; strengths: Read[]; onHand?: (h: HandRef) => void; trends?: Trends }) {
  const rows = [...leaks, ...strengths];
  return (
    <div className="felt-reads">
      {focus && (
        <div className="felt-read-focus">
          <h3 className="sat-h3">Work on this first: {focus.title.charAt(0).toLowerCase() + focus.title.slice(1)}</h3>
          <span className="sat-small"><b>{SURE_WORD[focus.sure]}.</b> {focus.stat}.</span>
          <RateLine r={focus} />
          <span>{focus.advice}</span>
          <TrendLine t={trends?.[focus.key]} />
          <Hands hands={focus.hands} onHand={onHand} />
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
                <Hands hands={r.hands} onHand={onHand} />
              </span>
            </li>
          ))}
        </ul>
      )}
      {!focus && !rows.length && <p className="sat-small sat-muted">No pattern stands out yet. More logged hands give more reads.</p>}
    </div>
  );
}
