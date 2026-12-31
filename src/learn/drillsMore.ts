/* Seven more kinds of endless practice (30 Dec 2026). Three are choices: facing a raise, bet or check, and the size of a bet.
   Four are counts: who acts, side pots, outs, and the ways to hold a hand. The gameplay critique grades the choices. A hand
   that good players argue about is dealt again, and so is each kind of spot in docs/SCHOOL-SOURCES.md where a lesson and the
   critique differ. Many pots have three or more players, as in a home game. */
import { DECK, SUITS, bestHand } from '../lib/cards';
import type { Card } from '../types';
import { PRE, a1, deal, dealDraw, madeText, many, nameAt, numbers, one, pct, pick, type Rnd } from './drillKit';
import { BB, critiqueOf, handClass, openFrom, raiseSeats, tableOf, type ChoiceSpot, type HandOption, type HandSpot } from './spots';

const V = '23456789TJQKA';
const val = (c: string) => V.indexOf(c[0]) + 2;
const face = (r: string) => (r === 'T' ? '10' : r);
/** "K-10 of two suits", or "8-8". */
const say = (h: string) => `${face(h[0])}-${face(h[1])}${h[2] === 's' ? ' of one suit' : h[2] === 'o' ? ' of two suits' : ''}`;
const join = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
/** UTG is not a seat with an article: "UTG raises", but "the CO raises". */
const the = (p: string) => (p === 'UTG' ? p : `the ${p}`), The = (p: string) => (p === 'UTG' ? p : `The ${p}`);
const COUNT = ['', 'one', 'two', 'three'];
/** Seats in the order of each round. */
const BEFORE = [...PRE, 'BB'], AFTER = ['SB', 'BB', 'UTG', 'HJ', 'CO', 'BTN'];

/** The hand with its grades, or null when the critique does not find exactly one good answer, or not the one meant. */
function graded(s: HandSpot, options: { do: string; why: string }[], right: string): HandSpot | null {
  const out: HandOption[] = [];
  for (const o of options) {
    const g = critiqueOf(s, o.do).g;
    if (!g || (g === 'green') !== (o.do === right)) return null;
    out.push({ do: o.do, g, why: o.why });
  }
  return { ...s, options: out };
}

/* ------------------------------- facing a raise ------------------------------- */

