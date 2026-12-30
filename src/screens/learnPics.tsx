/* The pictures of School: the table before a decision, and the picture that comes with an answer. A beginner reads the
   seats, the bets and the price here first; the words repeat them in plain sentences (owner, 24 Dec 2026). */
import { useLayoutEffect, useRef } from 'react';
import { Cards, Icon, NumericText, PlayingCard } from '../components/ui';
import { DRAWER, SPRING, calm, spring } from '../lib/motion';
import { bestHand } from '../lib/cards';
import type { Card } from '../types';
import { handClass, raiseSeats, seatsNow, tableOf, type Bar, type HandSpot, type Spot } from '../learn/spots';
import { madeText } from '../learn/drills';
import { WORDS, type Word } from '../learn/words';

const pct = (v: number) => (v > 0 && v < 0.01 ? `${(v * 100).toFixed(1)}%` : `${Math.round(v * 100)}%`);

type Table = Omit<HandSpot, 'kind' | 'ask' | 'options' | 'hole'>;
const placeOf = (i: number, me: number, n: number) => { const a = ((90 + ((i - me + n) % n) * (360 / n)) * Math.PI) / 180; return { x: 50 + 40 * Math.cos(a), y: 50 + 40 * Math.sin(a) }; };

/** The table from above, with you at the bottom: bets in front of the seats, the board and the pot in the middle. When the hand
    goes on, chips slide from the seat into the pot, a folded hand slides away and its seat dims, and new cards are dealt.
    `hot` lights the seats that act now. On the stage of a lesson the table also holds your cards (`hole`) and the face-down
    cards of the others, `show` turns the cards of one seat up, and `win` sends the pot to you. */
