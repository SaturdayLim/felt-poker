/* Export Game Data: one Markdown file with every recorded fact of one game, so a single file can serve to find a fault.
   Order: game header, players, event ledger, every hand, then a stack check per hand.
   Chips first. Money shows in brackets where the CSV files show money (cash games only).
   Public facts only: shown cards (Hand.shown) and the cards on the board. This module never reads Hand.private, Hand.mine
   or the recorder's own cards, so a hidden hole card never leaves in this file. */
import type { Game, Hand, ID, Settings, StreetName } from '../types';
import { handStats, hasCashedOut, playerResult, timePlayed } from '../lib/calc';
import { bestHand, boardLine } from '../lib/cards';
import { STREETS, bountyPay, bountyTotal, contributions, potTotal, rowOrder } from '../lib/hand';
import { dateLabel, duration, money, runningMs, units } from '../lib/format';
import { handSteps } from '../lib/replay';
import { estimateStacks, exactStacks, isRangeStack, stackBounds, type StackEstimate } from '../lib/stacks';
import { gameLedger } from './ledger';
import { positionMap } from './logText';

type NameFn = (id: ID) => string;

const pad = (n: number) => String(n).padStart(2, '0');
/** Local date and time, for example 2026-10-23 21:05:09 (the same form as the CSV files). */
const iso = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};
const round2 = (n: number) => Math.round(n * 100) / 100;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** A table cell: no pipe, no line break. */
const cell = (v: unknown) => String(v ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

function table(head: string[], rows: unknown[][]): string[] {
  if (!rows.length) return ['None.'];
  return [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)];
}