const TOP = ['AA', 'KK', 'QQ', 'AKs', 'AKo'], STRONG = ['AQs', 'AQo', 'AJs', 'KQs'];
/** `want`: go on with the hand, or fold it. */
export function facingDrill(r: Rnd, want: boolean): HandSpot | null {
  const hole = deal(2, r) as [Card, Card], h = handClass(hole), hi = Math.max(...hole.map(val)), lo = Math.min(...hole.map(val));
  const from = pick(PRE.slice(0, 4), r), pos = pick(BEFORE.slice(BEFORE.indexOf(from) + 1), r), to = pick([5, 6, 7], r);
  const pair = h.length === 2, early = from === 'UTG' || from === 'HJ', top = TOP.includes(h), suited = h[2] === 's', bb = pos === 'BB';
  if (want) {
    // small pairs and small suited cards in the SB, and a weak ace in the BB against an early raise, are close
    if (openFrom(h) === 'fold' || (pos === 'SB' && (pair ? hi < 7 : !top && !STRONG.includes(h))) || (bb && early && !pair && lo < 10)) return null;
    // Q-10 or K-J of two suits: a call only from the BB, against a late raise
    if (h[2] === 'o' && !top && h !== 'AQo' && (!bb || early)) return null;
  } else {
    // suited hands, A-J and K-Q are close, and so are the better hands of two suits in the BB
    if (suited || ['AJo', 'KQo'].includes(h) || (bb && (hi >= 12 || hi - lo <= 2))) return null;
    // most of the folds are hands that look good, because those are the hard ones
    if (openFrom(h) === 'fold' && !bb && r() > 0.12) return null;
  }
  // a player who called the raise, so the pot has three players or more. The best hands do not come here: their size is disputed
  const between = BEFORE.slice(BEFORE.indexOf(from) + 1, BEFORE.indexOf(pos)), caller = between.length && !top && r() < 0.5 ? pick(between, r) : null;
  const acts = [...PRE.slice(0, PRE.indexOf(from)).map((p) => `${p} folds`), `${from} raises to ${to}`, ...between.map((p) => (p === caller ? `${p} calls` : `${p} folds`))];
  const s: HandSpot = { kind: 'hand', ask: `${The(from)} raises${caller ? ` and the ${caller} calls` : ''}. What do you do?`, pos, hole, acts: [acts], options: [] };
  const t = tableOf(s), need = pct(t.toCall / (t.pot + t.toCall)), price = `you pay ${t.toCall} into a pot that becomes ${t.pot + t.toCall}, which means that you need to win ${need} of the time`;
  const own = raiseSeats(h).includes(pos) ? `If everybody had folded, you could raise ${say(h)} yourself, but a raise in front of you changes that. ` : '';
  if (top || (!want && !caller && r() < 0.3)) {
    const up = `raises to ${3 * to}`;
    return graded(s, want ? [
      { do: up, why: `A-A, K-K, Q-Q and A-K are the hands to raise back with, because you are ahead of most hands that raise. ${3 * to} is 3 times the raise of ${to}, and that is a good size.` },
      { do: 'folds', why: `You give up ${say(h)}, one of the best hands there is before the flop.` },
    ] : [
      { do: up, why: `When you raise back with ${say(h)}, the weaker hands fold and the better ones stay in, so you build a big pot in which you are behind.` },
      { do: 'folds', why: `${own}${weak(h, hi, lo, early, from)}` },
    ], want ? up : 'folds');
  }
  const good = pair && hi <= 9 ? `A third ${one(hi)} comes on about 1 flop in 8, and then you can win a big pot from somebody who does not see it coming. If it does not come and the flop is high, let the hand go.`
    : pair ? `${say(h)} is often the best hand before the flop, so it is too good to fold. Be careful when a higher card comes on the flop.`
    : bb && !STRONG.includes(h) ? `Your 2 chips are already in. For the rest ${price}, and that is a fair price for ${say(h)}.`
    : !STRONG.includes(h) ? `${say(h)} can make a straight or a flush, and because the ${caller} called too, there are enough chips in the pot to pay for the times that you miss.`
    : `${say(h)} is strong enough to go on, because you are ahead of many hands that raise from ${the(from)}.`;
  return graded(s, want ? [
    { do: 'calls', why: good },
    { do: 'folds', why: pair && hi <= 9 ? `You can afford to pay ${t.toCall} for a chance at three of a kind.` : `${say(h)} is good enough to see a flop with, so a fold gives up too much here.` },
  ] : [
    { do: 'calls', why: `Here ${price}. ${say(h)} is behind most of the hands that raise, and it is hard to play when you hit only a small part of the flop.` },
    { do: 'folds', why: `${own}${weak(h, hi, lo, early, from)}` },
  ], want ? 'calls' : 'folds');
}
const weak = (h: string, hi: number, lo: number, early: boolean, from: string) => (hi >= 13
  ? `Somebody who raises from ${the(from)} often holds ${a1(hi)} too, with a better second card. Then you can pair your ${one(hi)} and still lose a lot of chips.`
  : lo >= 9 ? `Many hands that raise from ${the(from)} have a higher card than yours. Even when you pair your ${one(hi)}, somebody can have the same pair with a better second card.`
  : `${say(h)} is behind almost every hand that raises${early ? ', and a raise from an early seat is usually a strong one' : ''}, so save your chips for a better hand.`);

/* ------------------------------- after the flop ------------------------------- */

/** You raised before the flop, one to three players called, and all of them check to you. `played` = what you did on each earlier street:
    the part of the pot that you bet, or 0 for a check. */
