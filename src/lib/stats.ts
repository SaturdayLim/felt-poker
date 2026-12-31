import type { Game, GameType, ID } from '../types';
import { handStats, playerResult, round2 } from './calc';
import type { Figure } from './format';
import { finalists, inAtEnd, pfr, vpip, wentToShowdown } from './hand';
import { addFlow, addMoves, addStyle, emptyFlow, emptyStyle, wonAt, type ChipFlow, type StyleCounts, type WonAt } from './style';

export type TypeFilter = 'all' | GameType;
/** all, CYTD (from 1 January), L30D (the last 30 days). */
export type RangeFilter = 'all' | 'cy' | '30d';

export function filterGames(games: Game[], type: TypeFilter, range: RangeFilter, now = Date.now()): Game[] {
  const since =
    range === 'all' ? 0
    : range === 'cy' ? new Date(new Date(now).getFullYear(), 0, 1).getTime()
    : now - 30 * 86400000;
  return games
    .filter((g) => g.status === 'closed' && (type === 'all' || g.type === type) && g.startedAt >= since)
    .sort((a, b) => a.startedAt - b.startedAt);
}

export interface PlayerSummary {
  playerId: ID;
  games: number;
  net: number;
  wins: number;
  winRate: number;
  biggestWin: number;
  biggestLoss: number;
  avg: number;
  /** Positive = winning streak length, negative = losing streak length. */
  streak: number;
  buyIns: number;
  handsWon: number;
  biggestPot: number;
  /** Chips net over cash games only (tournaments have no chip figure). See hasTournament. */
  netChips: number;
  biggestWinChips: number;
  biggestLossChips: number;
  avgChips: number;
  /** True when a tournament is in the set: its figures show in money. */
  hasTournament: boolean;
  /** Per-game net in chronological order. chips: cash chips (0 for tournaments). */
  history: { gameId: ID; t: number; net: number; chips: number }[];
  /** Hands logged street by street that this player was dealt into (the base for the rates below). */
  logged: number;
  vpip: number;
  pfr: number;
  sawFlop: number;
  /** Went to showdown (counted among hands where they saw the flop). */
  wtsd: number;
  /** Won all or part of a showdown. */
  wsd: number;
  /** 3-bets, c-bets, aggression, BB defence and steals (hands logged with action boxes). */
  style: StyleCounts;
  /** Hands won (all or part) by where they were decided. */
  wonAt: Record<WonAt, number>;
  /** Chips won and lost: folds (everyone else folded, or chips left in before folding), showdown, others
      (2-7 bounties and chip moves). */
  flow: ChipFlow;
}

export function playerSummary(games: Game[], pid: ID): PlayerSummary {
  const s: PlayerSummary = {
    playerId: pid, games: 0, net: 0, wins: 0, winRate: 0, biggestWin: 0, biggestLoss: 0,
    avg: 0, streak: 0, buyIns: 0, handsWon: 0, biggestPot: 0, history: [],
    netChips: 0, biggestWinChips: 0, biggestLossChips: 0, avgChips: 0, hasTournament: false,
    logged: 0, vpip: 0, pfr: 0, sawFlop: 0, wtsd: 0, wsd: 0,
    style: emptyStyle(), wonAt: { preflop: 0, flop: 0, turn: 0, river: 0, showdown: 0 }, flow: emptyFlow(),
  };
  for (const g of games) {
    if (!g.playerIds.includes(pid)) continue;
    const r = playerResult(g, pid);
    s.games++;
    s.net = round2(s.net + r.net);
    if (r.net > 0) s.wins++;
    s.biggestWin = Math.max(s.biggestWin, r.net);
    s.biggestLoss = Math.min(s.biggestLoss, r.net);
    s.buyIns += r.buyIns;
    const chips = g.type === 'cash' ? round2(r.outUnits - r.inUnits) : 0;
    if (g.type === 'tournament') s.hasTournament = true;
    s.netChips = round2(s.netChips + chips);
    s.biggestWinChips = Math.max(s.biggestWinChips, chips);
    s.biggestLossChips = Math.min(s.biggestLossChips, chips);
    s.history.push({ gameId: g.id, t: g.startedAt, net: r.net, chips });
    addMoves(s.flow, g, pid);
    for (const h of g.hands) {
      if (h.missed) continue;
      addFlow(s.flow, g, h, pid);
      if (h.excluded) continue;
      const L = h.log;
      if (L?.dealt.includes(pid)) {
        s.logged++;
        if (vpip(g, L, pid, L.button)) s.vpip++;
        if (pfr(L, pid)) s.pfr++;
        addStyle(s.style, g, L, pid);
        if (h.winners.some((x) => x.playerId === pid)) s.wonAt[wonAt(L)]++;
        if (L.streets.flop && inAtEnd(L, 'preflop').includes(pid)) s.sawFlop++;
        const fin = finalists(L);
        if (wentToShowdown(L) && fin.includes(pid)) {
          s.wtsd++;
          if (h.winners.some((x) => x.playerId === pid)) s.wsd++;
        }
      }
      const w = h.winners.find((x) => x.playerId === pid);
      if (w) {
        s.handsWon++;
        s.biggestPot = Math.max(s.biggestPot, h.pot);
      }
    }
  }
  s.winRate = s.games ? s.wins / s.games : 0;
  s.avg = s.games ? round2(s.net / s.games) : 0;
  s.avgChips = s.games ? round2(s.netChips / s.games) : 0;
  // streak counted back from the latest game; a 0 result breaks the streak
  for (let i = s.history.length - 1; i >= 0; i--) {
    const n = s.history[i].net;
    if (n > 0 && s.streak >= 0) s.streak++;
    else if (n < 0 && s.streak <= 0) s.streak--;
    else break;
  }
  return s;
}

