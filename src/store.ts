import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';
import { get as idbGet, set as idbSet, del as idbDel } from 'idb-keyval';
import type { CashOut, Game, GameRules, GameType, Group, Hand, ID, Player, PlayerLook, PlayerStatus, Settings } from './types';
import { uid } from './lib/ids';
import { WATCH, sayStored } from './lib/watch';
import { newCode } from './lib/codes';
import { cashOutUnits, defaultPayoutPercents, hasCashedOut, openTransfers, playerStatus, rebuildTransfers, round2, totalPotMoney } from './lib/calc';

// The spectator window only reads: it never writes the store (src/lib/watch.ts). Every other window tells the
// spectator windows after each write, so they follow within a moment.
const idbStorage: StateStorage = {
  getItem: async (name) => (await idbGet<string>(name)) ?? null,
  setItem: async (name, value) => { if (WATCH) return; await idbSet(name, value); sayStored(); },
  removeItem: async (name) => { if (WATCH) return; await idbDel(name); sayStored(); },
};

/** Opening screen length. 3s lets the logo draw (1.85s) and hold for about a second; splash screens
    longer than about 3 seconds start to feel like a wait. */
export const SPLASH_DEFAULT = 3000;
/** Read by the splash page (index.html) before it paints, so it can skip or set its own length. */
export const SPLASH_KEY = 'felt-splash-ms';
/** Set while a game is live on this phone. The games are in IndexedDB, which a page cannot read before its first paint, so
    app/index.html reads this flag to skip the load screen. It holds no game data. */
export const LIVE_KEY = 'felt-live';

export const DEFAULT_SETTINGS: Settings = {
  theme: 'auto',
  splashMs: SPLASH_DEFAULT,
  minRaise: 'last',
  bounty27: { on: true, win: 'shown', suited: false, amount: 10 },
  rulesPreset: true,
  entryMode: 'bets',
  currency: 'S$',
  unitValue: 0.1,
  sb: 1,
  bb: 2,
  defaultBuyIn: 200,
  tournamentBuyIn: 20,
  startingStack: 10000,
  tags: ['Bad beat', 'Cooler', 'Bluff shown', 'Hero call', 'Ran it twice', 'Hand of the night'],
  markers: { dealer: true, allIn: true, straddle: true, tags: true },
};

export interface NewGameInput {
  type: GameType;
  name: string;
  playerIds: ID[];
  currency: string;
  unitValue: number;
  sb: number;
  bb: number;
  defaultBuyIn: number;
  tournamentBuyIn: number;
  startingStack: number;
  autoBuyIn: boolean;
  groupId?: ID;
  rules: GameRules;
}

export interface BackupData {
  app: 'felt';
  version: 1;
  exportedAt: number;
  players: Player[];
  games: Game[];
  settings: Settings;
  groups?: Group[];
}

interface State {
  players: Player[];
  games: Game[];
  groups: Group[];
  settings: Settings;
  hydrated: boolean;

  saveGroup: (g: Group) => void;
  deleteGroup: (id: ID) => void;
  /** Marks every open payment paid in the closed games of a group: the games tagged with it, or the `gameIds` given (games played by group members only count too). */
  settleGroup: (id: ID, gameIds?: ID[]) => void;

  addPlayer: (name: string) => Player;
  /** Makes a new code for a player (the old one stops working) and marks it as issued. The caller shows or copies it once. */
  issueCode: (id: ID, code?: string) => string;
  revealCode: (id: ID) => void;
  renamePlayer: (id: ID, name: string) => void;
  setPlayerLook: (id: ID, look: PlayerLook) => void;
  setPlayerArchived: (id: ID, archived: boolean) => void;
  deletePlayer: (id: ID) => boolean;

  createGame: (input: NewGameInput) => Game;
  updateGame: (id: ID, fn: (g: Game) => void) => void;
  deleteGame: (id: ID) => void;

