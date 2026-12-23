/* Player reads (owner, 23 Dec 2026): what a player's own hands say about how they play, and how sure Felt is.
   Each read is a count: times it happened out of the chances to do it. It is never a chip result, because chips over one
   night are mostly luck (src/report/luck.ts covers that).
   - Clear pattern: at least CLEAR_CHANCES chances, and the whole likely range of the true rate (Wilson interval, 95%) is
     past the cutoff.
   - Early sign: the rate is past the cutoff, and the likely range leaves out the solid rate. An 80% range here gave a
     solid player a false sign in 4 of 10 nights of 80 hands (reads.test.ts simulates it), so both rules use 95%.
   - Fewer than MIN_CHANCES chances, or neither rule met: no read.
   Two sources. With cards entered, the graded decisions of the critique (`Decision`). Without, the action alone. Card reads
   win: an action read on the same question stays out once there are enough graded chances (`FEW_GRADED`) over at least half
   of the hands.
   One read per topic, so two reads never say opposite things.
   The cutoffs are house rules in one table (`TESTS`). They are not solver figures. */
import type { ID } from '../types';
import type { PlayerSummary } from '../lib/stats';
import type { Decision, PlayerCrit } from './critique';

export type Sure = 'clear' | 'early';
type Topic = 'entry' | 'preRaise' | 'answer' | 'bet' | 'size' | 'bluff' | 'blind';
export type ReadKey =
  | 'weakHands' | 'vpipHigh' | 'vpipLow' | 'raisePre'
  | 'looseCalls' | 'tightFolds' | 'showdowns' | 'foldCbet' | 'goodAnswers'
  | 'missedBets' | 'passive' | 'cbet' | 'smallBets' | 'badBluffs' | 'bbFold';
/** A hand behind a read. `g` = the game, when the hands come from more than one. */
export interface HandRef { n: number; g?: ID }
export interface Read {
  key: ReadKey; kind: 'strength' | 'weakness'; sure: Sure; title: string;
  /** Times it happened, out of the chances. */
  hit: number; n: number;
  /** The figure in words: "Called with 38 of 87 losing prices". */
  stat: string; advice: string;
  /** How many more times it happened than for a solid player with the same chances. Ranks the reads. */
  extra: number;
  /** The solid rate, and the likely range of this player's true rate (0 to 1). */
  solid: number; lo: number; hi: number;
  /** The hands where it happened (card reads only), most chips put in first. */
  hands: HandRef[];
}

export const MIN_CHANCES = 8;
/** A clear pattern needs more: a run of 6 in 8 happens to anybody. */
export const CLEAR_CHANCES = 15;
/** From this many graded chances, the cards answer the question and the action-only read stays out. */
export const FEW_GRADED = 20;

/** The likely range of the true rate behind `hit` of `n` (Wilson score interval). */
export function likelyRange(hit: number, n: number, z = 1.96): [number, number] {
  if (!n) return [0, 1];
  const p = hit / n, zz = z * z, d = 1 + zz / n;
  const mid = (p + zz / (2 * n)) / d, half = (z / d) * Math.sqrt((p * (1 - p)) / n + zz / (4 * n * n));
  return [Math.max(0, mid - half), Math.min(1, mid + half)];
}

/** Is the rate past `cut`, away from the `solid` rate? The side comes from the two: a cutoff above the solid rate reads
    high rates, a cutoff below it reads low ones. */
export function sureOf(hit: number, n: number, cut: number, solid: number): Sure | null {
  if (n < MIN_CHANCES) return null;
  const up = cut > solid, rate = hit / n;
  if (up ? rate < cut : rate > cut) return null;
  const [lo, hi] = likelyRange(hit, n);
  if (n >= CLEAR_CHANCES && (up ? lo > cut : hi < cut)) return 'clear';
  return (up ? lo > solid : hi < solid) ? 'early' : null;
}

export interface ReadInput {
  s: Pick<PlayerSummary, 'logged' | 'vpip' | 'pfr' | 'sawFlop' | 'wtsd' | 'style'>;
  /** Solid VPIP for the players dealt in, in % (`targetFor`, averaged over the hands). */
  vpipTarget: number;
  /** Every graded decision, with its hand. Empty when no cards were entered. */
  decisions: { d: Decision; ref: HandRef }[];
}
interface Count { hit: number; n: number; hands?: HandRef[] }
interface Test {
  key: ReadKey; topic: Topic; kind: Read['kind']; cut: number; solid: number;
  count: (x: ReadInput) => Count;
  title: string; stat: (c: Count, x: ReadInput) => string; advice: string;
  /** An action-only read: the card read that answers the same question better. */
  behind?: ReadKey;
  /** Times too many, when the plain count (rate against the solid rate) would mislead. */
  extra?: (c: Count, x: ReadInput) => number;
}

