/* Endless practice: new hands dealt at random, in the same form as a lesson question. The gameplay critique grades the open
   and the price drills, and the cards decide the showdowns. A close or disputed hand is dealt again, so each answer is clear. */
import { DECK, SUITS, SUIT_NAME, bestHand, cardText } from '../lib/cards';
import type { Card } from '../types';
import { critiqueOf, edgeOf, handClass, openFrom, tableOf, type BetterSpot, type ChoiceSpot, type HandSpot, type OpenFrom, type ShowdownSpot, type Spot } from './spots';

export type DrillId = 'open' | 'price' | 'showdown' | 'better' | 'odds' | 'name' | 'nuts' | 'pot';
/** `at`: the section of School that holds it. */
export const DRILLS: { id: DrillId; at: 'practice' | 'exercises'; title: string; sub: string }[] = [
  { id: 'open', at: 'practice', title: 'Raise or fold', sub: 'Your seat and two cards' },
  { id: 'price', at: 'practice', title: 'Call or fold', sub: 'A draw and a price' },
  { id: 'showdown', at: 'practice', title: 'Which hand wins', sub: 'Close hands on a full board' },
  { id: 'better', at: 'practice', title: 'Which hand is better', sub: 'Two hands, and cards still to come' },
  { id: 'odds', at: 'practice', title: 'Odds quiz', sub: 'Chances, prices, bluffs and EV' },
  { id: 'name', at: 'exercises', title: 'Name your hand', sub: 'New cards, no end' },
  { id: 'nuts', at: 'exercises', title: 'Best possible hand', sub: 'What can this board give?' },
  { id: 'pot', at: 'exercises', title: 'Count the pot', sub: 'Follow the bets' },
];
/** The questions of the odds quiz by kind, each with the lesson that explains it and how often it comes. */
export const ODDS = { next: ['price', 4], river: ['twofour', 4], call: ['price', 4], bluff: ['foldmath', 3], odds: ['chance', 2], ev: ['average', 3] } as const satisfies Record<string, readonly [string, number]>;
export type OddsKind = keyof typeof ODDS;
const ODDS_ALL = Object.keys(ODDS) as OddsKind[];
/** The lesson that explains each practice. The odds quiz has one for each kind of question. */
export const DRILL_LESSON: Record<Exclude<DrillId, 'odds'>, string> = { open: 'starting', price: 'price', showdown: 'hands', better: 'matchups', name: 'made', nuts: 'board', pot: 'streets' };
/** The practice that repeats a lesson with new cards. */
export const DRILL_FOR: Record<string, DrillId> = {
  hands: 'showdown', names: 'name', starting: 'open', position: 'open', board: 'nuts', chance: 'odds', price: 'price', twofour: 'odds', matchups: 'better', foldmath: 'odds', average: 'odds', second: 'pot', made: 'name', mental: 'pot',
};
/** The practice that a section quiz offers at its end. */
export const TOPIC_DRILL: Record<string, DrillId> = { rules: 'showdown', basic: 'open', math: 'odds' };
type Rnd = () => number;
const pick = <T,>(xs: readonly T[], r: Rnd) => xs[Math.floor(r() * xs.length)];
function deal(n: number, r: Rnd): Card[] {
  const d = [...DECK];
  for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (d.length - i)); [d[i], d[j]] = [d[j], d[i]]; }
  return d.slice(0, n);
}

const PRE = ['UTG', 'HJ', 'CO', 'BTN', 'SB'];
const FROM: Record<Exclude<OpenFrom, 'fold'>, string[]> = { early: PRE, middle: PRE.slice(1), late: PRE.slice(2) };
const WHERE: Record<OpenFrom, string> = {
  early: 'This hand is strong enough to raise from every seat, even when all the other players act after you.',
  middle: 'You can raise this hand from every seat except the first one (UTG), because 5 players still act after you there.',
  late: 'You can raise this hand from the CO, the BTN or the SB, because few players are left to act after you there. From UTG and the HJ you should fold it.',
  fold: 'This hand is too weak to raise from any seat, and so are most of the hands that you get.',
};
function openDrill(r: Rnd): HandSpot | null {
  const hole = deal(2, r) as [Card, Card], pos = pick(PRE, r), from = openFrom(handClass(hole));
  // most deals are clear folds: keep one in three of them
  if (from === 'fold' && r() > 0.33) return null;
  const opens = from !== 'fold' && FROM[from].includes(pos);
  const s: HandSpot = { kind: 'hand', ask: pos === 'UTG' ? 'You are first to act. What do you do?' : 'All players before you fold. What do you do?', pos, hole, acts: [PRE.slice(0, PRE.indexOf(pos)).map((p) => `${p} folds`)], options: [] };
  const up = critiqueOf(s, 'raises to 6').g, down = critiqueOf(s, 'folds').g;
  if (!up || !down || (up === 'green') !== opens || (down === 'green') === opens) return null;
  const why = edgeOf(handClass(hole)) ? 'This hand is good enough to raise from every seat, but it is close from the first one (UTG), so you can also fold it there.' : WHERE[from];
  return { ...s, options: [{ do: 'raises to 6', g: up, why }, { do: 'folds', g: down, why }] };
}

