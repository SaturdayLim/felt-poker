import { useState } from 'react';
import { useStore, usePlayerName } from '../store';
import { Caption, NumericText, Sheet, TabPill, WordButton, num, withUndo } from './ui';
import { PlayerName } from './players';
import { applyBombPot, chipsNow, likelyPot, offTableMoves, potSize, type BombPot, type PotEntry } from '../lib/bombPot';
import { playerStatus, positionSplit } from '../lib/calc';
import { units } from '../lib/format';
import type { Game, ID } from '../types';

const gap = (n: number) => ({ ['--sat-gap' as string]: `var(--sat-space-${n})` });
const names = (list: string[]) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);

/** The closing bomb pot: what each player puts in, and who wins it. Chips that already left the table as chip moves can be
    the pot. A closed game takes only those, because its final counts already stand. */
export function BombPotSheet({ g, onClose }: { g: Game; onClose: () => void }) {
  const st = useStore();
  const name = usePlayerName();
  const closed = g.status === 'closed';
  const loose = offTableMoves(g);
  const seats = [...g.playerIds].sort((a, b) => (g.seats[a] ?? 99) - (g.seats[b] ?? 99));
  const [likely] = useState(() => likelyPot(g).map((m) => m.id));
  const [moved, setMoved] = useState(closed || likely.length > 0);
  const [ticked, setTicked] = useState<ID[]>(likely);
  const [each, setEach] = useState('');
  const [own, setOwn] = useState<Record<ID, string>>({});
  const [won, setWon] = useState<ID[]>([]);
  const inGame = seats.filter((p) => playerStatus(g, p) !== 'out');
  const now = chipsNow(g);

  const text = (p: ID) => own[p] ?? each;
  const typed = inGame.map((p) => ({ p, v: text(p).trim() ? num(text(p)) : 0 }));
  const bad = !moved && typed.some((x) => x.v === null || x.v < 0);
  const entries: PotEntry[] = moved
    ? loose.filter((m) => ticked.includes(m.id)).map((m) => ({ from: m.from, amount: m.amount, moveId: m.id }))
    : typed.filter((x) => (x.v ?? 0) > 0).map((x) => ({ from: x.p, amount: x.v! }));
  // chips already off the table: any player can win them, also one with no chip move. In a new pot only a player who is in it
  const canWin = moved ? seats : entries.map((e) => e.from);
  const winners = won.filter((p) => canWin.includes(p));
  const total = potSize(entries);
  const payers = new Set(entries.map((e) => e.from)).size;
  const shares = positionSplit(g, total, winners);
  const ok = !bad && payers > 1 && winners.length > 0;
  const why = bad ? 'Use numbers only, for example 5.' : payers < 2 ? (moved ? 'Pick the chips of at least 2 players.' : 'Type the chips of at least 2 players.') : 'Pick who won the pot.';

  // what the winners hold before and after, worked out the same way as the save
  const after = ok ? (() => { const x = structuredClone(g); applyBombPot(x, entries, winners); return chipsNow(x).chips; })() : null;
  const save = () => {
    if (!ok) return;
    withUndo(`${names(winners.map(name))} ${winners.length > 1 ? 'split' : 'won'} the bomb pot: ${units(total)} chips.`, () => st.updateGame(g.id, (x) => applyBombPot(x, entries, winners)));
    onClose();
  };
  const flip = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);

  return (
    <Sheet open onClose={onClose} title="Bomb Pot">
      {!closed && loose.length > 0 && (
        <div className="sat-seg sat-seg--block" role="radiogroup" aria-label="Chips in the pot">
          <TabPill />
          <button type="button" role="radio" aria-checked={!moved} onClick={() => setMoved(false)}>New pot</button>
          <button type="button" role="radio" aria-checked={moved} onClick={() => setMoved(true)}>Off the table</button>
        </div>
      )}
      {moved ? (
        <div className="sat-stack" style={gap(2)}>
          <Caption tip="bombMoved">Chips already off the table</Caption>
          <div className="sat-cluster" style={gap(2)}>
            {loose.map((m) => <button key={m.id} type="button" className="sat-chip" aria-pressed={ticked.includes(m.id)} onClick={() => setTicked(flip(ticked, m.id))}>{name(m.from)} <span className="sat-num">{units(m.amount)}</span></button>)}
          </div>
        </div>
      ) : (
        <>
          <div className="sat-field">
            <label htmlFor="bp-each">Chips from each player</label>
            <input id="bp-each" className="sat-input sat-num" inputMode="decimal" placeholder="0" value={each} onChange={(e) => { setEach(e.target.value); setOwn({}); }} />
          </div>
          <div className="sat-stack" style={gap(1)}>
            <Caption tip="bombPot">Chips in the pot</Caption>
            <div className="felt-bomb-rows">
              {inGame.map((p) => {
                const v = typed.find((x) => x.p === p)!.v, has = now.exact ? Math.round(now.chips[p]) : null;
                return (
                  <label key={p} className="felt-bomb-row">
                    <span className="felt-row-main"><span className="felt-row-title">{name(p)}</span>
                      {has !== null && <span className={`sat-small ${v !== null && v > has ? 'felt-warn-text' : 'sat-muted'}`}>{v !== null && v > has ? 'More than the stack of ' : 'Stack '}<span className="sat-num">{units(has)}</span></span>}</span>
                    <input className="sat-input sat-num" inputMode="decimal" placeholder="0" aria-label={`Chips from ${name(p)}`} aria-invalid={v === null} value={text(p)} onChange={(e) => setOwn({ ...own, [p]: e.target.value })} />
                  </label>
                );
              })}
            </div>
          </div>
        </>
      )}
      <div className="sat-split"><Caption q="chips">Pot</Caption><b className="sat-kpi" style={{ fontSize: '1.75rem' }}><NumericText value={units(total)} /></b></div>
      <div className="sat-stack" style={gap(2)}>
        <Caption tip="bombWinner">Won by</Caption>
        <div className="sat-cluster" style={gap(2)}>
          {canWin.length ? canWin.map((p) => <button key={p} type="button" className="sat-chip" aria-pressed={winners.includes(p)} onClick={() => setWon(flip(winners, p))}>{name(p)}</button>)
            : <span className="sat-small sat-muted">The players in the pot show here.</span>}
        </div>
      </div>
      {after && (now.exact || closed) && (
        <div className="sat-stack" style={gap(1)} aria-live="polite">
          {winners.map((p) => (
            <div key={p} className="sat-split sat-small">
              <span>{name(p)} gets <span className="sat-num">{units(shares[p])}</span></span>
              {after[p] === now.chips[p] && moved
                ? <span className="felt-warn-text">Count stays at <span className="sat-num">{units(after[p])}</span></span>
                : <span className="sat-muted">{closed ? 'Final count' : 'Stack'} <span className="sat-num">{units(now.chips[p])}</span> to <b className="sat-num">{units(after[p])}</b></span>}
            </div>
          ))}
          {moved && winners.some((p) => after[p] === now.chips[p]) && <p className="sat-small sat-muted">The counts of this game are not short by the pot, so the winner's count does not change.</p>}
        </div>
      )}
      <WordButton word="Saved" ready={ok} className="sat-btn sat-btn--primary sat-btn--lg sat-btn--block" aria-disabled={!ok} data-why={why} run={save}>Save pot</WordButton>
    </Sheet>
  );
}

/** A bomb pot in the hand list: one dashed row for the whole pot. */
export function BombPotRow({ b, onRemove }: { b: BombPot; onRemove?: (e: React.MouseEvent<HTMLButtonElement>) => void }) {
  return (
    <div className="felt-move">
      <div className="sat-split" style={{ flexWrap: 'nowrap' }}>
        <span className="felt-ellipsis"><span className="sat-badge">Bomb pot</span> {b.won.map((w, i) => <span key={w.playerId}>{i ? ' and ' : ''}<b><PlayerName id={w.playerId} /></b></span>)} {b.won.length > 1 ? 'split' : 'won'}</span>
        <span className="sat-num" style={{ fontWeight: 600 }}>{units(b.total)}</span>
      </div>
      <div className="sat-split" style={{ flexWrap: 'nowrap' }}>
        <span className="sat-small sat-muted">{b.in.map((x, i) => <span key={x.playerId}>{i ? ', ' : ''}<PlayerName id={x.playerId} /> <span className="sat-num">{units(x.amount)}</span></span>)}</span>
        {onRemove && <button className="sat-btn sat-btn--ghost sat-btn--sm" onClick={onRemove}>Remove</button>}
      </div>
    </div>
  );
}