/** Hands won out of the hands played: the one count behind every "hands won" (the Players list adds up the games on the player
    card). A hand saved with no action log counts the players its pots were open to, or the whole table on the oldest hands. */
export function handsWonOf(g: Game, pid: ID): { won: number; of: number } {
  const n = { won: 0, of: 0 };
  for (const h of g.hands) {
    if (h.missed || h.excluded) continue;
    const won = h.winners.some((w) => w.playerId === pid);
    const played = h.log ? h.log.dealt.includes(pid) : h.pots?.length ? h.pots.some((p) => p.eligible.includes(pid)) : g.playerIds.includes(pid);
    if (won) n.won++;
    if (won || played) n.of++;
  }
  return n;
}

/** A summary's net in both measures. Chips are null when a tournament is in the set. */
export function summaryFigure(s: PlayerSummary, currency: string): Figure {
  return { money: s.net, chips: s.hasTournament ? null : s.netChips, currency };
}

/** Ranked by the figure the screen shows: chips, or money with Show money on. Games with different chip values rank
    differently in the two. With a tournament in the set there is no chip figure, so money ranks everyone. */
export function leaderboard(games: Game[], playerIds: ID[], showMoney = false): PlayerSummary[] {
  const byMoney = showMoney || games.some((g) => g.type === 'tournament');
  return playerIds
    .map((p) => playerSummary(games, p))
    .filter((s) => s.games > 0)
    .sort((a, b) => (byMoney ? b.net - a.net : b.netChips - a.netChips || b.net - a.net));
}

/** Cumulative net per player at each game in the list. chips: cash chips instead of money (tournaments count 0). */
export function cumulativeSeries(games: Game[], playerIds: ID[], chips = false) {
  const totals: Record<ID, number> = Object.fromEntries(playerIds.map((p) => [p, 0]));
  const points = games.map((g) => {
    for (const p of playerIds) if (g.playerIds.includes(p)) totals[p] = round2(totals[p] + (chips ? (g.type === 'cash' ? playerResult(g, p).outUnits - playerResult(g, p).inUnits : 0) : playerResult(g, p).net));
    return { t: g.startedAt, gameId: g.id, values: { ...totals } };
  });
  return points;
}

export function groupTotals(games: Game[]) {
  let hands = 0, biggestPot = 0, moneyMoved = 0, chipsMoved = 0;
  for (const g of games) {
    const hs = handStats(g);
    hands += hs.hands;
    biggestPot = Math.max(biggestPot, hs.biggest?.pot ?? 0);
    for (const p of g.playerIds) {
      const r = playerResult(g, p);
      if (r.net > 0) moneyMoved += r.net;
      if (r.net > 0 && g.type === 'cash') chipsMoved += r.outUnits - r.inUnits;
    }
  }
  return { games: games.length, hands, biggestPot, moneyMoved: round2(moneyMoved), chipsMoved: round2(chipsMoved), hasTournament: games.some((g) => g.type === 'tournament') };
}

/** Median seconds per hand, for hands logged with start and end times. */
export function handPace(games: Game[]): { hands: number; medianSec: number } {
  const secs = games.flatMap((g) => g.hands).filter((h) => h.endedAt && h.log && !h.excluded).map((h) => (h.endedAt! - h.at) / 1000).sort((a, b) => a - b);
  if (!secs.length) return { hands: 0, medianSec: 0 };
  const m = secs.length % 2 ? secs[(secs.length - 1) / 2] : (secs[secs.length / 2 - 1] + secs[secs.length / 2]) / 2;
  return { hands: secs.length, medianSec: Math.round(m) };
}