const pct = (v: number) => `${Math.round(v * 100)}%`;
/** `want`: the answer to deal for. Most random draws are folds, so the two answers take turns by a coin. */
function priceDrill(r: Rnd, want: boolean): (HandSpot & { outs: number; parts: string }) | null {
  const turn = r() < 0.4, cards = deal(turn ? 6 : 5, r), hole = cards.slice(0, 2) as [Card, Card], board = cards.slice(2);
  // two cards that a player would call a raise with
  if (openFrom(handClass(hole)) === 'fold') return null;
  // no pair of your own, no pair on the board: the draw is the whole hand
  if (new Set(cards.map((c) => c[0])).size !== cards.length) return null;
  const seen = new Set(cards), helps = DECK.filter((c) => {
    if (seen.has(c)) return false;
    const now = bestHand([...cards, c])!.category;
    // the board alone must not make the hand
    return now >= 4 && (board.length < 4 || now > bestHand([...board, c])!.category);
  });
  const outs = helps.length;
  if ((bestHand(cards)?.category ?? 0) >= 4 || outs < 4) return null;
  // a draw with one suit three times on the board, or a board that leaves a straight with one card, can hit and still lose: skip
  if (['s', 'h', 'd', 'c'].some((x) => board.filter((c) => c[1] === x).length >= 3)) return null;
  const pot = 15, bet = pick(want ? [2, 3, 4, 5, 8] : [5, 8, 10, 15, 20], r);
  const s: HandSpot = { kind: 'hand', ask: `The CO bets ${bet} into a pot of ${pot}. What do you do?`, pos: 'BTN', hole, board,
    acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ...(turn ? [['CO checks', 'BTN checks']] : []), [`CO bets ${bet}`]], options: [] };
  const t = tableOf(s), need = t.toCall / (t.pot + t.toCall), chance = outs / (52 - cards.length);
  if (Math.abs(chance - need) < 0.03 || chance > need !== want) return null;
  const call = critiqueOf(s, 'calls').g, fold = critiqueOf(s, 'folds').g;
  if (!call || !fold || (call === 'green') !== chance > need || (fold === 'green') === chance > need) return null;
  // name the outs: the cards of the flush suit, then the other cards that make a straight
  const suit = (['s', 'h', 'd', 'c'] as const).find((x) => cards.filter((c) => c[1] === x).length === 4);
  const flush = suit ? helps.filter((c) => c[1] === suit).length : 0, line = outs - flush;
  const parts = [flush ? `${flush} ${SUIT_NAME[suit!].toLowerCase()} make a flush` : '', line ? `${line} ${flush ? 'other ' : ''}${line === 1 ? 'card makes' : 'cards make'} a straight` : ''].filter(Boolean).join(' and ');
  const why = `${parts}. ${outs} outs give you about ${pct(chance)} on the next card. You pay ${t.toCall} into a pot that becomes ${t.pot + t.toCall}, so you need to win ${pct(need)} of the time, and that is ${want ? 'less than you have. You can call.' : 'more than you have, so you should fold.'}`;
  return { ...s, chance, outs, parts, options: [{ do: 'calls', g: call, why }, { do: 'folds', g: fold, why }] };
}

/* ------------------------------- two hands ------------------------------- */