function checkedTo(r: Rnd, hole: [Card, Card], board: Card[], played: number[], crowd: boolean): HandSpot {
  const pos = pick(['CO', 'BTN'], r), to = pick([5, 6, 7, 8], r);
  const limper = crowd && r() < 0.4 ? 'HJ' : null, blinds = !crowd ? ['BB'] : limper ? pick([['SB', 'BB'], ['BB'], ['SB']], r) : ['SB', 'BB'];
  let live = [...blinds, ...(limper ? [limper] : [])];
  const pre = BEFORE.map((p) => (p === limper ? `${p} calls` : p === pos ? `${p} raises to ${to}` : live.includes(p) ? `${p} calls` : `${p} folds`));
  if (limper) pre.push(`${limper} calls`);
  const s: HandSpot = { kind: 'hand', ask: '', pos, hole, board, acts: [pre], options: [] };
  for (const share of played) {
    const checks = live.map((p) => `${p} checks`);
    if (!share) { s.acts.push([...checks, `${pos} checks`]); continue; }
    const bet = Math.round(tableOf(s).pot * share), stay = pick(live, r);
    // in a crowd one of them can fold
    const after = live.map((p) => (p === stay || r() < 0.5 ? `${p} calls` : `${p} folds`));
    s.acts.push([...checks, `${pos} bets ${bet}`, ...after]);
    live = live.filter((p) => after.includes(`${p} calls`));
  }
  s.acts.push(live.map((p) => `${p} checks`));
  const who = live.length === 1 ? `The ${live[0]} checks to you.` : `The ${live.length > 2 ? join(live) : live.join(' and the ')} check to you.`;
  s.ask = `${board.length === 5 ? 'It is the river. ' : board.length === 4 ? 'It is the turn. ' : ''}${who} What do you do?`;
  return s;
}
const suitsOn = (b: Card[]) => Math.max(...SUITS.map((x) => b.filter((c) => c[1] === x).length));
/** Two board cards that one straight can use together. An ace is high and low. */
const near = (b: Card[], gap: number) => { const v = b.flatMap((c) => (val(c) === 14 ? [14, 1] : [val(c)])); return v.some((x, i) => v.some((y, j) => i < j && x !== y && Math.abs(x - y) <= gap)); };
/** The part of all other hands that beats yours now. */
export function beatenBy(hole: Card[], board: Card[]): number {
  const seen = new Set([...hole, ...board]), deck = DECK.filter((c) => !seen.has(c)), mine = bestHand([...hole, ...board])!.score;
  let n = 0, all = 0;
  for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) { all++; if (bestHand([...board, deck[i], deck[j]])!.score > mine) n++; }
  return n / all;
}

/** `want`: bet, or check. */
export function betDrill(r: Rnd, want: boolean): HandSpot | null {
  const n = pick([3, 3, 4, 5], r), c = deal(2 + n, r), hole = c.slice(0, 2) as [Card, Card], board = c.slice(2);
  if (openFrom(handClass(hole)) === 'fold' || new Set(board.map((x) => x[0])).size < n) return null;
  const at = nameAt(hole, board), river = n === 5;
  // three cards of one suit on the board: only a flush of your own is clear
  if (suitsOn(board) >= 3 && at !== 10) return null;
  if (want) {
    // two pair or better on any street, and top pair or an overpair against one player before the river
    if (at < 4 || at === 7 || (river && at < 6) || beatenBy(hole, board) > (river ? 0.06 : 0.1)) return null;
  } else if (!(river && at === 3) && !(n === 3 && at === 0)) return null;
  const crowd = at === 0 || (at !== 4 && at !== 5 && r() < 0.65);
  // a pair that loses to too few hands could still bet
  if (!want && river && beatenBy(hole, board) < 0.2) return null;
  const s = checkedTo(r, hole, board, n === 3 ? [] : want ? (n === 4 ? [0.5] : [0.5, 0.5]) : pick([[0, 0], [0.4, 0]], r), crowd);
  const { pot, live } = tableOf(s), others = live.length - 1, bet = Math.max(BB, Math.round(pot / 2));
  const made = madeText(bestHand([...hole, ...board])!), do_ = `bets ${bet}`;
  if (want) {
    const pays = at >= 6 ? 'a hand as weak as one pair can still call' : 'a smaller pair can still call';
    return graded(s, [
      { do: 'checks', why: `You have ${made}, and you win nothing extra when you check. ${river ? 'There is no later street to bet on, so this is your last chance to be paid.' : 'The others also see the next card for free, and it can help them.'}` },
      { do: do_, why: `You have ${made}, and ${pays}. ${bet} is about half of the ${pot} chips in the pot, which is a price that worse hands often pay.` },
    ], do_);
  }
  return graded(s, at === 0 ? [
    { do: 'checks', why: `You have ${made}, and ${COUNT[others]} other players are still in, so there is a good chance that one of them has a pair. Look at the next card for free.` },
    { do: do_, why: `A bluff works only when ${others === 2 ? 'both' : 'all three'} of them fold, and with this many players somebody usually has something to call with.` },
  ] : [
    { do: 'checks', why: `You have ${made}, and there is a higher card on the board. It can win when the cards are shown, and a check gets you there without paying more.` },
    { do: do_, why: 'Ask who would call. The hands that you beat mostly fold, and the hands that stay in mostly beat you, so the bet wins little and can lose a lot.' },
  ], 'checks');
}