  addPlayerToGame: (gameId: ID, playerId: ID, buyIn?: number) => void;
  addBuyIn: (gameId: ID, playerId: ID, amount: number) => void;
  removeBuyIn: (gameId: ID, buyInId: ID) => void;
  setStatus: (gameId: ID, playerId: ID, status: PlayerStatus) => void;
  clockOut: (gameId: ID, playerId: ID, chips: number) => void;
  setCashOut: (gameId: ID, playerId: ID, chips: number | null) => void;
  /** Puts the cash-outs back to a saved list. The count screen uses it to leave without keeping what it filled in. */
  restoreCashOuts: (gameId: ID, cashOuts: CashOut[]) => void;
  bust: (gameId: ID, playerId: ID) => void;
  unbust: (gameId: ID, playerId: ID) => void;
  /** Takes a player who is out back into the game. Cash game with chips left at clock-out: the old cash-out goes and the
      stack resumes at those chips (a count). Cash-out of 0 or none: a default buy-in, never a silent 0 stack.
      Tournament: re-entry. Returns what happened, for the toast. */
  backIn: (gameId: ID, playerId: ID) => { kind: 'resumed' | 'rebuy' | 'reentry' | 'none'; chips: number };

  saveHand: (gameId: ID, hand: Hand) => void;
  deleteHand: (gameId: ID, handId: ID) => void;

  finishGame: (gameId: ID) => void;
  reopenGame: (gameId: ID) => void;
  refreshTransfers: (gameId: ID) => void;
  setTransferResolved: (gameId: ID, transferId: ID, resolved: boolean) => void;

  updateSettings: (patch: Partial<Settings>) => void;
  importBackup: (data: BackupData) => void;
  exportBackup: () => BackupData;
  eraseAll: () => void;
}

const now = () => Date.now();

/** A player gets a code on entering a first game. Players already in a game with no code get one when the data loads. */
function withCodes(players: Player[], games: Pick<Game, 'playerIds'>[]): Player[] {
  const seated = new Set(games.flatMap((g) => g.playerIds));
  return players.some((p) => !p.code && seated.has(p.id)) ? players.map((p) => (p.code || !seated.has(p.id) ? p : { ...p, code: newCode() })) : players;
}

/** A clocked-out cash player comes back with the chips they left with: the cash-out goes (a playing player must not
    keep one, or the stack reads 0 when a later buy-in is deleted), the status turns to playing and a count at `t`
    makes the stack exact. A cash-out of 0 chips goes too (CountChips would read the player as counted at 0). The count
    then reads 0, which resets the stack, so the buy-in that follows is the new stack. Returns the chips left. */
function resumeFromCashOut(g: Game, playerId: ID, t: number): number {
  const had = g.cashOuts.some((c) => c.playerId === playerId);
  const left = cashOutUnits(g, playerId);
  g.cashOuts = g.cashOuts.filter((c) => c.playerId !== playerId);
  g.statusEvents.push({ playerId, status: 'playing', at: t });
  // no cash-out on record (clocked out by status only): the stack stays as the log left it, no count
  if (had) (g.counts ??= []).push({ id: uid(), playerId, chips: Math.max(0, left), at: t });
  return had ? Math.max(0, left) : 0;
}

/** Hands saved with `mine` (the phone owner's cards) move into `private`. */
/** Games saved before rules were set per game read their rules from the settings. Before the House rules preset (1.7.3)
    those settings had no screen and the bounty was off. Data without the preset mark gets those rules written into each
    such game, so a later change of the preset never rewrites an old game. */
function keepOldRules(games: Game[], old: Partial<Settings> | undefined): Game[] {
  if (old?.rulesPreset || !games.some((g) => !g.rules)) return games;
  const rules = { minRaise: old?.minRaise ?? 'last', bounty27: { on: false, win: 'shown' as const, suited: false, amount: 10, ...(old?.bounty27 ?? {}) } };
  return games.map((g) => (g.rules ? g : { ...g, rules }));
}

function withPrivate(games: Game[]): Game[] {
  if (!games.some((g) => g.hands.some((h) => h.mine))) return games;
  return games.map((g) => ({
    ...g,
    hands: g.hands.map((h) => {
      if (!h.mine) return h;
      const { mine, ...rest } = h;
      return { ...rest, private: { ...(h.private ?? {}), [mine.playerId]: mine.cards } };
    }),
  }));
}