/** Build the file. `settings` gives the house rules of a game saved before rules were set per game. */
export function gameDataMd(g: Game, name: NameFn, settings: Pick<Settings, 'minRaise' | 'bounty27'>): string {
  const cash = g.type === 'cash';
  const chips = (n: number, sign = false) => `${units(n, { sign })}${cash ? ` (${money(round2(n * g.unitValue), g.currency, { sign })})` : ''}`;
  const L: string[] = [];
  const sec = (title: string) => { L.push('', `## ${title}`, ''); };

  // ---- Game header
  L.push(`# ${g.name}`, '');
  const rules = g.rules ?? { minRaise: settings.minRaise, bounty27: settings.bounty27 };
  const b = rules.bounty27;
  const mr = { last: 'Last raise', sb: 'SB steps', double: 'Double' }[rules.minRaise];
  const bountyText = b.on
    ? `on, ${b.amount} chips from each other player dealt in; ${{ shown: 'Revealed', won: 'Winning', sole: 'Best hand' }[b.win]}; ${b.suited ? 'suited allowed' : 'offsuit only'}`
    : 'off';
  const run = runningMs(g);
  const head: [string, string][] = [
    ['Game', g.name],
    ['Date', `${dateLabel(g.startedAt)} (${iso(g.startedAt).slice(0, 10)})`],
    ['Type', cash ? 'Cash' : 'Tournament'],
    ['Status', g.status],
    ['Blinds', `${g.sb}/${g.bb} chips (SB/BB)`],
    ['Buy-in', cash ? `${g.defaultBuyIn} chips (default)` : g.tournament ? `${money(g.tournament.buyIn, g.currency)} entry, ${g.tournament.startingStack} chips start` : '-'],
    ['Unit value', `1 chip = ${money(g.unitValue, g.currency)}`],
    ['House rules', `Minimum raise: ${mr}. 7-2 bounty: ${bountyText}.`],
    ['Started', iso(g.startedAt)],
    ['Ended', g.endedAt ? iso(g.endedAt) : 'Not closed'],
    ['Game time', run === null ? '-' : duration(run)],
    ['Hands', `${g.hands.length} (${g.hands.filter((h) => h.missed).length} missed, ${g.hands.filter((h) => h.partial).length} partly recorded)`],
    ['Game id', g.id],
  ];
  if (g.notes) head.push(['Notes', g.notes]);
  L.push(...table(['Field', 'Value'], head));

  // ---- Players
  sec('Players');
  const hs = handStats(g);
  const prow: unknown[][] = [];
  for (const p of [...g.playerIds].sort((a, c) => (g.seats[a] ?? 99) - (g.seats[c] ?? 99))) {
    const r = playerResult(g, p);
    // the estimate before the final count (a cash-out resets the stack to 0), as the Players CSV reads it
    const before = estimateStacks({ ...g, cashOuts: g.cashOuts.filter((c) => c.playerId !== p) });
    const est = before.stack[p] !== undefined ? Math.round(before.stack[p]!) : undefined;
    const range = before.spread[p] > 0 ? ' (range)' : '';
    const out = hasCashedOut(g, p);
    const netChips = r.outUnits - r.inUnits;
    prow.push([
      g.seats[p] ?? '', name(p), r.buyIns,
      cash ? chips(r.inUnits) : money(r.in, g.currency),
      cash ? (out ? chips(r.outUnits) : 'Not cashed out') : money(r.out, g.currency),
      cash ? (out ? chips(netChips, true) : '-') : money(r.net, g.currency, { sign: true }),
      est === undefined ? '-' : `${est}${range}`,
      est !== undefined && out ? units(r.outUnits - est, { sign: true }) : '-',
      Math.round(timePlayed(g, p) / 60000),
      hs.handsWon[p] ?? 0,
    ]);
  }
  L.push(...table(['Seat', 'Player', 'Buy-ins', 'In', 'Cash-out', 'Net', 'Estimate', 'Count minus estimate', 'Minutes', 'Hands won'], prow));

  // ---- Event ledger
  sec('Event Ledger');
  const ledger = gameLedger(g, name);
  L.push(...table(['Ref', 'Time', 'After hand', 'Event', 'Player', 'To', 'Chips', 'Money', 'Detail'],
    ledger.map((r) => [r.ref, iso(r.at), r.afterN, r.label, r.who, r.to, r.chips ?? '', r.money === null ? '' : money(r.money, g.currency), r.detail])));

  // ---- Hands
  sec('Hands');
  const hands = [...g.hands].sort((a, c) => a.n - c.n);
  if (!hands.length) L.push('No hands.');
  for (const h of hands) L.push(...handBlock(g, h, name, chips));

  // ---- Stack check
  sec('Stack Check');
  L.push('Stacks come from the stack replay of the host: buy-ins, wagers, pots won, returned chips, 7-2 bounties, chip moves and counts. "~lo-hi" is a range: some chips were not seen. "After" includes events logged after the hand and before the next one; their ledger refs show under each table. The change shows only where both stacks are exact.', '');
  const refsAfter = (n: number) => ledger.filter((r) => r.afterN === n && r.code !== 'bounty_27' && r.code !== 'missed_hand').map((r) => r.ref);
  const last = hands.length ? hands[hands.length - 1].n : 0;
  for (const h of hands) {
    const before = estimateStacks(g, h.n);
    const after = h.n === last ? afterHand(g, h) : estimateStacks(g, h.n + 1);
    const dealt = new Set(h.log?.dealt ?? []);
    const rows = g.playerIds.map((p) => {
      const bf = stackBounds(g, before, p), af = stackBounds(g, after, p);
      const exact = !isRangeStack(before.spread[p], g.bb) && !isRangeStack(after.spread[p], g.bb) && before.stack[p] !== undefined && after.stack[p] !== undefined;
      const delta = exact ? round2(after.stack[p]! - before.stack[p]!) : undefined;
      return [name(p), h.missed ? '-' : dealt.has(p) ? 'Yes' : 'No', bounds(bf), bounds(af), delta === undefined ? '-' : units(delta, { sign: true })];
    });
    L.push(`### Hand ${h.n}`, '');
    L.push(...table(['Player', 'Dealt in', 'Before', 'After', 'Change'], rows));
    const refs = refsAfter(h.n);
    if (refs.length) L.push('', `Events after this hand: ${refs.join(', ')}.`);
    L.push('');
  }
  return L.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

/** Stacks right after the last hand: events logged after that hand (the cash-outs at the end) do not count. */
function afterHand(g: Game, h: Hand): StackEstimate {
  const t = h.endedAt ?? h.at;
  return estimateStacks({
    ...g,
    buyIns: g.buyIns.filter((x) => x.at <= t),
    cashOuts: g.cashOuts.filter((x) => x.at <= t),
    counts: (g.counts ?? []).filter((x) => x.at <= t),
    moves: (g.moves ?? []).filter((x) => x.at <= t),
  });
}

function bounds(b: { lo: number; hi: number } | undefined): string {
  if (!b) return '-';
  return b.lo === b.hi ? String(b.lo) : `~${b.lo}-${b.hi}`;
}

const ACT_WORD: Record<string, string> = { sb: 'posts SB', bb: 'posts BB', fold: 'folds', check: 'checks', call: 'calls', bet: 'bets', raise: 'raises', allin: 'all-in', straddle: 'straddles' };

function handBlock(g: Game, h: Hand, name: NameFn, chips: (n: number, sign?: boolean) => string): string[] {
  const L: string[] = [];
  const log = h.log;
  const winner = [...new Set(h.winners.map((w) => name(w.playerId)))].join(' and ');
  L.push(`### Hand ${h.n}${winner ? ` (${winner})` : ''}`, '');
  if (h.missed) {
    L.push(`- Time: ${iso(h.at)}`, '- Missed: the hand was played and not recorded. It moves the button on and turns every stack into a range.');
    return [...L, ''];
  }
  const flags = [
    h.partial && 'partly recorded', h.allIn && 'all-in', h.straddle && 'straddle', h.excluded && 'left out of stats',
    log && log.runs > 1 && `${log.runs} runs`, ...h.tags,
  ].filter(Boolean) as string[];
  const start = estimateStacks(g, h.n);
  const exact = exactStacks(g, h.n);
  L.push(`- Time: ${iso(h.at)}${h.endedAt ? ` to ${iso(h.endedAt)} (${Math.round((h.endedAt - h.at) / 1000)} s)` : ''}`);
  if (log) {
    const order = rowOrder(g, log);
    const pos = positionMap(order, log.button);
    const btn = log.button ?? h.dealerId;
    L.push(`- Button: ${btn ? name(btn) : '-'}`);
    L.push(`- Players dealt (${log.dealt.length}): ${order.map((p) => `${pos[p] ?? ''} ${name(p)}`.trim()).join(', ')}`);
    L.push(`- Entry mode: ${log.mode === 'bets' ? 'bets (every wager)' : 'pot count (wagers shared per street)'}`);
    L.push(`- Stacks at the start: ${order.map((p) => `${name(p)} ${exact[p] !== undefined ? units(exact[p]) : `${bounds(stackBounds(g, start, p))} (range)`}`).join(', ')}`);
  } else {
    L.push(`- Button: ${h.dealerId ? name(h.dealerId) : '-'}`, '- Logged with the pot and the winners only: no streets and no actions.');
  }
  L.push(`- Flags: ${flags.length ? flags.join(', ') : 'none'}`);
  if (h.note) L.push(`- Note: ${h.note}`);
  L.push(`- Final pot: ${chips(h.pot)}`);

  // streets
  if (log) {
    const stacks = exact;
    const steps = handSteps(g, log, stacks);
    const pos = positionMap(rowOrder(g, log), log.button);
    const left: Record<ID, number | undefined> = { ...stacks };
    let pot = 0;
    const named = new Set<ID>();
    const cardsOn: Record<StreetName, string> = {
      preflop: '',
      flop: h.boardNA ? '' : h.board.slice(0, 3).join(' '),
      turn: h.boardNA ? '' : h.board.slice(3, 4).join(' '),
      river: h.boardNA ? '' : h.board.slice(4, 5).join(' '),
    };
    L.push('');
    for (const st of STREETS) {
      if (!log.streets[st]) continue;
      const close = potTotal(g, log, log.button, st);
      L.push(`**${cap(st)}**${h.boardNA && st !== 'preflop' ? ' (board not tracked)' : cardsOn[st] ? `: ${cardsOn[st]}` : ''}. Pot at the close: ${close}`, '');
      const mine = steps.filter((s) => s.street === st);
      if (!mine.length) L.push('- No action recorded.');
      for (const s of mine) {
        pot = round2(pot + s.add);
        if (left[s.pid] !== undefined) left[s.pid] = round2(left[s.pid]! - s.add);
        const who = named.has(s.pid) ? pos[s.pid] ?? name(s.pid) : `${pos[s.pid] ?? ''} (${name(s.pid)})`.trim();
        named.add(s.pid);
        const amt = s.k === 'fold' || s.k === 'check' ? '' : ` to ${s.to}`;
        const extra = [s.add > 0 ? `adds ${s.add}` : '', `pot ${pot}`, left[s.pid] !== undefined ? `stack left ${left[s.pid]}` : '', s.allin ? 'all-in' : '', s.dark ? 'dark' : ''].filter(Boolean).join(', ');
        L.push(`- ${who} ${ACT_WORD[s.k] ?? s.k}${amt} (${extra})`);
      }
      L.push('');
    }
    if (log.runs > 1) {
      const common = h.board.slice(0, log.runFrom ?? h.board.length);
      L.push(`**Runs**: ${log.runs}. Cards dealt before the runs: ${boardLine(common) || 'none'}.`, '');
      for (let r = 0; r < log.runs; r++) L.push(`- Run ${r + 1}: ${boardLine([...common, ...(log.runCards?.[r] ?? [])])}`);
      L.push('');
    }
  }

  if (h.boardNA) L.push('- Board: not tracked');
  else L.push(`- Board: ${h.board.length ? boardLine(h.board) : 'none'}`);
  // shown cards: cards shown at the table only
  const shown = h.shown.map((s) => {
    const v = !h.boardNA && h.board.length === 5 && s.cards.length === 2 ? bestHand([...s.cards, ...h.board]) : null;
    return `${name(s.playerId)} ${s.cards.join(' ')}${v ? ` (${v.name})` : ''}`;
  });
  L.push(`- Cards shown at the table: ${shown.length ? shown.join('; ') : 'none'}`);
  if (log?.mucked.length) L.push(`- Not shown: ${log.mucked.map(name).join(', ')}`);
  L.push(`- Winners: ${h.winners.length ? h.winners.map((w) => `${name(w.playerId)} ${chips(w.amount)}`).join('; ') : 'none'}`);
  if (h.pots?.length) {
    L.push('- Pots:');
    h.pots.forEach((p, i) => L.push(`  - ${i ? `Side pot ${i}` : 'Main pot'}: ${p.amount}, eligible ${p.eligible.map(name).join(', ')}, won by ${p.winners.map((w) => `${name(w.playerId)} ${w.amount}`).join(', ')}`));
  }
  const ret = Object.entries(h.returned ?? {}).filter(([, a]) => a > 0);
  L.push(`- Returned chips: ${ret.length ? ret.map(([p, a]) => `${name(p)} ${a}`).join('; ') : 'none'}`);
  if (h.bounty) L.push(`- 7-2 bounty: ${name(h.bounty.playerId)} won ${bountyTotal(h.bounty)} from ${h.bounty.payers.map((p) => `${name(p)} ${bountyPay(h.bounty!, p)}`).join(', ')}`);
  else L.push('- 7-2 bounty: none');
  if (log) {
    const c = contributions(g, log, log.button);
    L.push(`- Chips in the pot by player: ${Object.entries(c).filter(([, v]) => v > 0).map(([p, v]) => `${name(p)} ${v}`).join('; ') || 'none'}`);
  }
  return [...L, ''];
}