/** Top pair or an overpair on a board that is clearly dry or clearly wet. Three of a kind stays out: the critique wants more there than the lesson.
    `want`: wet. */
export function sizeDrill(r: Rnd, want: boolean): HandSpot | null {
  const n = want && r() < 0.5 ? 4 : 3, c = deal(2 + n, r), hole = c.slice(0, 2) as [Card, Card], board = c.slice(2);
  if (openFrom(handClass(hole)) === 'fold' || new Set(board.map((x) => x[0])).size < n) return null;
  const two = suitsOn(board);
  if (want ? two !== 2 || !near(board, 2) : two > 1 || near(board, 4)) return null;
  const at = nameAt(hole, board);
  if ((at !== 4 && at !== 5) || beatenBy(hole, board) > 0.1) return null;
  const s = checkedTo(r, hole, board, n === 4 ? [0.6] : [], r() < 0.6), pot = tableOf(s).pot;
  const plan: [number, string][] = want
    ? [[1 / 6, 'about a sixth of the pot'], [2 / 3, 'about two thirds of the pot'], ...(r() < 0.5 ? [[2, 'about twice the pot'] as [number, string]] : [])]
    : [...(r() < 0.5 ? [[1 / 9, 'about a ninth of the pot'] as [number, string]] : []), [1 / 3, 'about a third of the pot'], [1, 'the full pot'], [2, 'twice the pot']];
  const list = plan.slice(0, 3).map(([share, text]) => ({ share, text, bet: Math.round(pot * share) }));
  if (list.length < 3) list.push({ share: 1.5, text: 'about one and a half times the pot', bet: Math.round(pot * 1.5) });
  // the smallest bet is the BB, and a rounded bet must still be the share that the text names
  if (list.some((x) => x.bet < BB || Math.abs(x.bet / pot - x.share) > 0.035)) return null;
  const right = want ? 2 / 3 : 1 / 3, made = madeText(bestHand([...hole, ...board])!);
  const why = (x: (typeof list)[number]) => (x.share === right
    ? want ? `The pot is ${pot}, so ${x.bet} is ${x.text.replace('of the pot', 'of it')}. Two cards of one suit and cards close together give the others many draws, and at this size they pay for the next card. Worse pairs can still call you.`
      : `The pot is ${pot}, so ${x.bet} is ${x.text.replace('of the pot', 'of it')}. Few cards on this board can hurt you, so you do not need a big bet, and a worse pair is happy to call a small one.`
    : x.share < right ? `The pot is ${pot}, so ${x.bet} is only ${x.text.replace('of the pot', 'of it')}. ${want ? 'Anybody with a draw gets a very cheap look at the next card.' : 'A worse pair would pay more than that, so you win too little with a good hand.'}`
      : `A bet of ${x.bet} is ${x.text}. Most of the worse hands fold, and the hands that still call often beat ${made}.`);
  return graded({ ...s, ask: s.ask.replace('What do you do?', 'How much do you bet?') }, list.map((x) => ({ do: `bets ${x.bet}`, why: why(x) })), `bets ${list.find((x) => x.share === right)!.bet}`);
}