const NAMES: Record<number, string> = { 14: 'ace', 13: 'king', 12: 'queen', 11: 'jack' };
const one = (v: number) => NAMES[v] ?? String(v), many = (v: number) => `${one(v)}s`, a1 = (v: number) => `${v === 14 || v === 8 ? 'an' : 'a'} ${one(v)}`;
/** The five values that decide a score, most important first (a pair of kings with A-9-7: 13, 14, 9, 7). */
const keys = (score: number) => Array.from({ length: 5 }, (_, i) => Math.floor(score / 16 ** (4 - i)) % 16);
/** A made hand in words: "a pair of kings", "two pair, kings and 7s". */
export function madeText(h: { score: number; category: number }): string {
  const k = keys(h.score), c = h.category;
  return c === 0 ? `only a high card, ${a1(k[0])}` : c === 1 ? `a pair of ${many(k[0])}` : c === 2 ? `two pair, ${many(k[0])} and ${many(k[1])}` : c === 3 ? `three ${many(k[0])}`
    : c === 4 ? `a straight up to the ${one(k[0])}` : c === 5 ? `a flush, ${one(k[0])} high` : c === 6 ? `a full house, ${many(k[0])} with ${many(k[1])}` : c === 7 ? `four ${many(k[0])}` : `a straight flush up to the ${one(k[0])}`;
}
/** Only close hands: the same kind of hand on both sides, a split, or two strong hands of different kinds. */
function showdownDrill(r: Rnd, want: number): ShowdownSpot | null {
  const c = deal(9, r), board = c.slice(0, 5), a = c.slice(5, 7) as [Card, Card], b = c.slice(7) as [Card, Card];
  const x = bestHand([...board, ...a])!, y = bestHand([...board, ...b])!, p = keys(x.score), q = keys(y.score);
  const kind = x.score === y.score ? 'split' : x.category === y.category ? 'same' : 'other';
  if (kind !== (want < 0.15 ? 'split' : want < 0.65 ? 'same' : 'other')) return null;
  if (kind === 'other' ? Math.min(x.category, y.category) < 2 || Math.abs(x.category - y.category) > 2 : x.category < 1) return null;
  if (kind === 'same' && x.category < 4 && p[0] !== q[0]) return null;
  const at = p.findIndex((v, i) => v !== q[i]), win = x.score > y.score ? 1 : 2;
  const why = kind === 'split' ? `Both players have ${madeText(x)}, with the same five values, so they split the pot.`
    : kind === 'other' ? `Hand 1 has ${madeText(x)} and Hand 2 has ${madeText(y)}. ${KIND[Math.max(x.category, y.category)]} beats ${KIND[Math.min(x.category, y.category)].toLowerCase()}, so Hand ${win} wins.`
    : x.category === 4 || x.category === 8 ? `Both players have a straight, but Hand ${win} wins because it goes up to the ${one(Math.max(p[0], q[0]))} and the other one stops at the ${one(Math.min(p[0], q[0]))}.`
    : `Both players have ${KIND[x.category].toLowerCase()}, so you compare the cards from the top until one is different. Hand 1 has ${a1(p[at])} there and Hand 2 has ${a1(q[at])}, so Hand ${win} wins.`;
  return { kind: 'showdown', ask: 'Which hand wins?', board, a, b, why };
}
const KIND = ['A high card', 'A pair', 'Two pair', 'Three of a kind', 'A straight', 'A flush', 'A full house', 'Four of a kind', 'A straight flush'];

