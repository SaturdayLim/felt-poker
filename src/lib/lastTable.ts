import type { Game, ID, Player } from '../types';

/** The players of the latest game, in seat order, without the ones hidden from new games. Null below 2 players. */
export function lastTable(games: Game[], players: Pick<Player, 'id' | 'archived'>[]): { game: Game; ids: ID[] } | null {
  const game = games.reduce<Game | null>((a, g) => (!a || g.startedAt > a.startedAt ? g : a), null);
  if (!game) return null;
  const open = new Set(players.filter((p) => !p.archived).map((p) => p.id));
  const ids = game.playerIds.filter((p) => open.has(p)).sort((a, b) => (game.seats[a] ?? 99) - (game.seats[b] ?? 99));
  return ids.length >= 2 ? { game, ids } : null;
}