/* ------------------------------- whose turn ------------------------------- */

/** The label of a seat. The table picture says You at your own seat. */
const seat = (p: string, me: string) => (p === me ? `You (${p})` : p);
export function turnDrill(r: Rnd, w: number): ChoiceSpot | null {
  const pos = pick(BEFORE, r);
  const you = (p: string) => (p === pos ? 'you' : the(p)), You = (p: string) => (p === pos ? 'You' : The(p)), have = (p: string) => (p === pos ? 'have' : 'has');
  let hand: NonNullable<ChoiceSpot['hand']>, right: string, wrong: [string, string][], ask: string, why: string, board: Card[] | undefined;
  if (w < 0.6) {
    // a new street: the first or the last of three or four players
    const raiser = pick(PRE.slice(0, 4), r), rest = BEFORE.slice(BEFORE.indexOf(raiser) + 1), callers = rest.filter(() => r() < 0.6);
    if (callers.length < 2 || callers.length > 3) return null;
    const live = AFTER.filter((p) => p === raiser || callers.includes(p));
    if (!live.includes(pos)) return null;
    const first = w < 0.35, turn = r() < 0.4;
    board = deal(turn ? 4 : 3, r);
    right = first ? live[0] : live[live.length - 1];
    hand = { pos, acts: [[...PRE.slice(0, PRE.indexOf(raiser)).map((p) => `${p} folds`), `${raiser} raises to 6`, ...rest.map((p) => (callers.includes(p) ? `${p} calls` : `${p} folds`))], ...(turn ? [live.map((p) => `${p} checks`)] : []), []] };
    ask = `Who acts ${first ? 'first' : 'last'} on the ${turn ? 'turn' : 'flop'}?`;
    const order = `After the flop, the betting starts at the SB and goes round to the BTN. The players still in act in this order: ${join(live.map((p) => (p === pos ? `you (${p})` : p)))}.`;
    why = order;
    wrong = live.filter((p) => p !== right).map((p) => [p, p === raiser ? `${You(p)} raised before the flop, but that does not change the order. ${order}` : order]);
    // a player who folded, when only three are in
    const gone = first ? AFTER.find((p) => !live.includes(p)) : [...AFTER].reverse().find((p) => !live.includes(p));
    if (wrong.length === 2 && gone) wrong.push([gone, `${The(gone)} folded before the flop. ${order}`]);
  } else {
    // the next player before the flop, in the middle of the round or after a second raise
    const again = w >= 0.8, a = pick(PRE.slice(0, 3), r), later = BEFORE.slice(BEFORE.indexOf(a) + 1);
    const b = again ? pick(later, r) : null, stop = again ? null : pick(later.slice(0, -1), r);
    const upTo = again ? later : later.slice(0, later.indexOf(stop!) + 1);
    const calls = upTo.filter((p) => p !== b && (!b || BEFORE.indexOf(p) < BEFORE.indexOf(b)) && r() < 0.4);
    const acts = [...PRE.slice(0, PRE.indexOf(a)).map((p) => `${p} folds`), `${a} raises to 6`, ...upTo.map((p) => (p === b ? `${p} raises to 20` : calls.includes(p) ? `${p} calls` : `${p} folds`))];
    right = again ? a : later[later.indexOf(stop!) + 1];
    hand = { pos, acts: [acts] };
    const out = BEFORE.filter((p) => acts.includes(`${p} folds`));
    if (out.includes(pos)) return null;
    ask = 'Who acts next?';
    why = again ? `${You(b!)} raised again, so everybody still in has to answer. All the players after ${you(b!)} have folded, so the action goes back to ${you(a)}, because the first raise came from there.`
      : `The action goes round to the left, so after ${you(stop!)} it is ${right === pos ? 'your turn' : `up to ${the(right)}`}. ${right === 'BB' ? 'The BB has 2 chips in, but still has to answer the raise.' : right === 'SB' ? 'The blinds act last before the flop.' : 'Everybody gets a turn to answer the raise.'}`;
    const told = (p: string): string => (out.includes(p) ? `${The(p)} folded and has no more turns in this hand.` : p === b ? `${You(p)} made the last raise, so the others have to answer it first.` : p === a ? `${You(a)} raised. The players who have not acted yet answer first.`
      : again ? `${You(p)} only called the first raise and ${have(p)} to answer the second one too, but ${you(a)} ${a === pos ? 'come' : 'comes'} before.` : calls.includes(p) ? `${You(p)} ${have(p)} already called and ${p === pos ? 'do' : 'does'} not act again unless somebody raises.` : `${You(p)} ${p === pos ? 'do' : 'does'} get a turn, but ${you(right)} ${right === pos ? 'come' : 'comes'} first.`);
    wrong = BEFORE.filter((p) => p !== right).map((p): [string, string] => [p, told(p)]).sort((x, y) => Number(out.includes(x[0])) - Number(out.includes(y[0]))).slice(0, 3);
  }
  const options = [...wrong.map(([p, t]) => ({ p, right: false, t })), { p: right, right: true, t: why }].sort((x, y) => BEFORE.indexOf(x.p) - BEFORE.indexOf(y.p));
  return { kind: 'choice', ask, hand, ...(board ? { board } : {}), options: options.map((o) => ({ label: seat(o.p, pos), ...(o.right ? { right: true } : {}), why: o.t })) };
}

