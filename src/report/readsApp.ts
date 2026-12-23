/* The app side of the player reads (src/report/reads.ts): the figures over many games. Kept apart from reads.ts, so the
   report template does not carry the game model. */
import type { Game, ID, Settings } from '../types';
import { countedPairs } from '../lib/clash';
import { bountyFromRules, critiqueFor } from './critique';
import { handView, rulesList, targetFor } from './model';
import { decisionsOf, type ReadInput } from './reads';

/** The solid VPIP over many hands: the target for the players dealt in, averaged hand by hand. */
export function vpipTargetOf(games: Game[], p: ID): number {
  const ns = games.flatMap((g) => g.hands).flatMap((h) => (!h.missed && !h.excluded && h.log?.dealt.includes(p) ? [targetFor(h.log.dealt.length).vpip] : []));
  return ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : targetFor(6).vpip;
}

/** The graded decisions of the phone owner over many games, from the cards they entered or showed. */
export function gameDecisions(games: Game[], me: ID, settings: Settings): ReadInput['decisions'] {
  return games.flatMap((g) => {
    if (!g.playerIds.includes(me)) return [];
    const hands = g.hands.filter((h) => !h.missed && !h.excluded && h.log);
    const cards = Object.fromEntries(hands.flatMap((h) => { const c = countedPairs(h, settings.checkCards !== false)[me]; return c?.length === 2 ? [[h.n, { cards: c, lvl: null }]] : []; }));
    if (!Object.keys(cards).length) return [];
    // ids stand in for names: only the counts leave this function
    const views = hands.map((h) => handView(g, h, (id) => id));
    return decisionsOf(critiqueFor(views, me, cards, { sb: g.sb, bb: g.bb }, { bounty: bountyFromRules(rulesList(g, settings)) }), g.id);
  });
}