export const useStore = create<State>()(
  persist(
    (set, get) => {
      const mutateGame = (id: ID, fn: (g: Game) => void) =>
        set((s) => ({
          games: s.games.map((g) => {
            if (g.id !== id) return g;
            const copy = structuredClone(g);
            fn(copy);
            return copy;
          }),
        }));

      return {
        players: [],
        games: [],
        groups: [],
        settings: DEFAULT_SETTINGS,
        hydrated: false,

        saveGroup: (grp) =>
          set((s) => ({ groups: s.groups.some((x) => x.id === grp.id) ? s.groups.map((x) => (x.id === grp.id ? grp : x)) : [...s.groups, grp] })),
        deleteGroup: (id) =>
          set((s) => ({
            groups: s.groups.filter((x) => x.id !== id),
            games: s.games.map((g) => (g.groupId === id ? { ...g, groupId: undefined } : g)),
          })),
        settleGroup: (id, gameIds) =>
          set((s) => {
            const t = now();
            return {
              games: s.games.map((g) =>
                (gameIds ? gameIds.includes(g.id) : g.groupId === id) && g.status === 'closed' && g.transfers.some((x) => !x.resolved)
                  ? { ...g, transfers: g.transfers.map((x) => (x.resolved ? x : { ...x, resolved: true, resolvedAt: t })) }
                  : g),
            };
          }),

        addPlayer: (name) => {
          const p: Player = { id: uid(), name: name.trim(), createdAt: now() };
          set((s) => ({ players: [...s.players, p] }));
          return p;
        },
        issueCode: (id, chosen) => {
          const code = chosen ?? newCode();
          set((s) => ({ players: s.players.map((p) => (p.id === id ? { ...p, code, codeIssued: true } : p)) }));
          return code;
        },
        revealCode: (id) => set((s) => ({ players: s.players.map((p) => (p.id === id ? { ...p, codeIssued: true } : p)) })),
        renamePlayer: (id, name) =>
          set((s) => ({ players: s.players.map((p) => (p.id === id ? { ...p, name: name.trim() } : p)) })),
        setPlayerLook: (id, look) => set((s) => ({ players: s.players.map((p) => (p.id === id ? { ...p, look } : p)) })),
        setPlayerArchived: (id, archived) =>
          set((s) => ({ players: s.players.map((p) => (p.id === id ? { ...p, archived } : p)) })),
        deletePlayer: (id) => {
          if (get().games.some((g) => g.playerIds.includes(id))) return false;
          set((s) => ({ players: s.players.filter((p) => p.id !== id) }));
          return true;
        },

        createGame: (input) => {
          const t = now();
          const g: Game = {
            id: uid(),
            name: input.name.trim() || (input.type === 'cash' ? 'Cash Game' : 'Tournament'),
            type: input.type,
            status: 'live',
            createdAt: t,
            startedAt: t,
            currency: input.currency,
            unitValue: input.unitValue,
            sb: input.sb,
            bb: input.bb,
            defaultBuyIn: input.defaultBuyIn,
            playerIds: [],
            seats: {},
            buyIns: [],
            cashOuts: [],
            statusEvents: [],
            hands: [],
            expenses: [],
            transfers: [],
            groupId: input.groupId,
            rules: input.rules,
            tournament:
              input.type === 'tournament'
                ? { buyIn: input.tournamentBuyIn, startingStack: input.startingStack, bustOrder: [], payouts: [] }
                : undefined,
          };
          input.playerIds.forEach((pid, i) => {
            g.playerIds.push(pid);
            g.seats[pid] = i + 1;
            g.statusEvents.push({ playerId: pid, status: 'playing', at: t });
            if (input.autoBuyIn || input.type === 'tournament')
              g.buyIns.push({
                id: uid(),
                playerId: pid,
                amount: input.type === 'cash' ? input.defaultBuyIn : input.tournamentBuyIn,
                at: t,
              });
          });
          if (g.tournament && !g.tournament.customPayouts) g.tournament.payouts = suggestPayouts(g);
          set((s) => ({ games: [g, ...s.games], players: withCodes(s.players, [g]) }));
          return g;
        },
        updateGame: mutateGame,
        deleteGame: (id) => set((s) => ({ games: s.games.filter((g) => g.id !== id) })),

        addPlayerToGame: (gameId, playerId, buyIn) =>
          mutateGame(gameId, (g) => {
            const t = now();
            if (!g.playerIds.includes(playerId)) {
              g.playerIds.push(playerId);
              const used = new Set(Object.values(g.seats));
              let seat = 1;
              while (used.has(seat)) seat++;
              g.seats[playerId] = seat;
            }
            g.statusEvents.push({ playerId, status: 'playing', at: t });
            const amount = buyIn ?? (g.type === 'cash' ? g.defaultBuyIn : g.tournament!.buyIn);
            if (amount > 0) g.buyIns.push({ id: uid(), playerId, amount, at: t });
            if (g.tournament && !g.tournament.customPayouts) g.tournament.payouts = suggestPayouts(g);
            set((s) => ({ players: withCodes(s.players, [{ playerIds: [playerId] }]) }));
          }),
        addBuyIn: (gameId, playerId, amount) =>
          mutateGame(gameId, (g) => {
            const t = now();
            let at = t;
            if (playerStatus(g, playerId) === 'out') {
              // the + on a player who is out: the seat wakes up with the chips left at clock-out, then the buy-in adds to them.
              // The buy-in comes 1 ms after the count so that deleting it later leaves the count.
              if (g.type === 'cash') { const n = g.counts?.length ?? 0; resumeFromCashOut(g, playerId, t); if ((g.counts?.length ?? 0) > n) at = t + 1; }
              else g.statusEvents.push({ playerId, status: 'playing', at: t });
            }
            g.buyIns.push({ id: uid(), playerId, amount, at });
            if (g.tournament) {
              g.tournament.bustOrder = g.tournament.bustOrder.filter((p) => p !== playerId);
              if (!g.tournament.customPayouts) g.tournament.payouts = suggestPayouts(g);
            }
          }),
        removeBuyIn: (gameId, buyInId) =>
          mutateGame(gameId, (g) => {
            g.buyIns = g.buyIns.filter((b) => b.id !== buyInId);
            if (g.tournament && !g.tournament.customPayouts) g.tournament.payouts = suggestPayouts(g);
          }),
        setStatus: (gameId, playerId, status) =>
          mutateGame(gameId, (g) => {
            g.statusEvents.push({ playerId, status, at: now() });
          }),
        clockOut: (gameId, playerId, chips) =>
          mutateGame(gameId, (g) => {
            const t = now();
            g.cashOuts.push({ id: uid(), playerId, amount: chips, at: t });
            g.statusEvents.push({ playerId, status: 'out', at: t });
          }),
        setCashOut: (gameId, playerId, chips) =>
          mutateGame(gameId, (g) => {
            const prev = g.cashOuts.filter((c) => c.playerId === playerId);
            g.cashOuts = g.cashOuts.filter((c) => c.playerId !== playerId);
            if (chips !== null)
              g.cashOuts.push({ id: uid(), playerId, amount: chips, at: prev[prev.length - 1]?.at ?? now() });
          }),
        restoreCashOuts: (gameId, cashOuts) =>
          mutateGame(gameId, (g) => {
            g.cashOuts = cashOuts.map((c) => ({ ...c }));
          }),
        bust: (gameId, playerId) =>
          mutateGame(gameId, (g) => {
            const t = g.tournament!;
            if (!t.bustOrder.includes(playerId)) t.bustOrder.push(playerId);
            g.statusEvents.push({ playerId, status: 'out', at: now() });
          }),
        unbust: (gameId, playerId) =>
          mutateGame(gameId, (g) => {
            const t = g.tournament!;
            t.bustOrder = t.bustOrder.filter((p) => p !== playerId);
            g.statusEvents.push({ playerId, status: 'playing', at: now() });
          }),

        backIn: (gameId, playerId) => {
          const g = get().games.find((x) => x.id === gameId);
          if (!g) return { kind: 'none', chips: 0 };
          if (g.type !== 'cash') { get().unbust(gameId, playerId); return { kind: 'reentry', chips: 0 }; }
          const left = hasCashedOut(g, playerId) ? cashOutUnits(g, playerId) : 0;
          if (left > 0) {
            mutateGame(gameId, (x) => { resumeFromCashOut(x, playerId, now()); });
            return { kind: 'resumed', chips: left };
          }
          get().addBuyIn(gameId, playerId, g.defaultBuyIn);
          return { kind: 'rebuy', chips: g.defaultBuyIn };
        },

        saveHand: (gameId, hand) =>
          mutateGame(gameId, (g) => {
            const i = g.hands.findIndex((h) => h.id === hand.id);
            if (i >= 0) g.hands[i] = hand;
            else g.hands.push(hand);
            g.hands.sort((a, b) => a.n - b.n);
          }),
        deleteHand: (gameId, handId) =>
          mutateGame(gameId, (g) => {
            g.hands = g.hands.filter((h) => h.id !== handId);
          }),

        finishGame: (gameId) =>
          mutateGame(gameId, (g) => {
            const t = now();
            for (const pid of g.playerIds)
              if (playerStatus(g, pid) !== 'out') g.statusEvents.push({ playerId: pid, status: 'out', at: t });
            g.status = 'closed';
            g.endedAt = t;
            g.transfers = rebuildTransfers(g);
          }),
        reopenGame: (gameId) =>
          mutateGame(gameId, (g) => {
            // Players who were at the table at Close game (their last 'out' is the close itself) come back seated with the
            // chips they cashed out, as a player back in does. Players who left earlier stay out.
            const closeAt = g.endedAt;
            const t = now();
            if (closeAt !== undefined)
              for (const pid of g.playerIds) {
                if (playerStatus(g, pid) !== 'out') continue;
                const last = [...g.statusEvents].reverse().find((e) => e.playerId === pid);
                if (!last) continue;
                // a clock-out writes its cash-out and its 'out' at the same moment; a count written at the end has no such twin
                const early = g.cashOuts.some((c) => c.playerId === pid && c.at === last.at);
                const atClose = last.at === closeAt || (g.type === 'cash' && g.cashOuts.some((c) => c.playerId === pid) && !early);
                if (!atClose) continue;
                if (g.type === 'cash' && g.cashOuts.some((c) => c.playerId === pid)) resumeFromCashOut(g, pid, t);
                else g.statusEvents.push({ playerId: pid, status: 'playing', at: t });
              }
            if (closeAt !== undefined) g.pauses = [...(g.pauses ?? []), { from: closeAt, to: t }];
            g.status = 'live';
            g.endedAt = undefined;
          }),
        refreshTransfers: (gameId) =>
          mutateGame(gameId, (g) => {
            g.transfers = rebuildTransfers(g);
          }),
        setTransferResolved: (gameId, transferId, resolved) =>
          mutateGame(gameId, (g) => {
            const tr = g.transfers.find((x) => x.id === transferId);
            if (tr) {
              tr.resolved = resolved;
              tr.resolvedAt = resolved ? now() : undefined;
              // a payment set back to unpaid after a later change can cross the open ones: work those out again
              const open = openTransfers(g);
              const crossed = open.some((a) => open.some((b) => a !== b && (a.from === b.to || (a.from === b.from && a.to === b.to))));
              if (!resolved && crossed) g.transfers = rebuildTransfers(g);
            }
          }),

        updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
        // Theme and opening screen are this phone's own preferences: a restore never changes them.
        importBackup: (data) =>
          set((s) => ({
            players: withCodes(data.players, data.games),
            games: keepOldRules(withPrivate(data.games), data.settings),
            groups: data.groups ?? [],
            settings: { ...DEFAULT_SETTINGS, ...data.settings, theme: s.settings.theme, splashMs: s.settings.splashMs, me: s.settings.me, cards: s.settings.cards, palette: s.settings.palette, showMoney: s.settings.showMoney, toastMode: s.settings.toastMode, keepAwake: s.settings.keepAwake, markers: { ...DEFAULT_SETTINGS.markers, ...(data.settings?.markers ?? {}) }, bounty27: { ...DEFAULT_SETTINGS.bounty27, ...(data.settings?.bounty27 ?? {}), ...(data.settings?.rulesPreset ? {} : { on: true }) }, rulesPreset: true },
          })),
        exportBackup: () => {
          const s = get();
          return { app: 'felt', version: 1, exportedAt: now(), players: s.players, games: s.games, groups: s.groups, settings: s.settings };
        },
        eraseAll: () => set((s) => ({ players: [], games: [], groups: [], settings: { ...DEFAULT_SETTINGS, theme: s.settings.theme, splashMs: s.settings.splashMs, cards: s.settings.cards, palette: s.settings.palette, showMoney: s.settings.showMoney, toastMode: s.settings.toastMode, keepAwake: s.settings.keepAwake } })),
      };
    },
    {
      name: 'felt-store',
      version: 1,
      storage: createJSONStorage(() => idbStorage),
      partialize: (s) => ({ players: s.players, games: s.games, groups: s.groups, settings: s.settings }) as unknown as State,
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<State>;
        return {
          ...current,
          ...p,
          players: withCodes(p.players ?? current.players, p.games ?? current.games),
          games: keepOldRules(withPrivate(p.games ?? current.games), p.settings),
          groups: p.groups ?? [],
          settings: {
            ...DEFAULT_SETTINGS,
            ...(p.settings ?? {}),
            // 'system' was the name for 'auto' before the Saturday Signature reskin
            theme: (p.settings?.theme as string) === 'system' || !p.settings?.theme ? 'auto' : p.settings.theme,
            markers: { ...DEFAULT_SETTINGS.markers, ...(p.settings?.markers ?? {}) },
            // data from before the preset had a screen: cash games always started with the bounty on, so it stays on
            bounty27: { ...DEFAULT_SETTINGS.bounty27, ...(p.settings?.bounty27 ?? {}), ...(p.settings?.rulesPreset ? {} : { on: true }) },
            rulesPreset: true,
          },
        };
      },
      onRehydrateStorage: () => () => {
        // write back at once: codes given to older players during the load must be kept, not made again next launch
        const s = useStore.getState();
        useStore.setState({ hydrated: true, players: [...s.players], games: [...s.games] });
      },
    },
  ),
);