/* ------------------------------- side pots ------------------------------- */

/** Before the flop with only the BTN, the SB and the BB in, so no other chips are in the pot. */
export function sidesDrill(r: Rnd, w: number): ChoiceSpot | null {
  const [a, b, c] = [pick([15, 20, 25, 30, 40, 50], r), pick([45, 60, 70, 80, 90, 100], r), pick([0, 0, 20, 30, 50], r)].map((v, i, all) => (i === 2 ? all[1] + v : v));
  if (a >= b) return null;
  // b is the smaller of the two bigger stacks. The player with more chips either covers it (c > b) or only calls
  const main = a * 3, side = (b - a) * 2, over = c - b, chips = (v: number) => `${v} chips`;
  const steps = ['UTG, the HJ and the CO fold.', `You are on the BTN and go all-in for ${a}.`, `The SB goes all-in for ${over ? c : b}.`, over ? `The BB calls with the ${b} that they have left.` : `The BB calls ${b}.`];
  const sum: [string, number][] = [['Main pot', main], ['Side pot', side], ...(over ? [['Goes back', over] as [string, number]] : [])];
  const back = over ? ` The last ${over} of the SB go back, because nobody can match them.` : '';
  const make = (ask: string, options: ChoiceSpot['options'] | null): ChoiceSpot | null => options && { kind: 'choice', ask, steps, sum, options };
  if (w < 0.35) return make('How many chips can you win, your own included?', numbers(main, [[a * 2, `You forgot your own ${a}, which are in the main pot too.`], [a + b + c, `That is every chip that went in, but you can win only ${a} from each player.`]], `You put in ${a}, so you can win ${a} from each of the three players, your own chips included. 3 x ${a} = ${main}.`, chips));
  if (w < 0.7) return make('How big is the side pot?', numbers(side, [[b - a, `That is what one of them puts in the side pot. The other one puts in the same.`], [over ? c - a + b - a : b * 2, over ? `You counted the last ${over} chips of the SB too, but nobody can match those.` : `The first ${a} chips of each player are in the main pot, so take them off first.`]], `The first ${a} chips of each player make the main pot. The SB and the BB each have ${b - a} more in, so the side pot is 2 x ${b - a} = ${side}.${back}`, chips));
  if (w < 0.8 && over) return make('How many chips does the SB take back before the cards are shown?', numbers(over, [[c - a, `You compared the SB with yourself, but the BB can match up to ${b}.`], [0, `The BB has only ${b}, so a part of the ${c} cannot be matched.`]], `The most that another player can match is the ${b} of the BB. ${c} - ${b} = ${over}, and nobody can win those chips.`, chips));
  // who gets what: the order of the three hands
  const best = pick(['you', 'SB', 'BB'], r), second = best === 'you' ? pick(['SB', 'BB'], r) : best === 'SB' ? 'BB' : 'SB';
  const q = [...steps, best === 'you' ? `You show the best hand, and the ${second} has the second best.` : `The ${best} shows the best hand, and you have the second best.`];
  const other = best === 'you' ? second : best;
  const options = [
    { label: `You win all ${main + side}`, right: false, why: `You put in only ${a}, so the ${side} in the side pot are not yours to win, whatever you hold.` },
    { label: `You win ${main}, the ${other} wins ${side}`, right: best === 'you', why: best === 'you' ? `Your hand is the best, so you win the main pot of ${main}. The SB and the BB play for the side pot, and the ${other} has the better hand of those two.` : `The ${best} beats you, so the main pot is not yours either.` },
    { label: `The ${other} wins all ${main + side}`, right: best !== 'you', why: best === 'you' ? `Your hand beats the ${other}, so the main pot is yours.` : `The ${best} has the best hand and paid into both pots, so both go to the ${best}. Second best wins nothing here.` },
  ];
  return { kind: 'choice', ask: 'Who wins what?', steps: q, sum, options: options.map(({ right, ...o }) => ({ ...o, ...(right ? { right: true } : {}) })) };
}