export function TablePic({ s, hot = [], stage, hole, show, win, names }: { s: Table; hot?: string[]; stage?: boolean; hole?: Card[]; show?: { pos: string; cards: Card[] }; win?: boolean; names?: Record<string, string> }) {
  const all = seatsNow(s), me = all.findIndex((x) => x.pos === s.pos), n = all.length, pot = tableOf(s).pot;
  const box = useRef<HTMLDivElement>(null), was = useRef({ all, pot, board: s.board?.length ?? 0, streets: s.acts.length, win });
  const say = all.filter((x) => x.pos !== s.pos).map((x) => `${x.pos} ${x.out ? 'folded' : x.bet ? `has ${x.bet} in` : x.act || 'is still to act'}`).join(', ');
  useLayoutEffect(() => {
    const old = was.current, el = box.current;
    was.current = { all, pot, board: s.board?.length ?? 0, streets: s.acts.length, win };
    // only a step forward plays; a step back shows the earlier table
    if (!el?.animate || calm() || pot < old.pot || s.acts.length < old.streets) return;
    const fly = (kind: 'chip' | 'card', i: number, k: number, back = false) => {
      const { x, y } = placeOf(i, me, n), f = document.createElement('i');
      f.className = `felt-learn-fly felt-learn-fly--${kind}`;
      f.style.left = `${x}%`; f.style.top = `${y}%`;
      el.appendChild(f);
      const dx = ((50 - x) / 100) * el.offsetWidth, dy = ((50 - y) / 100) * el.offsetHeight, far = kind === 'chip' ? 0.8 : 0.45;
      const a = f.animate({ transform: ['translate(0, 0)', `translate(${dx * far}px, ${dy * far}px)`], opacity: [1, 1, 0] }, { duration: back ? 380 : 300, direction: back ? 'reverse' : 'normal', delay: k * 50, easing: DRAWER, fill: 'both' });
      a.onfinish = a.oncancel = () => f.remove();
    };
    let k = 0;
    const street = s.acts.length > old.streets;
    // the pot goes to the winner, a few chips after each other
    if (win && !old.win) for (let c = 0; c < 5; c++) fly('chip', me, c, true);
    all.forEach((x, i) => {
      const b = old.all.find((o) => o.pos === x.pos);
      if (x.out && b && !b.out) fly('card', i, k++);
      else if (x.bet > (street ? 0 : b?.bet ?? 0)) fly('chip', i, k++);
    });
    [...el.querySelectorAll('.felt-learn-mid .felt-card')].slice(old.board).forEach((c, i) => spring(c, (p) => ({ opacity: Math.min(1, p), transform: `translateY(${-24 * (1 - p)}px)` }), SPRING.deal, { delay: i * 60 }));
  });
  return (
    <div ref={box} className="felt-learn-table felt-learn-spot" data-stage={stage || undefined} role="img" aria-label={names ? `The table, with ${pot} chips in the pot.` : `The table. You sit in the ${s.pos}. ${say}. ${pot} chips are in the pot.`}>
      {stage && all.map((x, i) => { const at = placeOf(i, me, n); return i !== me && !x.out && show?.pos !== x.pos && <span key={`b${x.pos}`} className="felt-stage-backs" style={{ left: `${at.x}%`, top: `${at.y}%` }}><i /><i /></span>; })}
      {all.map((x, i) => {
        const at = placeOf(i, me, n), you = i === me;
        return (
          <div key={x.pos} className="felt-learn-at" data-you={you || undefined} data-out={x.out || undefined} data-hot={hot.includes(x.pos) || undefined} data-win={(you && win) || undefined} style={{ left: `${at.x}%`, top: `${at.y}%` }}>
            <b>{you ? 'You' : names?.[x.pos] ?? x.pos}{x.pos === 'BTN' && !names && <i className="felt-learn-d">D</i>}</b>
            {(x.bet > 0 || x.out || x.act === 'checks') && <span className="sat-num">{x.out ? 'fold' : x.bet > 0 ? <><i className="felt-learn-chip" />{x.bet}</> : 'check'}</span>}
          </div>
        );
      })}
      {show && (() => { const p = placeOf(all.findIndex((x) => x.pos === show.pos), me, n); return <div key={show.pos} className="felt-stage-show" style={{ left: `${p.x}%`, top: `${p.y}%` }}><Cards cards={show.cards} size="sm" /></div>; })()}
      {stage && hole && <div className="felt-stage-hole"><Cards cards={hole} /></div>}
      <div className="felt-learn-mid">
        {s.board && <Cards cards={s.board} size="sm" board />}
        <span className="sat-num">Pot <b><NumericText value={pot} /></b></span>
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

/* ------------------------------- a picture for a poker word ------------------------------- */

const SEAT_WORDS: Record<string, string[]> = { SB: ['SB'], BB: ['BB'], BTN: ['BTN'], UTG: ['UTG'], HJ: ['HJ'], CO: ['CO'], Blinds: ['SB', 'BB'], 'In position': ['BTN'] };
/** The shared cards that a word means, out of the five. */
const BOARD_WORDS: Record<string, [number, number]> = { Board: [0, 5], Flop: [0, 3], Turn: [3, 4], River: [4, 5] };
const FIVE: Card[] = ['Kc', '7d', '2s', '9h', '4c'];
/** Example cards: your two, then the board. */
const CARD_WORDS: Record<string, [Card[], Card[]?]> = {
  'Pocket pair': [['8s', '8d']], Set: [['8s', '8d'], ['8h', 'Kc', '4s']], Trips: [['8s', 'Ad'], ['8h', '8d', 'Kc']], Straight: [['5s', '6d', '7c', '8h', '9s']], Flush: [['Ad', 'Jd', '8d', '5d', '3d']],
  'Full house': [['Ts', 'Th', 'Td', '6c', '6s']], Kicker: [['Ah', 'Kd'], ['As', '9c', '4d']], 'Top pair': [['Kh', 'Td'], ['Kc', '8d', '3s']], Overpair: [['Qs', 'Qh'], ['9c', '6d', '2s']],
  Draw: [['Ah', '7h'], ['Kh', '4h', '2s']], Gutshot: [['7s', '6d'], ['Th', '8c', '2s']], Overcard: [['9s', '9d'], ['Kc', '6h', '2d']], 'The nuts': [['As', '4s'], ['Ks', '9s', '2s']], Blocker: [['As', 'Kd']],
};
const PAIR_WORDS: Record<string, [string, Card[], string, Card[]]> = {
  Dominated: ['Weaker', ['Ac', '7d'], 'Better', ['As', 'Qh']], 'Suited, offsuit': ['Suited', ['Ah', '7h'], 'Offsuit', ['Ah', '7c']], 'Dry, wet': ['Dry', ['Kc', '7d', '2s'], 'Wet', ['Jh', 'Th', '8c']],
};
const ICON_WORDS: Record<string, string> = { Check: 'check', Fold: 'close', Muck: 'close', Raise: 'up', '3-bet': 'up', Squeeze: 'up', 'Check-raise': 'up', Showdown: 'eye', Bluff: 'dark', Tilt: 'flame', 'Bad beat': 'down', Cooler: 'down', Leak: 'down', Range: 'cards', Outs: 'cards', 'Dirty outs': 'cards', 'Calling station': 'person', 'Heads-up': 'users', 'Burn card': 'cards', VPIP: 'sigma', PFR: 'sigma', EV: 'sigma', MDF: 'sigma', SPR: 'sigma', Price: 'sigma', 'Semi-bluff': 'dark', 'Pot control': 'pause', 'Thin value': 'chip' };
/** What a poker word looks like at the table: the seat, the cards, or a sign. */
export function WordPic({ w }: { w: Word }) {
  const seats = SEAT_WORDS[w.w], board = BOARD_WORDS[w.w], cards = CARD_WORDS[w.w], pair = PAIR_WORDS[w.w];
  const set = (label: string, c: Card[]) => <div key={label} className="felt-learn-set">{label && <span className="sat-small sat-muted">{label}</span>}<Cards cards={c} board={label === 'Board' || undefined} /></div>;
  if (seats) return <div className="felt-learn-seatrow" aria-hidden="true"><ol>{['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'].map((p) => <li key={p} data-on={seats.includes(p) || undefined}><b>{p}</b></li>)}</ol></div>;
  if (board) return <span className="felt-cards felt-board" aria-hidden="true">{FIVE.map((c, i) => <span key={c} className="felt-learn-card" data-side={i < board[0] || i >= board[1] || undefined}><PlayingCard card={c} /></span>)}</span>;
  if (cards) return <div className="felt-learn-cards" aria-hidden="true">{set(cards[1] ? 'You' : '', cards[0])}{cards[1] && set('Board', cards[1])}</div>;
  if (pair) return <div className="felt-learn-cards" aria-hidden="true">{set(pair[0], pair[1])}{set(pair[2], pair[3])}</div>;
  const group = WORDS.find((g) => g.words.includes(w))?.group;
  return <span className="felt-learn-sign" aria-hidden="true"><Icon name={ICON_WORDS[w.w] ?? (group === 'A hand' || group === 'Hands' ? 'spade' : 'chip')} size={28} /></span>;
}