/** The part of the pot that hand `a` wins on average. Every run-out from the flop or the turn, a sample before the flop. */
export function shareOf(a: Card[], b: Card[], board: Card[], r: Rnd = Math.random): number {
  const seen = new Set([...a, ...b, ...board]), deck = DECK.filter((c) => !seen.has(c));
  let sum = 0, n = 0;
  const run = (more: Card[]) => { const x = bestHand([...board, ...more, ...a])!.score, y = bestHand([...board, ...more, ...b])!.score; sum += x > y ? 1 : x === y ? 0.5 : 0; n++; };
  if (board.length === 4) for (const c of deck) run([c]);
  else if (board.length === 3) for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) run([deck[i], deck[j]]);
  else for (let k = 0; k < 400; k++) {
    for (let i = 0; i < 5; i++) { const j = i + Math.floor(r() * (deck.length - i)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    run(deck.slice(0, 5));
  }
  return sum / n;
}
/** Rounded to 5, because a player needs the size of the chance and not its last digit. */
const near = (v: number) => `${Math.round(v * 20) * 5}%`;
function betterDrill(r: Rnd, want: number): BetterSpot | null {
  const n = want < 0.3 ? 0 : want < 0.65 ? 3 : 4, c = deal(4 + n, r), a = c.slice(0, 2) as [Card, Card], b = c.slice(2, 4) as [Card, Card], board = c.slice(4);
  const v = (h: Card[]) => h.map((x) => '23456789TJQKA'.indexOf(x[0]) + 2).sort((p, q) => q - p), p = v(a), q = v(b);
  // hands that a player would hold
  if ([a, b].some((h) => openFrom(handClass(h)) === 'fold')) return null;
  if (p.join() === q.join()) return null;
  const x = n ? bestHand([...board, ...a])! : null, y = n ? bestHand([...board, ...b])! : null;
  if (x && y && (Math.max(x.category, y.category) > 3 || Math.max(x.category, y.category) < 1)) return null;
  const share = shareOf(a, b, board, r), top = Math.max(share, 1 - share);
  if (top < (n ? 0.57 : 0.6) || top > 0.88) return null;
  const fav = share > 0.5 ? 1 : 2, dog = 3 - fav, f = fav === 1 ? p : q, d = fav === 1 ? q : p;
  let why: string;
  if (x && y) {
    const lead = x.score === y.score ? 0 : x.score > y.score ? 1 : 2;
    if (!lead) return null;
    const has = madeText(lead === 1 ? x : y);
    why = lead === fav ? `Hand ${fav} is ahead now with ${has}, and wins about ${near(top)} of the time, because Hand ${dog} needs help from the next ${n === 3 ? 'two cards' : 'card'}.`
      : `Hand ${lead} is ahead now with ${has}, but many cards help Hand ${fav}, so it wins about ${near(top)} of the time.`;
  } else {
    const pairF = f[0] === f[1], pairD = d[0] === d[1], shared = f.find((z) => d.includes(z));
    const because = pairF && pairD ? 'The higher pair is far ahead, because the lower one needs a third card.' : pairF ? 'A pair is ahead until the other hand improves.' : pairD ? null
      : shared ? `Both hands hold ${a1(shared)}, so the other card decides.` : f[0] > d[0] ? 'The highest card wins when no hand improves.' : null;
    if (!because) return null;
    why = `${because} Hand ${fav} wins about ${near(top)} of the time.`;
  }
  return { kind: 'better', ask: n ? 'Cards are still to come. Which hand wins more often?' : 'Before the flop: which hand wins more often?', board, a, b, share, why };
}

/* ------------------------------- odds quiz ------------------------------- */

/** Number answers, lowest first, so the place of an answer says nothing. Null when two of them look the same. */
function numbers(right: number, wrong: [number, string][], why: string, show: (v: number) => string): ChoiceSpot['options'] | null {
  const all = [{ v: right, right: true, why }, ...wrong.map(([v, w]) => ({ v, right: false, why: w }))].sort((a, b) => a.v - b.v);
  const labels = all.map((x) => show(x.v));
  if (new Set(labels).size !== labels.length) return null;
  return all.map((x, i) => ({ label: labels[i], ...(x.right ? { right: true } : {}), why: x.why }));
}
function oddsDrill(r: Rnd, kind: OddsKind): ChoiceSpot | null {
  const make = (q: Omit<ChoiceSpot, 'kind' | 'options'>, options: ChoiceSpot['options'] | null): ChoiceSpot | null => options && { kind: 'choice', ...q, options };
  const pot = pick([10, 12, 15, 20, 24, 30, 40, 60], r), bet = Math.round(pot * pick([1 / 4, 1 / 3, 1 / 2, 2 / 3, 1], r));
  if (kind === 'next' || kind === 'river') {
    const s = priceDrill(r, r() < 0.5);
    if (!s || (kind === 'river' && s.board!.length !== 3)) return null;
    const hit = s.chance!, two = 1 - ((47 - s.outs) * (46 - s.outs)) / (47 * 46), outs = `${s.parts}. That makes ${s.outs} outs.`;
    if (kind === 'next') return make({ ask: 'You have a draw. How often does the next card complete it?', hole: s.hole, board: s.board, bars: [{ label: 'You hit', v: hit, tone: 'good' }, { label: 'You miss', v: 1 - hit }] },
      numbers(hit, [[hit / 2, `${outs} You get about 2% for each out, so this is only half of it.`], [Math.min(0.9, hit * 2), `${outs} ${s.board!.length === 3 ? 'This is about your chance with two cards to come, but the question is about the next card only.' : 'Only one card is still to come, so you get about 2% for each out.'}`]], `${outs} Multiply them by 2 and you get about ${s.outs * 2}%.`, (v) => `About ${pct(v)}`));
    return make({ ask: 'You have a draw on the flop, and all chips are in. How often do you hit by the river?', hole: s.hole, board: s.board, bars: [{ label: 'You hit', v: two, tone: 'good' }, { label: 'You miss', v: 1 - two }] },
      numbers(two, [[hit, `${outs} This is your chance for one card, but you will see two.`], [Math.min(0.95, two + 0.25), `${outs} Multiply them by 4 and you get about ${s.outs * 4}%, so this is too high.`]], `${outs} With two cards to come you multiply them by 4, which gives about ${s.outs * 4}%. The exact figure is ${pct(two)}.`, (v) => `About ${pct(v)}`));
  }
  if (kind === 'call') {
    const need = bet / (pot + 2 * bet);
    return make({ ask: `The pot is ${pot}, and a player bets ${bet}. How often must a call win to pay for itself?`, chips: { pot, bet, call: true }, bars: [{ label: 'You must win', v: need, tone: 'good' }] },
      numbers(need, [[bet / pot, `You divided ${bet} by the ${pot} chips in the pot. Add the bet and your own call to the pot first.`], [bet / (pot + bet), `You left out your own call, which makes the pot ${pot + 2 * bet}.`]], `The pot after your call is ${pot} + ${bet} + ${bet} = ${pot + 2 * bet}. ${bet} / ${pot + 2 * bet} = ${pct(need)}.`, (v) => `${pct(v)} of the time`));
  }
  if (kind === 'bluff') {
    const need = bet / (pot + bet);
    return make({ ask: `The pot is ${pot}, and you bluff ${bet}. How often must all other players fold, to pay for the bluff?`, chips: { pot, bet }, bars: [{ label: 'They must fold', v: need, tone: 'good' }] },
      numbers(need, [[bet / pot, `You divided by the pot as it was before your bet. Add your ${bet} first.`], [bet / (pot + 2 * bet), 'This is the figure for the player who calls you.']], `You risk ${bet} to win ${pot}. ${bet} / (${pot} + ${bet}) = ${pct(need)}.`, (v) => `${pct(v)} of the time`));
  }
  if (kind === 'odds') {
    const n = pick([2, 3, 4, 5, 6, 7, 9], r), v = 1 / (n + 1);
    return make({ ask: `The odds are ${n} to 1 against you. How often do you win?`, bars: [{ label: 'You win', v, tone: 'good' }, { label: 'You lose', v: 1 - v }] },
      numbers(v, [[1 / n, `You have to add both numbers first, and ${n} + 1 = ${n + 1}.`], [n / (n + 1), 'This is how often you lose.']], `You lose ${n} times for each time that you win, so you win 1 in ${n + 1}, or ${pct(v)}.`, pct));
  }
  const p = pick([20, 25, 30, 40, 50], r), win = pick([20, 30, 40, 60, 80], r), cost = pick([10, 20], r), up = (p * win) / 100, down = ((100 - p) * cost) / 100, ev = up - down;
  if (!Number.isInteger(up) || !Number.isInteger(down) || cost > win) return null;
  const sign = (x: number) => (x > 0 ? `+${x} chips` : x < 0 ? `-${-x} chips` : '0 chips');
  return make({ ask: `A call costs ${cost} and can win ${win}. You win ${p}% of the time. What is the EV of the call?`, bars: [{ label: 'You win', v: p / 100, tone: 'good' }, { label: 'You lose', v: 1 - p / 100, tone: 'bad' }] },
    numbers(ev, [[up, `You counted only the times that you win. You still have to take away ${100 - p}% x ${cost} = ${down}.`], [-down, `You counted only the times that you lose. You still have to add ${p}% x ${win} = ${up}.`]], `${p}% x ${win} = ${up}, minus ${100 - p}% x ${cost} = ${down}. The EV is ${sign(ev)}, so ${ev > 0 ? 'a call is right' : ev < 0 ? 'a fold is right' : 'a call and a fold are equal'}.`, sign));
}

/* ------------------------------- exercises ------------------------------- */

/** The names of a hand after the flop, weakest first, with what each one means. */
const HAND_NAMES: [string, string][] = [
  ['Nothing yet', 'You have no pair, and you need more than one card for a straight or a flush.'],
  ['A straight draw', 'You need one more card to have five in a row.'],
  ['A flush draw', 'You have four cards of one suit and need one more for a flush.'],
  ['A pair below the top card', 'You have a pair, but there is a higher card on the board.'],
  ['Top pair', 'One of your cards pairs the highest card on the board.'],
  ['An overpair', 'Your own two cards are a pair that is higher than all the cards on the board.'],
  ['Two pair', 'Each of your two cards pairs a card on the board.'],
  ['Trips', 'There is a pair on the board, and you hold the third one.'],
  ['A set', 'You hold a pair, and the third one is on the board.'],
  ['A straight', 'You have five cards in a row.'],
  ['A flush', 'You have five cards of one suit.'],
  ['A full house', 'You have three of a kind and a pair as well.'],
];
/** The place in HAND_NAMES, or -1 for a hand with two fair names (a pair with a draw, two pair from the board). */
export function nameAt(hole: Card[], board: Card[]): number {
  const all = [...hole, ...board], h = bestHand(all)!, val = (c: Card) => '23456789TJQKA'.indexOf(c[0]);
  const on = board.map(val), [x, y] = hole.map(val), top = Math.max(...on), pocket = x === y, paired = new Set(on).size < on.length;
  if (h.category >= 7) return -1;
  if (h.category >= 4) {
    // the board must need your cards
    if (board.length === 5 && bestHand(board)!.score === h.score) return -1;
    return h.category + 5;
  }
  const seen = new Set(all), next = board.length === 5 ? [] : DECK.filter((c) => !seen.has(c) && bestHand([...all, c])!.category >= 4 && bestHand([...all, c])!.category <= 5);
  const suited = SUITS.some((s) => all.filter((c) => c[1] === s).length === 4);
  if (h.category === 0) {
    if (!next.length) return 0;
    const line = next.some((c) => bestHand([...all, c])!.category === 4);
    // the draw must be yours, and only one kind
    if (board.length === 4 && (SUITS.some((s) => board.filter((c) => c[1] === s).length === 4) || next.some((c) => bestHand([...board, c])!.category >= 4))) return -1;
    return suited && line ? -1 : suited ? 2 : 1;
  }
  if (next.length) return -1;
  if (h.category === 3) return pocket && on.includes(x) ? 8 : !pocket && paired && (on.filter((v) => v === x).length === 2 || on.filter((v) => v === y).length === 2) ? 7 : -1;
  if (h.category === 2) return !pocket && !paired && on.includes(x) && on.includes(y) ? 6 : -1;
  if (paired) return -1;
  return pocket ? (x > top ? 5 : 3) : Math.max(on.includes(x) ? x : -1, on.includes(y) ? y : -1) === top ? 4 : 3;
}
function nameDrill(r: Rnd, want: number): ChoiceSpot | null {
  const n = r() < 0.6 ? 3 : 4, c = deal(2 + n, r), hole = c.slice(0, 2) as [Card, Card], board = c.slice(2);
  const at = nameAt(hole, board);
  // each name comes about equally often
  if (at !== Math.floor(want * HAND_NAMES.length)) return null;
  const near = HAND_NAMES.map((_, i) => i).filter((i) => i !== at && Math.abs(i - at) <= 4), wrong = new Set<number>();
  while (wrong.size < 3) wrong.add(pick(near, r));
  return { kind: 'choice', ask: 'What do you have?', hole, board, options: [...wrong, at].sort((a, b) => a - b).map((i) => ({ label: HAND_NAMES[i][0], ...(i === at ? { right: true } : {}), why: i === at ? HAND_NAMES[i][1] : `This is when ${HAND_NAMES[i][1][0].toLowerCase()}${HAND_NAMES[i][1].slice(1)}` })) };
}
function nutsDrill(r: Rnd): ChoiceSpot | null {
  const board = deal(pick([3, 4, 5], r), r), seen = new Set(board), deck = DECK.filter((c) => !seen.has(c));
  let best = bestHand([...board, deck[0], deck[1]])!, hold: [Card, Card] = [deck[0], deck[1]];
  // the kinds of hand that a player can end with on this board
  const can = new Set<number>();
  for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) {
    const h = bestHand([...board, deck[i], deck[j]])!;
    can.add(h.category);
    if (h.score > best.score) { best = h; hold = [deck[i], deck[j]]; }
  }
  const at = best.category;
  // most boards give only a straight or three of a kind: keep fewer of those
  if (at < 3 || (at <= 4 && r() < 0.5)) return null;
  const near = [3, 4, 5, 6, 7, 8].filter((x) => x !== at).sort((x, y) => Math.abs(x - at) - Math.abs(y - at) || x - y).slice(0, 3);
  const why = `A player with ${cardText(hold[0])} ${cardText(hold[1])} has ${madeText(best)}. No other two cards make a better hand on this board.`;
  return { kind: 'choice', ask: 'What is the best hand that a player can have on this board?', board, five: best.cards, options: [...near, at].sort((a, b) => a - b).map((x) => ({ label: KIND[x], ...(x === at ? { right: true } : {}), why: x === at ? why : can.has(x) ? 'It is possible here, but so is a stronger hand.' : 'No two cards can give a player this hand on this board.' })) };
}
function potDrill(r: Rnd): ChoiceSpot | null {
  const open = pick([6, 7, 8], r), callers = pick([1, 2], r), bet = pick([5, 6, 8, 10, 12, 15], r), blinds = callers === 1 ? 3 : 1;
  const pre = open * (callers + 1) + blinds, pot = pre + bet * 2;
  const options = numbers(pot, [[pot - blinds, `You left out the blinds: ${blinds === 1 ? 'the SB put in 1 chip' : 'the SB and the BB put in 3 chips'} and folded.`], [pot - bet, 'You counted the flop bet only once, but the player who calls puts in the same number of chips.']],
    `Before the flop, ${callers + 1} players put in ${open} each, which is ${open * (callers + 1)}. With the ${blinds} from the blinds that folded you get ${pre}. The bet and the call on the flop add ${bet * 2} more, so the pot is ${pot}.`, (v) => `${v} chips`);
  return options && { kind: 'choice', ask: 'How big is the pot?', steps: [`The CO raises to ${open}.`, 'The BTN calls.', ...(callers === 1 ? ['The SB folds.', 'The BB folds.'] : ['The SB folds.', 'The BB calls.']), ...(callers === 1 ? [`On the flop, the CO bets ${bet}.`] : ['On the flop, the BB checks.', `The CO bets ${bet}.`]), 'The BTN calls.', ...(callers === 1 ? [] : ['The BB folds.'])], sum: [['Before the flop', pre], ['The flop bet', bet], ['The call', bet]], options };
}

