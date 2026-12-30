/* The pictures of School: the table before a decision, and the picture that comes with an answer. A beginner reads the
   seats, the bets and the price here first; the words repeat them in plain sentences (owner, 24 Dec 2026). */
import { Cards, PlayingCard } from '../components/ui';
import { bestHand } from '../lib/cards';
import type { Card } from '../types';
import { handClass, raiseSeats, seatsNow, tableOf, type Bar, type HandSpot, type Spot } from '../learn/spots';
import { madeText } from '../learn/drills';

const pct = (v: number) => (v > 0 && v < 0.01 ? `${(v * 100).toFixed(1)}%` : `${Math.round(v * 100)}%`);

/** The table from above, with you at the bottom: bets in front of the seats, the board and the pot in the middle. */
export function TablePic({ s }: { s: Omit<HandSpot, 'kind' | 'ask' | 'options' | 'hole'> }) {
  const all = seatsNow(s), me = all.findIndex((x) => x.pos === s.pos), n = all.length, pot = tableOf(s).pot;
  const say = all.filter((x) => x.pos !== s.pos).map((x) => `${x.pos} ${x.out ? 'folded' : x.bet ? `has ${x.bet} in` : x.act || 'is still to act'}`).join(', ');
  return (
    <div className="felt-learn-table felt-learn-spot" role="img" aria-label={`The table. You sit in the ${s.pos}. ${say}. ${pot} chips are in the pot.`}>
      {all.map((x, i) => {
        const a = ((90 + ((i - me + n) % n) * (360 / n)) * Math.PI) / 180, you = i === me;
        return (
          <div key={x.pos} className="felt-learn-at" data-you={you || undefined} data-out={x.out || undefined} style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}>
            <b>{you ? 'You' : x.pos}{x.pos === 'BTN' && <i className="felt-learn-d">D</i>}</b>
            {(x.bet > 0 || x.out || x.act === 'checks') && <span className="sat-num">{x.out ? 'fold' : x.bet > 0 ? <><i className="felt-learn-chip" />{x.bet}</> : 'check'}</span>}
          </div>
        );
      })}
      <div className="felt-learn-mid">
        {s.board && <Cards cards={s.board} size="sm" />}
        <span className="sat-num">Pot <b>{pot}</b></span>
      </div>
    </div>
  );
}