const refKey = (r: HandRef) => `${r.g ?? ''}#${r.n}`;
const pc = (a: number, b: number) => `${Math.round((a / b) * 100)}%`;
/** Decisions that had the chance (`of`), and those where it happened (`did`), with their hands. */
const graded = (x: ReadInput, of: (d: Decision) => boolean, did: (d: Decision) => boolean): Count => {
  const all = x.decisions.filter((y) => of(y.d)), hit = all.filter((y) => did(y.d));
  const seen = new Set<string>();
  const hands = [...hit].sort((a, b) => b.d.add - a.d.add).map((y) => y.ref).filter((r) => { const k = refKey(r); if (seen.has(k)) return false; seen.add(k); return true; });
  return { hit: hit.length, n: all.length, hands };
};
const post = (d: Decision) => !d.pre;
/** The first decision of each hand before the flop, where the cards were a fold. One chance per hand. */
const weakDealt = (x: ReadInput): Count => {
  const seen = new Set<string>();
  const first = x.decisions.filter(({ d, ref }) => { const k = refKey(ref); if (!d.pre || seen.has(k)) return false; seen.add(k); return true; });
  return graded({ ...x, decisions: first }, (d) => d.rec === 'fold' && !d.close, (d) => d.did !== 'fold');
};

/** Every test. `cut` is where a rate becomes a leak (or a strength), `solid` the rate of a solid home player. */
const tests = (x: ReadInput): Test[] => {
  const goal = x.vpipTarget / 100, st = x.s.style;
  return [
    // which hands to play
    { key: 'weakHands', topic: 'entry', kind: 'weakness', cut: 0.35, solid: 0.15, title: 'Plays weak hands',
      count: weakDealt,
      stat: (c) => `Put chips in with ${c.hit} of ${c.n} hands to fold`,
      advice: 'Fold weak hands before the flop, also for one more blind. Keep pairs, two high cards, and suited cards next to each other.' },
    { key: 'weakHands', topic: 'entry', kind: 'strength', cut: 0.15, solid: 0.35, title: 'Picks good starting hands',
      count: weakDealt,
      stat: (c) => `Folded ${c.n - c.hit} of ${c.n} weak hands`,
      advice: 'Keep folding weak hands early. Raise more of the hands you do play.' },
    { key: 'vpipHigh', behind: 'weakHands', topic: 'entry', kind: 'weakness', cut: Math.min(0.9, goal + 0.2), solid: goal, title: 'Plays too many hands',
      count: (y) => ({ hit: y.s.vpip, n: y.s.logged }),
      stat: (c, y) => `Played ${c.hit} of ${c.n} hands (${pc(c.hit, c.n)}, solid is about ${Math.round(y.vpipTarget)}%)`,
      advice: 'Fold more hands before the flop. Keep pairs, two high cards, and suited cards next to each other.' },
    { key: 'vpipLow', topic: 'entry', kind: 'weakness', cut: goal * 0.5, solid: goal, title: 'Waits for big hands',
      count: (y) => ({ hit: y.s.vpip, n: y.s.logged }),
      stat: (c, y) => `Played ${c.hit} of ${c.n} hands (${pc(c.hit, c.n)}, solid is about ${Math.round(y.vpipTarget)}%)`,
      advice: 'Play more hands from the button and the seat before it. The blinds cost chips while you wait.' },
    // raise or call before the flop
    { key: 'raisePre', topic: 'preRaise', kind: 'weakness', cut: 0.25, solid: 0.6, title: 'Rarely raises before the flop',
      // raises missing from the hands a solid player plays: a loose player must first fold the rest, not raise them
      extra: (c, y) => Math.max(0, 0.6 * Math.min(c.n, goal * y.s.logged) - c.hit),
      count: (y) => ({ hit: y.s.pfr, n: y.s.vpip }),
      stat: (c) => `Raised ${c.hit} of ${c.n} hands played`,
      advice: 'Raise the hands worth playing, and fold the rest. A raise can win the pot at once. A call cannot.' },
    { key: 'raisePre', topic: 'preRaise', kind: 'strength', cut: 0.6, solid: 0.25, title: 'Raises before the flop',
      count: (y) => ({ hit: y.s.pfr, n: y.s.vpip }),
      stat: (c) => `Raised ${c.hit} of ${c.n} hands played`,
      advice: 'Keep raising the hands you play. It wins pots early and leaves fewer players.' },
    // the answer to a bet after the flop
    { key: 'looseCalls', topic: 'answer', kind: 'weakness', cut: 0.3, solid: 0.1, title: 'Calls too much after the flop',
      count: (y) => graded(y, (d) => post(d) && d.did === 'call', (d) => d.miss === 'loose'),
      stat: (c) => `${c.hit} of ${c.n} calls had too little chance to win`,
      advice: 'Before you call, name a worse hand that bets this much. If you cannot name one, fold.' },
    { key: 'tightFolds', topic: 'answer', kind: 'weakness', cut: 0.3, solid: 0.1, title: 'Folds hands worth a call',
      count: (y) => graded(y, (d) => post(d) && d.facing && !d.close && (d.rec === 'call' || d.rec === 'raise'), (d) => d.did === 'fold'),
      stat: (c) => `Folded ${c.hit} of ${c.n} hands worth the price`,
      advice: 'Compare the call with the pot before you fold. A call of 10 to win 40 needs to win only 1 time in 5.' },
    { key: 'goodAnswers', topic: 'answer', kind: 'strength', cut: 0.85, solid: 0.65, title: 'Answers bets well',
      count: (y) => graded(y, (d) => post(d) && d.facing, (d) => !d.miss),
      stat: (c) => `${c.hit} of ${c.n} answers to a bet were good`,
      advice: 'Keep weighing the price against your hand. Next step: raise more of your strong hands.' },
    { key: 'showdowns', behind: 'looseCalls', topic: 'answer', kind: 'weakness', cut: 0.45, solid: 0.3, title: 'Goes to showdown too often',
      count: (y) => ({ hit: y.s.wtsd, n: y.s.sawFlop }),
      stat: (c) => `Reached the showdown in ${c.hit} of ${c.n} flops seen`,
      advice: 'Fold one-pair hands to a big bet on the turn or river. Enter your cards next game for an exact read.' },
    { key: 'foldCbet', behind: 'tightFolds', topic: 'answer', kind: 'weakness', cut: 0.6, solid: 0.45, title: 'Gives up on the flop',
      count: () => ({ hit: st.foldCbet, n: st.foldCbetOpp }),
      stat: (c) => `Folded ${c.hit} of ${c.n} times to a flop bet from the raiser`,
      advice: 'Call some flop bets with a pair, or with four cards to a flush or a straight. Players bet more when you always fold.' },
    // betting
    { key: 'missedBets', topic: 'bet', kind: 'weakness', cut: 0.3, solid: 0.1, title: 'Misses bets with good hands',
      count: (y) => graded(y, (d) => post(d) && d.rec === 'raise' && !d.bluff, (d) => d.miss === 'passive'),
      stat: (c) => `Checked or called in ${c.hit} of ${c.n} spots to bet or raise`,
      advice: 'Bet when you have top pair or better. A check gives the other players a free card.' },
    { key: 'missedBets', topic: 'bet', kind: 'strength', cut: 0.1, solid: 0.3, title: 'Bets good hands',
      count: (y) => graded(y, (d) => post(d) && d.rec === 'raise' && !d.bluff, (d) => d.miss === 'passive'),
      stat: (c) => `Played ${c.n - c.hit} of ${c.n} spots to bet or raise well`,
      advice: 'Keep betting your good hands. That is where most chips are won.' },
    { key: 'passive', behind: 'missedBets', topic: 'bet', kind: 'weakness', cut: 0.5, solid: 0.35, title: 'Calls more than bets',
      count: () => ({ hit: st.calls, n: st.calls + st.betsRaises }),
      stat: (c) => `${c.hit} calls against ${c.n - c.hit} bets and raises after the flop`,
      advice: 'Bet your good hands yourself. A bet can win two ways: the others fold, or your hand is best.' },
    { key: 'cbet', topic: 'bet', kind: 'strength', cut: 0.7, solid: 0.45, title: 'Follows through on the flop',
      count: () => ({ hit: st.cbet, n: st.cbetOpp }),
      stat: (c) => `Bet ${c.hit} of ${c.n} flops after raising`,
      advice: 'Keep betting the flop after you raise. Check a strong hand now and then, so a check does not mean weak.' },
    { key: 'cbet', topic: 'bet', kind: 'weakness', cut: 0.3, solid: 0.55, title: 'Stops after raising',
      count: () => ({ hit: st.cbet, n: st.cbetOpp }),
      stat: (c) => `Bet ${c.hit} of ${c.n} flops after raising`,
      advice: 'Bet about a third of the pot on more flops after you raise, most of all against one player.' },
    { key: 'smallBets', topic: 'size', kind: 'weakness', cut: 0.3, solid: 0.1, title: 'Bets too small',
      count: (y) => graded(y, (d) => post(d) && d.did === 'raise' && !d.bluff && d.rec === 'raise', (d) => d.miss === 'small'),
      stat: (c) => `${c.hit} of ${c.n} good bets were too small`,
      advice: 'Bet about half the pot with a good hand. Count the pot first, then halve it.' },
    { key: 'badBluffs', topic: 'bluff', kind: 'weakness', cut: 0.4, solid: 0.15, title: 'Bluffs in bad spots',
      count: (y) => graded(y, (d) => post(d) && d.bluff, (d) => d.miss === 'bluff' || d.miss === 'loose'),
      stat: (c) => `${c.hit} of ${c.n} bluffs had little chance to work`,
      advice: 'Bluff against one player who can fold. Check when two or more players are left, or when the other player calls often.' },
    { key: 'bbFold', topic: 'blind', kind: 'weakness', cut: 0.6, solid: 0.4, title: 'Gives up the BB',
      count: () => ({ hit: st.bbDefendOpp - st.bbDefend, n: st.bbDefendOpp }),
      stat: (c) => `Folded the BB to ${c.hit} of ${c.n} raises`,
      advice: 'Call more small raises from the BB with pairs, suited cards and high cards. Part of the price is already paid.' },
  ];
};