/** Keeps LIVE_KEY in step with the games. A spectator window only reads, so it never sets it. */
const keepLive = (s: State) => {
  if (WATCH || !s.hydrated) return;
  try {
    const on = s.games.some((g) => g.status === 'live');
    if (on !== !!localStorage.getItem(LIVE_KEY)) { if (on) localStorage.setItem(LIVE_KEY, '1'); else localStorage.removeItem(LIVE_KEY); }
  } catch { /* private mode, or no storage (tests) */ }
};
useStore.subscribe((s, was) => { if (s.games !== was.games || s.hydrated !== was.hydrated) keepLive(s); });

/** Payouts in money, rounded down to whole currency, remainder to 1st. */
export function suggestPayouts(g: Game): number[] {
  const pool = totalPotMoney(g);
  const pct = defaultPayoutPercents(g.playerIds.length);
  const pays = pct.map((p) => Math.floor((pool * p) / 100));
  const rest = round2(pool - pays.reduce((a, b) => a + b, 0));
  pays[0] = round2(pays[0] + rest);
  return pays;
}

/* The End game count writes its figures to the game as it goes. The cash-outs the game held when the count opened are
   kept on this phone, so leaving without Close game puts them back, even after the app was closed on the count page. */
const COUNT_OPEN = (id: ID) => `felt-count-open:${id}`;
/** Saves the cash-outs at the count's first open. A record already saved (a trip to a hand page, a reload) stays. */
export function rememberCountOpen(g: Game) {
  try { if (localStorage.getItem(COUNT_OPEN(g.id)) === null) localStorage.setItem(COUNT_OPEN(g.id), JSON.stringify(g.cashOuts)); } catch { /* ignore */ }
}
/** Close game keeps the counts: the record goes. */
export function forgetCountOpen(id: ID) {
  try { localStorage.removeItem(COUNT_OPEN(id)); } catch { /* ignore */ }
}
/** The game without the figures of an open count, for the live link: a count in progress is not a cash-out, so viewers
    must not see every stack drop to 0. */
export function withoutOpenCount(g: Game): Game {
  if (g.status === 'closed') return g;
  try { const t = localStorage.getItem(COUNT_OPEN(g.id)); return t === null ? g : { ...g, cashOuts: JSON.parse(t) as CashOut[] }; } catch { return g; }
}
/** Leaving the count without closing: the cash-outs go back to the saved list, if the game is still live. */
export function undoCountOpen(id: ID) {
  let saved: CashOut[] | null = null;
  try { const t = localStorage.getItem(COUNT_OPEN(id)); saved = t === null ? null : JSON.parse(t); } catch { /* ignore */ }
  const g = useStore.getState().games.find((x) => x.id === id);
  if (saved === null || !g) return; // no game yet (data still loading): keep the record for the next try
  forgetCountOpen(id);
  if (g.status !== 'closed') useStore.getState().restoreCashOuts(id, saved);
}

export const useGame = (id: ID | undefined) => useStore((s) => s.games.find((g) => g.id === id));

export function usePlayerName() {
  const players = useStore((s) => s.players);
  return (id: ID | undefined) => players.find((p) => p.id === id)?.name ?? 'Unknown player';
}
