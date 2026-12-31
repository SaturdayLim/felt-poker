import type { Game } from '../types';

export function money(n: number, currency: string, opts: { sign?: boolean } = {}): string {
  const abs = Math.abs(n);
  const s = abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sign = n < -0.004 ? '-' : opts.sign && n > 0.004 ? '+' : '';
  return `${sign}${currency}${s}`;
}

export function units(n: number, opts: { sign?: boolean } = {}): string {
  const sign = n < 0 ? '-' : opts.sign && n > 0 ? '+' : '';
  return sign + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
}

/** One result in both measures. `chips` null: no chip figure (tournaments), so money always shows. */
export interface Figure { money: number; chips: number | null; currency: string }

/** True when this figure shows in money: the setting is on, or it has no chip figure. */
export function showsMoney(f: Figure, showMoney: boolean | undefined): boolean {
  return !!showMoney || f.chips === null;
}

/** Chips text, for example "+14 chips" or "9 chips". */
export function chipsText(n: number, opts: { sign?: boolean } = {}): string {
  return `${units(n, opts)} chips`;
}

/** A result as text with its unit: "+14 chips" by default, "+S$1.40" with Show money on. */
export function figureText(f: Figure, showMoney: boolean | undefined, opts: { sign?: boolean } = {}): string {
  return showsMoney(f, showMoney) ? money(f.money, f.currency, opts) : chipsText(f.chips ?? 0, opts);
}

/** A result as a bare number, for tiles whose caption names the unit: "+14" or "+1.40". */
export function figureNumber(f: Figure, showMoney: boolean | undefined, opts: { sign?: boolean } = {}): string {
  return showsMoney(f, showMoney) ? money(f.money, '', opts) : units(f.chips ?? 0, opts);
}

/** The unit a figure shows in, for captions: the currency, or "chips". */
export function figureUnit(f: Figure, showMoney: boolean | undefined): string {
  return showsMoney(f, showMoney) ? f.currency : 'chips';
}

/** Props for a Delta: the value and a formatter in the same measure. */
export function figureDelta(f: Figure, showMoney: boolean | undefined): { value: number; format: (abs: number) => string } {
  const m = showsMoney(f, showMoney);
  return { value: m ? f.money : f.chips ?? 0, format: (a) => (m ? money(a, f.currency) : chipsText(a)) };
}

/** Units expressed in big blinds. */
export function inBB(g: Pick<Game, 'bb'>, n: number): string {
  const v = n / g.bb;
  return `${Number.isInteger(v) ? v : v.toFixed(1)} BB`;
}

export function duration(ms: number): string {
  const m = Math.max(0, Math.floor(ms / 60000));
  const h = Math.floor(m / 60);
  return h ? `${h}h ${m % 60}m` : `${m}m`;
}

type Clock = Pick<Game, 'hands'> &
  Partial<Pick<Game, 'buyIns' | 'status' | 'endedAt' | 'cashOuts' | 'statusEvents' | 'moves' | 'pauses'>>;

/** Game time, the one clock (also for hands per hour). It starts at the first buy-in (the close of hand 1 when a game
    has no buy-in). A live game runs to now. A closed game stops at its last recorded event (a hand close, buy-in,
    clock-out, status change or chip move), so a count and a Close game press next morning add nothing, also when the
    game is reopened and closed again. Null until something gives it a start. */
export function runningMs(g: Clock, now = Date.now()): number | null {
  const closes = g.hands.filter((h) => !h.missed).map((h) => h.endedAt ?? h.at);
  const buys = (g.buyIns ?? []).map((b) => b.at);
  const starts = buys.length ? buys : closes;
  if (!starts.length) return null;
  const start = Math.min(...starts);
  const idle = idleSpans(g).reduce((a, s) => a + Math.max(0, Math.min(s.to, now) - Math.max(s.from, start)), 0);
  if (!isClosed(g)) return Math.max(0, now - start - idle);
  const end = g.endedAt ?? Math.max(start, ...realEvents(g));
  return Math.max(0, end - start - idleSpans(g).reduce((a, s) => a + Math.max(0, Math.min(s.to, end) - Math.max(s.from, start)), 0));
}

const isClosed = (g: Clock) => g.status === 'closed' || (g.status === undefined && g.endedAt !== undefined);

/** The times something happened at the table. Closing and reopening write their own entries (an 'out' for each player at
    the close, 'playing' at the reopen): those are not play. Nor is the final count, a cash-out with no 'out' beside it,
    in a game with hands: the host can count the next morning. A clock-out during the game has that 'out'. */
function realEvents(g: Clock): number[] {
  const marks = new Set<number>([...(g.pauses ?? []).flatMap((p) => [p.from, p.to]), ...closeGroups(g).marks, ...(g.endedAt === undefined ? [] : [g.endedAt])]);
  return tableTimes(g).filter((t) => !marks.has(t));
}

/** Every time in the game's record, closes and reopens included. */
function tableTimes(g: Clock): number[] {
  const closes = g.hands.filter((h) => !h.missed).map((h) => h.endedAt ?? h.at);
  const outs = new Set((g.statusEvents ?? []).filter((e) => e.status === 'out').map((e) => e.at));
  return [
    ...closes,
    ...(g.buyIns ?? []).map((b) => b.at),
    ...(g.cashOuts ?? []).filter((c) => !closes.length || outs.has(c.at)).map((c) => c.at),
    ...(g.statusEvents ?? []).map((e) => e.at),
    ...(g.moves ?? []).map((m) => m.at),
  ];
}