/** Every read the hands support: one per topic, weaknesses first in each topic, the most certain and most costly first. */
export function allReads(x: ReadInput): Read[] {
  // cards for a few hands can be a one-sided sample (only the hands shown, or only one night): they overrule the action
  // reads only when they cover half of the hands
  const covered = new Set(x.decisions.map((y) => refKey(y.ref))).size >= x.s.logged * 0.5;
  const list = tests(x), at = new Map<ReadKey, number>();
  const found: (Read & { topic: Topic; card: boolean })[] = [];
  for (const t of list) {
    const c = t.count(x);
    if (c.hands) at.set(t.key, c.n);
    if (t.behind && covered && (at.get(t.behind) ?? 0) >= FEW_GRADED) continue;
    const sure = sureOf(c.hit, c.n, t.cut, t.solid);
    // a count that explains itself away (enough raises, too many hands) is no leak
    if (!sure || (t.extra && t.extra(c, x) <= 0)) continue;
    found.push({ key: t.key, kind: t.kind, sure, title: t.title, hit: c.hit, n: c.n, stat: t.stat(c, x), advice: t.advice,
      extra: t.extra ? t.extra(c, x) : Math.abs(c.hit - t.solid * c.n), solid: t.solid, lo: likelyRange(c.hit, c.n)[0], hi: likelyRange(c.hit, c.n)[1], hands: t.kind === 'weakness' ? c.hands ?? [] : [], topic: t.topic, card: !!c.hands });
  }
  const rank = (a: typeof found[number], b: typeof found[number]) =>
    Number(a.sure === 'early') - Number(b.sure === 'early') || b.extra - a.extra;
  const out: Read[] = [];
  for (const topic of new Set(found.map((f) => f.topic))) {
    const of = found.filter((f) => f.topic === topic);
    const best = of.sort((a, b) => Number(a.kind === 'strength') - Number(b.kind === 'strength') || Number(b.card) - Number(a.card) || rank(a, b))[0];
    // betting a lot is no strength while the bluffs go wrong
    if (best.key === 'cbet' && best.kind === 'strength' && found.some((f) => f.key === 'badBluffs')) continue;
    const { topic: _t, card: _c, ...read } = best;
    out.push(read);
  }
  return out.sort((a, b) => Number(a.kind === 'strength') - Number(b.kind === 'strength') || Number(a.sure === 'early') - Number(b.sure === 'early') || b.extra - a.extra);
}