/* ------------------------------- outs ------------------------------- */

const OUTS = [4, 8, 9, 12, 15];
const DRAWS: Record<number, string> = { 4: 'a straight draw with one gap', 8: 'a straight draw with two values that fit', 9: 'a flush draw', 12: 'a flush draw and a straight draw with one gap', 15: 'a flush draw and a straight draw with two values that fit' };
/** `w`: which of the five usual draws, so each one comes equally often. */
export function outsDrill(r: Rnd, w: number): ChoiceSpot | null {
  const want = OUTS[Math.floor(w * OUTS.length)], d = dealDraw(r, (suited) => suited === want >= 9);
  if (!d || d.outs !== want) return null;
  const vals = [...new Set(d.helps.filter((c) => c[1] !== d.suit).map(val))].sort((x, y) => x - y).map((v) => many(v)), line = want - d.flush, full = vals.length * 4;
  const both = line > 0 && d.flush > 0;
  const why = both ? `There are ${d.flush} cards left of your suit, and they give you a flush. The ${join(vals)} give you a straight, and there are ${full} of them, but ${full - line === 1 ? 'one is' : 'two are'} of your suit and already counted. That makes ${d.flush} + ${line} = ${want}.`
    : d.flush ? 'There are 13 cards of each suit and you can see 4 of yours, so 9 are left.' : `The ${join(vals)} complete your straight, and there are 4 ${vals.length > 1 ? 'of each in the deck. 2 x 4 = 8' : 'of them in the deck'}.`;
  const wrong: Record<number, [number, string][]> = {
    4: [[8, 'You would have 8 with two values that complete the straight, but here only one of them does.'], [1, 'One value fits, but there are 4 cards of that value, one in each suit.']],
    8: [[4, 'You counted only one end. Two different values complete this straight.'], [2, 'Two values fit, but there are 4 cards of each.']],
    9: [[13, 'There are 13 cards of your suit in the deck, but you can already see 4 of them.'], [11, 'You took away only your own two cards. The two on the board are gone as well.']],
    12: [[9, 'You counted only the flush, and there are cards that make a straight too.'], [13, 'You counted one card twice, because it completes the straight and the flush at once.']],
    15: [[9, 'You counted only the flush, and there are cards that make a straight too.'], [17, 'You counted two cards twice, because they complete the straight and the flush at once.']],
  };
  const options = numbers(want, wrong[want], why, String);
  return options && { kind: 'choice', ask: `You have ${DRAWS[want]}. How many cards complete it?`, hole: d.hole, board: d.board, ...(both ? { sum: [['For the flush', d.flush], ['More for the straight', line], ['Outs', want]] as [string, number][] } : {}), bars: [{ label: 'You hit on the next card', v: want / (52 - d.cards.length), tone: 'good' }], options };
}

