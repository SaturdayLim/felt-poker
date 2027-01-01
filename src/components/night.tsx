/* Finish time and break: the two buttons of the host, the line on the players' phones and the mark on the Table. */
import { useRef, useState } from 'react';
import { useStore } from '../store';
import { Disclose, Help, Icon, Sheet, WordButton, toast, useTick } from './ui';
import { playerStatus } from '../lib/calc';
import { duration, timeLabel } from '../lib/format';
import { clockValue, finishLabel, firstFinish, leftLabel, nextAt, onBreak, SOON_MS, toggleBreak } from '../lib/night';
import type { Game } from '../types';

/** What the night shows next to the hands. Both parts are left out when they are not set. */
export interface Night { endBy?: number; breakAt?: number }
export const nightOf = (g: Game): Night => (g.status === 'live' ? { endBy: g.endBy, breakAt: onBreak(g).length ? g.breakAt : undefined } : {});
const soon = (endBy: number) => endBy - Date.now() <= SOON_MS;

/** Game page: set the finish time, start or end a break. */
export function NightRow({ g }: { g: Game }) {
  const updateGame = useStore((s) => s.updateGame);
  const [open, setOpen] = useState(false);
  useTick(20000);
  const paused = onBreak(g).length > 0;
  const can = paused || g.playerIds.some((p) => playerStatus(g, p) === 'playing');
  const press = () => {
    if (!can) return;
    updateGame(g.id, (x) => toggleBreak(x));
    toast(paused ? 'Break over. The clocks run again.' : 'Break. The clocks of all players are paused.');
  };
  return (
    <div className="felt-night">
      <button type="button" className="sat-btn" data-soon={g.endBy !== undefined && soon(g.endBy) ? true : undefined} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Icon name="clock" size={18} />
        {g.endBy === undefined ? 'Finish time' : <span className="felt-night-two"><span>Finish <span className="sat-num">{timeLabel(g.endBy)}</span></span><span className="sat-num">{leftLabel(g.endBy)}</span></span>}
      </button>
      <button type="button" className={`sat-btn ${paused ? 'sat-btn--primary' : ''}`} aria-disabled={!can} data-why="Nobody is playing. Turn a player green first." onClick={press}>
        <Icon name={paused ? 'play' : 'pause'} size={18} />
        {paused ? <span className="felt-night-two"><span>End Break</span><span className="sat-num">{duration(Date.now() - g.breakAt!)}</span></span> : 'Break'}
      </button>
      {open && <FinishSheet g={g} onClose={() => setOpen(false)} />}
    </div>
  );
}

function FinishSheet({ g, onClose }: { g: Game; onClose: () => void }) {
  const updateGame = useStore((s) => s.updateGame);
  const leave = useRef<((after?: () => void) => void) | null>(null);
  const [v, setV] = useState(() => clockValue(g.endBy ?? firstFinish()));
  useTick(20000);
  // the saved time stays itself when the field was not changed: 1 AM stays tonight's 1 AM at 1:20
  const at = g.endBy !== undefined && v === clockValue(g.endBy) ? g.endBy : nextAt(v);
  const set = (t: number | undefined) => { updateGame(g.id, (x) => { if (t === undefined) delete x.endBy; else x.endBy = t; }); if (leave.current) leave.current(); else onClose(); };
  return (
    <Sheet open onClose={onClose} dismissRef={leave} title="Finish Time"
      action={<WordButton word="Saved" ready={at !== null} aria-disabled={at === null} data-why="Pick a time first." className="sat-btn sat-btn--primary sat-btn--sm" run={() => { if (at !== null) set(at); }}>Save</WordButton>}>
      <div className="sat-field">
        <label htmlFor="ng-t">The night ends at <Help k="finishTime" /></label>
        <input id="ng-t" type="time" className="sat-input sat-num" value={v} onChange={(e) => setV(e.target.value)} />
      </div>
      <p className="sat-small sat-muted" aria-live="polite">{at === null ? 'No time picked' : <span className="sat-num">{leftLabel(at)}</span>}</p>
      {g.endBy !== undefined && <button type="button" className="sat-btn sat-btn--ghost sat-btn--block" onClick={() => set(undefined)}>Remove finish time</button>}
    </Sheet>
  );
}

/** Player view: one quiet line under the header, closed while there is nothing to say. */
export function NightLine({ endBy, breakAt }: Night) {
  useTick(20000);
  const has = endBy !== undefined || breakAt !== undefined;
  // the last words stay in the line while it closes
  const kept = useRef<Night>({});
  if (has) kept.current = { endBy, breakAt };
  const n = kept.current;
  return (
    <Disclose open={has}>
      <div className="felt-nightline" role="status">
        {n.breakAt !== undefined && <span><Icon name="pause" size={16} /> Break, <span className="sat-num">{duration(Date.now() - n.breakAt)}</span></span>}
        {n.endBy !== undefined && <span data-soon={soon(n.endBy) ? true : undefined}><Icon name="clock" size={16} /> Finish <span className="sat-num">{finishLabel(n.endBy)}</span></span>}
      </div>
    </Disclose>
  );
}

/** Table: a pill beside Live. A break takes the place of the finish time while it lasts. */
export function NightPill({ endBy, breakAt }: Night) {
  useTick(20000);
  if (endBy === undefined && breakAt === undefined) return null;
  return breakAt !== undefined
    ? <span key="b" className="tfp-night"><Icon name="pause" size={16} /> Break <span className="sat-num">{duration(Date.now() - breakAt)}</span></span>
    : <span key="f" className="tfp-night" data-soon={soon(endBy!) ? true : undefined}><Icon name="clock" size={16} /> <span className="sat-num">{timeLabel(endBy!)}</span><span className="tfp-night-left sat-num">{leftLabel(endBy!)}</span></span>;
}