/** Piles of chips side by side, their heights in proportion. */
export function Piles({ of }: { of: [string, number][] }) {
  const top = Math.max(...of.map((x) => x[1]));
  return (
    <ul className="felt-learn-piles">
      {of.map(([label, n]) => (
        <li key={label}>
          <span className="felt-learn-pile" aria-hidden="true">{Array.from({ length: Math.max(1, Math.round((n / top) * 7)) }, (_, i) => <i key={i} />)}</span>
          <b className="sat-num">{n}</b><span className="sat-small sat-muted">{label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Bars({ of }: { of: Bar[] }) {
  return (
    <dl className="felt-learn-bars">
      {of.map((b) => <div key={b.label} data-tone={b.tone}><dt>{b.label}</dt><dd className="sat-num">{pct(b.v)}</dd><span aria-hidden="true"><i style={{ width: `${Math.max(1, b.v * 100)}%` }} /></span></div>)}
    </dl>
  );
}

/** The seats in the order of the first round of bets, with the ones that fit lit. */
function SeatRow({ on, you, text }: { on: string[]; you?: string; text: string }) {
  return (
    <div className="felt-learn-seatrow">
      <span>{text}</span>
      <ol>{['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'].map((p) => <li key={p} data-on={on.includes(p) || undefined}><b>{p}</b><span className="sat-small">{p === you ? 'you' : p === 'UTG' ? 'first' : p === 'BB' ? 'last' : ' '}</span></li>)}</ol>
    </div>
  );
}

/** The five cards that count. The cards that make the hand stand out from the others. */
function Made({ cards, who }: { cards: Card[]; who: string }) {
  const h = bestHand(cards);
  if (!h) return null;
  const times = (c: Card) => h.cards.filter((x) => x[0] === c[0]).length, groups = [1, 2, 3, 7].includes(h.category);
  const five = [...h.cards].sort((a, b) => (groups ? times(b) - times(a) : 0) || 'AKQJT98765432'.indexOf(a[0]) - 'AKQJT98765432'.indexOf(b[0]));
  return (
    <div className="felt-learn-set">
      <span>{who} {madeText(h)}</span>
      <span className="felt-cards">{five.map((c) => <span key={c} className="felt-learn-card" data-side={(groups && times(c) === 1) || undefined}><PlayingCard card={c} size="sm" /></span>)}</span>
    </div>
  );
}

/** The picture that comes with the answer. */
export function WhyPic({ s }: { s: Spot }) {
  if (s.kind === 'showdown') return <div className="felt-learn-pic"><Made who="Hand 1 has" cards={[...s.board, ...s.a]} /><Made who="Hand 2 has" cards={[...s.board, ...s.b]} /></div>;
  if (s.kind === 'better') return <div className="felt-learn-pic"><Bars of={[{ label: 'Hand 1 wins', v: s.share, tone: s.share > 0.5 ? 'good' : undefined }, { label: 'Hand 2 wins', v: 1 - s.share, tone: s.share < 0.5 ? 'good' : undefined }]} /></div>;
  if (s.kind === 'choice') {
    const cards = s.five ?? (s.hole && s.board && s.board.length >= 3 ? [...s.hole, ...s.board] : null);
    const made = cards && (s.five || bestHand(cards)!.category > 0) ? cards : null;
    if (!s.bars && !s.seats && !s.sum && !made) return null;
    return (
      <div className="felt-learn-pic">
        {made && <Made who={s.five ? 'The best hand is' : 'You have'} cards={made} />}
        {s.sum && <Piles of={s.sum} />}
        {s.bars && <Bars of={s.bars} />}
        {s.seats && <SeatRow on={s.seats} text={s.seats.length === 1 ? 'The seat at the table' : 'These seats'} />}
      </div>
    );
  }
  const t = tableOf(s), first = s.acts.length === 1 && s.acts[0].every((a) => a.endsWith(' folds')) && (s.seats ?? 6) === 6 && s.pos !== 'BB';
  const on = raiseSeats(handClass(s.hole)), raise = s.options.find((o) => o.g === 'green')?.do.startsWith('raises');
  // the chart is for a normal stack and no bounty: where the answer differs from it, it would mislead
  if (first && !s.stacks && !s.bounty && !!raise === on.includes(s.pos)) return <div className="felt-learn-pic"><SeatRow on={on} you={s.pos} text={on.length ? 'Raise this hand from the lit seats' : 'No seat raises this hand'} /></div>;
  const bars: Bar[] = t.toCall > 0 && !first ? [{ label: 'How often a call must win', v: t.toCall / (t.pot + t.toCall) }] : [];
  if (s.chance !== undefined) bars.push({ label: 'You hit on the next card', v: s.chance, tone: s.chance >= bars[0].v ? 'good' : 'bad' });
  if (!s.board && !bars.length) return null;
  return <div className="felt-learn-pic">{s.board && <Made who="You have" cards={[...s.hole, ...s.board]} />}{bars.length > 0 && <Bars of={bars} />}</div>;
}

export const Often = () => <>
  <Bars of={[
    { label: 'Two cards of one suit', v: 312 / 1326 }, { label: 'A pocket pair', v: 78 / 1326 }, { label: 'A-A', v: 6 / 1326 },
    { label: 'The flop pairs one of your cards', v: 0.324 }, { label: 'A pair becomes a set on the flop', v: 0.118 }, { label: 'Two of one suit: a flush draw on the flop', v: 0.109 },
    { label: 'A flush draw hits by the river', v: 0.35 }, { label: 'An open straight draw hits by the river', v: 0.315 }, { label: 'A gap in the middle hits by the river', v: 0.165 },
  ]} />
</>;
export const Sizes = () => <>
  {([['A third of the pot', 1 / 3], ['Half the pot', 1 / 2], ['Two thirds of the pot', 2 / 3], ['The full pot', 1], ['Twice the pot', 2]] as const).map(([t, b]) => (
    <div key={t} className="felt-learn-set felt-learn-size"><b>{t}</b><Bars of={[{ label: 'A bluff must work', v: b / (1 + b) }, { label: 'A call must win', v: b / (1 + 2 * b) }]} /></div>
  ))}
</>;