/** One new question. `r` gives numbers from 0 to 1 (a test passes its own). `kind` fixes the kind of an odds question. */
export function drill(id: DrillId, r: Rnd = Math.random, kind: OddsKind = 'next'): Spot {
  const w = r(), want = w < 0.5;
  const make: Record<DrillId, () => Spot | null> = {
    open: () => openDrill(r), price: () => priceDrill(r, want), showdown: () => showdownDrill(r, w), better: () => betterDrill(r, w),
    odds: () => oddsDrill(r, kind), name: () => nameDrill(r, w), nuts: () => nutsDrill(r), pot: () => potDrill(r),
  };
  for (;;) { const s = make[id](); if (s) return s; }
}
/** The kinds of odds question from finished lessons. All of them when none of those lessons is done. */
export function oddsKinds(done: Record<string, number>): OddsKind[] {
  const known = ODDS_ALL.filter((k) => done[ODDS[k][0]] !== undefined);
  return known.length ? known : ODDS_ALL;
}
/** A new question with its key for the review list and the lesson that explains it. The key names the kind of question and not
    the cards, so a miss comes back later with new cards. */
export function deal1(id: DrillId, kinds: OddsKind[] = ODDS_ALL, r: Rnd = Math.random): { key: string; lesson: string; spot: Spot } {
  if (id !== 'odds') return { key: `drill:${id}`, lesson: DRILL_LESSON[id], spot: drill(id, r) };
  const kind = pick(kinds.flatMap((k) => Array<OddsKind>(ODDS[k][1]).fill(k)), r);
  return { key: `drill:odds.${kind}`, lesson: ODDS[kind][0], spot: drill('odds', r, kind) };
}
/** The practice and the kind that a review key names, or null when it names none. */
export function drillOf(key: string): { id: DrillId; kinds?: OddsKind[] } | null {
  const [, id, kind] = /^drill:(\w+)(?:\.(\w+))?$/.exec(key) ?? [];
  if (id === 'odds') return ODDS_ALL.includes(kind as OddsKind) ? { id, kinds: [kind as OddsKind] } : null;
  return !kind && DRILLS.some((d) => d.id === id) ? { id: id as DrillId } : null;
}