/** The short list for a player: the one thing to work on, then up to 2 more leaks and 2 strengths. */
export function topReads(x: ReadInput): { focus: Read | null; leaks: Read[]; strengths: Read[] } {
  const all = allReads(x);
  const [focus = null, ...leaks] = all.filter((r) => r.kind === 'weakness');
  return { focus, leaks: leaks.slice(0, 2), strengths: all.filter((r) => r.kind === 'strength').slice(0, 2) };
}

export type Trend = 'better' | 'worse' | 'same';
/** One read, latest game against the games before. Null with too few chances on either side. `same` = the difference is
    within what chance gives (two rates, 80%). */
export function trendOf(key: ReadKey, before: ReadInput, last: ReadInput): { was: number; now: number; hit: number; n: number; trend: Trend } | null {
  const find = (x: ReadInput) => tests(x).find((t) => t.key === key && t.kind === 'weakness')!;
  const t = find(last), a = find(before).count(before), b = t.count(last);
  if (a.n < MIN_CHANCES || b.n < MIN_CHANCES) return null;
  const was = a.hit / a.n, now = b.hit / b.n, p = (a.hit + b.hit) / (a.n + b.n);
  const se = Math.sqrt(p * (1 - p) * (1 / a.n + 1 / b.n));
  const far = se > 0 && Math.abs(now - was) / se >= 1.28;
  const down = now < was, bad = t.cut > t.solid;
  return { was, now, hit: b.hit, n: b.n, trend: !far ? 'same' : down === bad ? 'better' : 'worse' };
}