/* ------------------------------- ways ------------------------------- */

/** How many ways are left for another player to hold two values, when `seen` cards are gone. */
export function waysOf(x: number, y: number, seen: Card[]): number {
  const left = (v: number) => 4 - seen.filter((c) => val(c) === v).length;
  return x === y ? (left(x) * (left(x) - 1)) / 2 : left(x) * left(y);
}
export function waysDrill(r: Rnd, w: number): ChoiceSpot | null {
  const x = pick([14, 14, 13, 13, 12, 11, 10], r), y = w < 0.45 ? x : pick([14, 13, 12, 11, 10, 9], r);
  if (y > x || (w >= 0.45 && x === y)) return null;
  const c = deal(5, r), withHole = r() < 0.6, hole = c.slice(0, 2) as [Card, Card], board = c.slice(2), seen = withHole ? c : board;
  // no made hand of your own: its picture would answer another question
  if (new Set(seen.map((k) => k[0])).size < seen.length) return null;
  const gone = (v: number) => seen.filter((k) => val(k) === v).length, a = 4 - gone(x), b = 4 - gone(y), hits = gone(x) + (x === y ? 0 : gone(y));
  // most questions have a card that takes ways away
  if (!hits && r() > 0.03) return null;
  const pair = x === y, name = `${face(V[x - 2])}-${face(V[y - 2])}`, all = pair ? 6 : 16, now = waysOf(x, y, seen);
  const where = (v: number) => { const k = seen.find((q) => val(q) === v)!; return withHole && hole.includes(k) ? 'in your hand' : 'on the board'; };
  const lost = hits ? `You can see ${join([x, ...(pair ? [] : [y])].filter(gone).map((v) => `${a1(v)} ${where(v)}`))}` : `You can see no ${one(x)}${pair ? '' : ` and no ${one(y)}`}`;
  const why = pair ? `${lost}, so ${a} ${many(x)} are left. ${a === 4 ? 'You can put 4 cards together in pairs in 6 ways.' : 'You can put 3 cards together in pairs in only 3 ways.'}`
    : `${lost}, so ${a} ${many(x)} and ${b} ${many(y)} are left. Each ${one(x)} can go with each ${one(y)}, and ${a} x ${b} = ${now}.`;
  const wrong: [number, string][] = pair
    ? [[now === 6 ? 3 : 6, now === 6 ? `It would be 3 if you could see one of the ${many(x)}.` : `That is before you see any cards. One of the ${many(x)} is gone now.`], [a, `That is the number of ${many(x)} that are left, but a pair needs two of them.`]]
    : [[now === 16 ? 12 : 16, now === 16 ? `It would be 12 if you could see one of the ${many(x)} or the ${many(y)}.` : 'That is before you see any cards, with 4 of each value left.'], [now === 9 ? 12 : now === 12 ? 9 : 8, now === 12 ? 'It would be 9 if one card of each value were gone, but here you can see only one of them.' : now === 9 ? 'You took away only one card, but one of each value is gone.' : 'You added 4 and 4, but each card of one value can go with each card of the other, so you multiply.'], ...(now === 16 ? [] : [[a + b, `You added ${a} and ${b}, but each ${one(x)} can go with each ${one(y)}, so you multiply.`] as [number, string]])];
  // with three left, the count of cards and the count of pairs are the same number
  const list = wrong.filter(([v]) => v !== now);
  if (pair && now === 3) list.push([1, `That is what is left when you can see two of the ${many(x)}.`]);
  const options = numbers(now, list, why, (v) => `${v} way${v === 1 ? '' : 's'}`);
  return options && { kind: 'choice', ask: `How many ways are left for another player to hold ${name}?`, ...(withHole ? { hole } : {}), board, sum: hits ? [['With no cards seen', all], ['Now', now]] : [[name, now]], options };
}
