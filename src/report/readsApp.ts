/* The app side of the player reads (src/report/reads.ts): the figures over many games. Kept apart from reads.ts, so the
   report template does not carry the game model. */
import type { Game, ID, Settings } from '../types';
import { countedPairs, privateOf, shownPair } from '../lib/clash';
import { bountyFromRules, critiqueFor } from './critique';
import { handView, rulesList, targetFor } from './model';
import { playerSummary } from '../lib/stats';
import { against, decisionsOf, topReads, trendOf, type ReadInput, type ReadKey } from './reads';

/** The solid VPIP over many hands: the target for the players dealt in, averaged hand by hand. */
export function vpipTargetOf(games: Game[], p: ID): number {
  const ns = games.flatMap((g) => g.hands).flatMap((h) => (!h.missed && !h.excluded && h.log?.dealt.includes(p) ? [targetFor(h.log.dealt.length).vpip] : []));
  return ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : targetFor(6).vpip;
}

/** The graded decisions of one game, kept until the game changes (a saved change makes a new game object): grading a night
    takes a while on a phone. */
const kept = new WeakMap<Game, { key: string; list: ReadInput['decisions'] }>();

const keyOf = (g: Game, me: ID, settings: Settings) => `${me} ${settings.checkCards !== false} ${JSON.stringify(rulesList(g, settings))}`;
/** The games that still need grading, so a screen can grade them one at a time and stay smooth. */
export const ungraded = (games: Game[], me: ID, settings: Settings): Game[] =>
  games.filter((g) => g.playerIds.includes(me) && kept.get(g)?.key !== keyOf(g, me, settings));

/** The graded decisions of the phone owner over many games, from the cards they entered or showed. */
export function gameDecisions(games: Game[], me: ID, settings: Settings): ReadInput['decisions'] {
  return games.flatMap((g) => {
    const key = keyOf(g, me, settings), old = kept.get(g);
    if (old?.key === key) return old.list;
    const list = gradeGame(g, me, settings);
    kept.set(g, { key, list });
    return list;
  });
}

function gradeGame(g: Game, me: ID, settings: Settings): ReadInput['decisions'] {
  if (!g.playerIds.includes(me)) return [];
  const hands = g.hands.filter((h) => !h.missed && !h.excluded && h.log);
  const cards = Object.fromEntries(hands.flatMap((h) => { const c = countedPairs(h, settings.checkCards !== false)[me] ?? (privateOf(h)[me] ? undefined : shownPair(h, me)); return c?.length === 2 ? [[h.n, { cards: c, lvl: null }]] : []; }));
  if (!Object.keys(cards).length) return [];
  // ids stand in for names: only the counts leave this function
  const views = hands.map((h) => handView(g, h, (id) => id));
  return decisionsOf(critiqueFor(views, me, cards, { sb: g.sb, bb: g.bb }, { bounty: bountyFromRules(rulesList(g, settings)) }), g.id);
}

export interface PlayerReads { top: ReturnType<typeof topReads>; trends: Partial<Record<ReadKey, ReturnType<typeof trendOf>>>; plan: ReturnType<typeof against>; logged: number }
/** The reads of one player over the games in view. The phone owner's reads add their own cards; everybody else is read
    from the action at the table. The trend sets the latest game with logged hands against the games before it. */
export function playerReads(games: Game[], p: ID, settings: Settings): PlayerReads {
  const own = settings.me === p;
  const of = (gs: Game[]): ReadInput => ({ s: playerSummary(gs, p), vpipTarget: vpipTargetOf(gs, p), decisions: own ? gameDecisions(gs, p, settings) : [] });
  const mine = games.filter((g) => g.hands.some((h) => !h.missed && !h.excluded && h.log?.dealt.includes(p)));
  const all = of(mine), top = topReads(all), trends: PlayerReads['trends'] = {};
  if (mine.length > 1) {
    const last = of(mine.slice(-1)), before = of(mine.slice(0, -1));
    for (const r of [top.focus, ...top.leaks]) if (r) trends[r.key] = trendOf(r.key, before, last);
  }
  return { top, trends, plan: own ? null : against(all), logged: all.s.logged };
}