/** How to play against a player with this habit. From the action at the table only, never from cards. */
const AGAINST: Partial<Record<ReadKey, string>> = {
  foldCbet: 'Bet most flops against this player, about a third of the pot. Give up when the bet is called.',
  showdowns: 'Bet good hands bigger, on every street. Do not bluff.',
  passive: 'Believe a bet from this player, and fold one pair to it. Bet your good hands: the calls come.',
  bbFold: 'Raise more hands when this player is in the BB.',
  cbet: 'Bet when this player raises and then checks the flop. The check often means a missed flop.',
  vpipLow: 'Fold more when this player raises. Take the blinds when this player is in them.',
  raisePre: 'A raise from this player is rare, so fold all but your best hands to it.',
  vpipHigh: 'Raise your good hands bigger before the flop. This player calls with weaker ones.',
};
/** The most useful habit to play against, from the action alone. Null when nothing stands out. */
export function against(x: Omit<ReadInput, 'decisions'>): { key: ReadKey; title: string; stat: string; sure: Sure; plan: string } | null {
  const all = allReads({ ...x, decisions: [] }).filter((r) => r.kind === 'weakness' && AGAINST[r.key]
    // few raises among many hands can still be a lot of raises: only a player who hardly raises gets "believe it"
    && (r.key !== 'raisePre' || x.s.pfr / x.s.logged <= 0.08));
  const order = Object.keys(AGAINST);
  const best = all.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key))[0];
  return best ? { key: best.key, title: best.title, stat: best.stat, sure: best.sure, plan: AGAINST[best.key]! } : null;
}

/** Every graded decision of a critique, with its hand. */
export function decisionsOf(crit: PlayerCrit | null, g?: ID): ReadInput['decisions'] {
  return (crit?.hands ?? []).flatMap((h) => Object.values(h.close ?? {}).flatMap((st) => Object.values(st))
    .flatMap((c) => (c.d ? [{ d: c.d, ref: g ? { n: h.n, g } : { n: h.n } }] : [])));
}

/** A play worth another look: the hand, the grade and the reason. */
export interface Replay { n: number; g: 'red' | 'blue'; label: string; text: string }
/** The hands to look at again: red before blue, then the most chips put in. One decision per hand, and at most 2 of the same
    mistake, so the list shows different things to fix. */
export function replays(crit: PlayerCrit | null, max = 5): Replay[] {
  const all = (crit?.hands ?? []).flatMap((h) => {
    const bad = Object.values(h.close ?? {}).flatMap((st) => Object.values(st)).filter((c) => c.d?.miss && c.why && (c.g === 'red' || c.g === 'blue'));
    const worst = bad.sort((a, b) => Number(b.g === 'red') - Number(a.g === 'red') || b.d!.add - a.d!.add)[0];
    return worst ? [{ n: h.n, g: worst.g as 'red' | 'blue', label: worst.v!, text: worst.why!, add: worst.d!.add, same: `${worst.d!.miss}${worst.d!.pre}` }] : [];
  });
  const times: Record<string, number> = {};
  return all.sort((a, b) => Number(b.g === 'red') - Number(a.g === 'red') || b.add - a.add)
    .filter((r) => (times[r.same] = (times[r.same] ?? 0) + 1) <= 2).slice(0, max).map(({ n, g, label, text }) => ({ n, g, label, text }));
}