/** The closes in the players' own entries: only a close clocks two or more players out in the same instant (`marks`). `lost` are
    the closes that were taken back before Nightcap kept a record of them (`Game.pauses`, 1.7.1). When the game was opened again is not known:
    the next event at the table is the first sign of it. */
function closeGroups(g: Clock): { lost: { from: number; to: number }[]; marks: number[] } {
  const known = [...(g.pauses ?? []).map((p) => p.from), ...(g.endedAt === undefined ? [] : [g.endedAt])];
  const outs = (g.statusEvents ?? []).filter((e) => e.status === 'out').sort((a, b) => a.at - b.at);
  const groups: (typeof outs)[] = [];
  for (const e of outs) {
    const last = groups[groups.length - 1];
    if (last && e.at - last[last.length - 1].at <= SAME_PRESS) last.push(e); else groups.push([e]);
  }
  const closes = groups.filter((x) => new Set(x.map((e) => e.playerId)).size > 1);
  const marks = closes.flatMap((x) => x.map((e) => e.at));
  const later = tableTimes(g).filter((t) => !marks.includes(t));
  const lost = closes.map((x) => x[x.length - 1].at).filter((at) => !known.some((t) => Math.abs(t - at) <= SAME_PRESS)).map((from) => {
    const next = Math.min(...later.filter((t) => t > from));
    return { from, to: Number.isFinite(next) ? next : g.endedAt ?? from };
  });
  return { lost, marks };
}
/** Events written by one press can sit a few milliseconds apart. */
const SAME_PRESS = 50;

/** Time that is not play: from the last event before each close to the reopen (or to the last close). Spans never overlap. */
export function idleSpans(g: Clock): { from: number; to: number }[] {
  const events = realEvents(g);
  const closes = [...(g.pauses ?? []), ...closeGroups(g).lost, ...(isClosed(g) && g.endedAt !== undefined ? [{ from: g.endedAt, to: g.endedAt }] : [])].sort((a, b) => a.from - b.from);
  const out: { from: number; to: number }[] = [];
  for (const c of closes) {
    const last = Math.max(-Infinity, ...events.filter((t) => t < c.from));
    let from = last === -Infinity ? c.from : last;
    // nothing happened between the reopen and the next close: one span covers both
    while (out.length && out[out.length - 1].to >= from) from = Math.min(from, out.pop()!.from);
    out.push({ from, to: c.to });
  }
  return out;
}

/** Text for the game time: "-" until it has a start. */
export function runningLabel(g: Clock, now = Date.now()): string {
  const ms = runningMs(g, now);
  return ms === null ? '-' : duration(ms);
}

/** Full date, as in source lines: 13 Oct 2026. */
export function dateLabel(t: number): string {
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function shortDate(t: number): string {
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function timeLabel(t: number): string {
  return new Date(t).toLocaleTimeString('en-SG', { hour: 'numeric', minute: '2-digit' });
}

/** A share as text: "40%", or "-" when there is nothing to share. */
export const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '-');
/** A share as a 0 to 1 bar length, or undefined when there is nothing to share. */
export const share = (a: number, b: number) => (b ? a / b : undefined);
/** One decimal at most, never a trailing ".0": 5 stays 5, 4.25 becomes 4.3. */
export const oneDecimal = (n: number) => String(Math.round(n * 10) / 10);
/** Date for a file name, for example 2026-11-09 (local time). */
export const fileDate = (t: number = Date.now()) => new Date(t).toLocaleDateString('en-CA');
/** "1 game", "2 games". */
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function initials(name: string): string {
  return name.trim().slice(0, 1).toUpperCase() || '?';
}

/** Colour class for a result: up, down, or neutral at break-even. */
export function tone(n: number): string {
  return n > 0.004 ? 'up' : n < -0.004 ? 'down' : '';
}

/** Units bought so far, counted in default buy-ins (e.g. 9 or 9.5). Used while a game is live. */
export function buyInsEquivalent(g: Game, totalUnits: number): string {
  if (!g.defaultBuyIn) return '0';
  const v = totalUnits / g.defaultBuyIn;
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

/** Game title: "Potato Day (1 Nov 2026)". The name stays as typed. */
export function gameTitle(g: Pick<Game, 'name' | 'startedAt'>): string {
  return `${g.name} (${dateLabel(g.startedAt)})`;
}

/** Buy-ins of a game: cash counts chips bought in default buy-ins (rebuys included), a tournament counts entries. */
export function gameBuyIns(g: Game): number {
  return g.type === 'cash' ? Number(buyInsEquivalent(g, g.buyIns.reduce((a, b) => a + b.amount, 0))) : g.buyIns.length;
}

/** Subtitle of a game: "4 Pax, 4 Buy-ins", with the group after the buy-ins: "7 Pax, 10 Buy-ins, Churchies". "1 Pax", "1 Buy-in". */
export function gameCaption(g: Game, group?: string): string {
  const n = gameBuyIns(g);
  const tail = `${g.playerIds.length} Pax, ${n} ${n === 1 ? 'Buy-in' : 'Buy-ins'}`;
  return group ? `${tail}, ${group}` : tail;
}

/** Narrow form, where the date does not fit in the title: "1 Nov 2026, 4 Pax, 4 Buy-ins". */
export function gameCaptionNarrow(g: Game, group?: string): string {
  return `${dateLabel(g.startedAt)}, ${gameCaption(g, group)}`;
}

/** A round step (1, 2 or 5 times a power of 10) that gives a chart axis about 5 marks. */
export const niceStep = (span: number) => {
  const raw = span / 5, pow = 10 ** Math.floor(Math.log10(raw || 1)), f = raw / pow;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * pow;
};
