import { describe, expect, it } from 'vitest';
import { DECK } from '../../lib/cards';
import { tableOf, type ChoiceSpot } from '../spots';
import { checkLesson, equityOf, icm, near, score } from './check';
import { LESSON, MORE } from './finaltable';

const PRIZES = [50, 30, 20];
const worth = (stacks: number[], i: number) => icm(stacks, PRIZES)[i];
/** Hands that a sensible player puts all their chips in with, and the wider set of a short stack. */
const PUSH = ['22', '33', '44', '55', '66', '77', '88', '99', 'TT', 'JJ', 'QQ', 'KK', 'AA', 'AK', 'AQ', 'AJ', 'AT', 'A9', 'A8', 'KQ', 'KJ', 'QJs', 'KTs'];
const SHORT = [...PUSH, 'A7', 'A6', 'A5', 'A4', 'A3', 'A2', 'KT', 'QJ', 'QT', 'JT', 'K9s', 'K8s', 'Q9s', 'J9s', 'T9s'];

/** You (20 chips, BB) against a BTN all-in for 60 and a SB all-in for 120: what folding and calling are worth. */
function threeWay(me: string, n = 40000) {
  const mine = me.split(' '), d = (DECK as string[]).filter((c) => !mine.includes(c));
  const range = d.flatMap((a, i) => d.slice(i + 1).filter((b) => PUSH.some((h) => ((a[0] === h[0] && b[0] === h[1]) || (a[0] === h[1] && b[0] === h[0])) && (h[2] !== 's' || a[1] === b[1]))).map((b) => [a, b]));
  let seed = 11, call = 0, fold = 0, chips = 0, wins = 0;
  const rnd = (k: number) => { seed = (seed * 48271) % 2147483647; return seed % k; };
  for (let i = 0; i < n; i++) {
    let t: string[], s: string[];
    do { t = range[rnd(range.length)]; s = range[rnd(range.length)]; } while (new Set([...mine, ...t, ...s]).size < 6);
    const used = new Set([...mine, ...t, ...s]), board: string[] = [];
    while (board.length < 5) { const x = (DECK as string[])[rnd(52)]; if (!used.has(x)) { used.add(x); board.push(x); } }
    const [u, b, sb] = [mine, t, s].map((h) => score([...h, ...board].join(' ')));
    // fold: your 2 chips stay in the pot of the other two
    fold += b > sb ? worth([122, 60, 18], 2) : b < sb ? worth([0, 182, 18], 2) : worth([61, 121, 18], 2);
    // call: a main pot of 60 for all three, a side pot of 80 for the BTN and the SB, and 60 that nobody matched go back to the SB
    const top = Math.max(u, b, sb), w = [u, b, sb].map((x) => (x === top ? 1 : 0)), k = w[0] + w[1] + w[2];
    const you = (60 * w[0]) / k, btn = (60 * w[1]) / k + (b > sb ? 80 : b === sb ? 40 : 0), big = 60 + (60 * w[2]) / k + (sb > b ? 80 : sb === b ? 40 : 0);
    // without a chip you finish third, also when the BTN goes out with you, because you started with fewer chips
    call += you === 0 ? PRIZES[2] : worth([btn, big, you], 2);
    chips += you - 18;
    if (u === top && k === 1) wins++;
    if (Math.abs(you + btn + big - 200) > 0.001) throw new Error(`chips: ${you + btn + big}`);
  }
  return { call: call / n, fold: fold / n, chips: chips / n, wins: wins / n };
}

describe('finaltable', () => {
  checkLesson('finaltable', LESSON, MORE);
  it('the figures with the big stack and the short stack are right', () => {
    const [q1, , q3, q4] = LESSON.spots as ChoiceSpot[];
    // 200 chips: 20 (BTN), 120 (SB), 60 (you). Card 1: 34 now, 36 when the big stack knocks out the short one
    near(worth([20, 120, 60], 2), 34, 0.3);
    near(worth([0, 140, 60], 2), 36, 0.01);
    // question 1: fold leaves 58, a lost call is third (20), a won call gives 120 of the chips
    expect(tableOf(q1.hand!)).toMatchObject({ toCall: 118 });
    const fold = worth([20, 122, 58], 2), win = worth([20, 60, 120], 2);
    near(fold, 34, 0.5);
    near((fold - 20) / (win - 20), 0.64, 0.01);
    expect(win - fold).toBeLessThan((fold - 20) * 0.7);
    near(equityOf('As Jd', PUSH, '', 20000), 0.5, 0.02);
    // plain chips would call: 58 to win a pot of 120
    expect(equityOf('As Jd', PUSH)).toBeGreaterThan(58 / 120);
    // question 4
    expect(equityOf('Ac Ad', PUSH)).toBeGreaterThan(0.8);
    // question 3 and card 3: the short stack all-in alone
    expect(tableOf(q3.hand!)).toMatchObject({ pot: 23, toCall: 18 });
    const f = worth([23, 119, 58], 2), w = worth([0, 119, 81], 2), l = worth([41, 119, 40], 2);
    near((f - l) / (w - l), 0.45, 0.01);
    expect(tableOf(MORE[2].hand!)).toMatchObject({ toCall: 18 });
    for (const h of ['As Jd', 'Ad Th']) for (const r of [SHORT, PUSH]) expect(equityOf(h, r, '', 20000), h).toBeGreaterThan(0.45);
    // against a player who waits for big hands, a weak ace is not enough
    expect(equityOf('As 5d', ['99', 'TT', 'JJ', 'QQ', 'KK', 'AA', 'AK', 'AQ'])).toBeLessThan(0.45);
    // A-10 is far from enough against the big stack
    expect(equityOf('Ad Th', PUSH)).toBeLessThan(0.6);
  });
  it('the figures with two bigger stacks all-in are right', () => {
    // the example and card 2: a call with 9-9 wins chips but loses prize money
    const nines = threeWay('9s 9d');
    expect(nines.chips).toBeGreaterThan(2);
    expect(nines.fold).toBeGreaterThan(nines.call);
    near(nines.wins, 0.38, 0.015);
    near(threeWay('Ts Th').wins, 0.42, 0.015);
    // question 2
    const kq = threeWay('Kh Qs');
    expect(kq.fold - kq.call).toBeGreaterThan(1);
    near(kq.wins, 0.27, 0.015);
    // the rule: fold up to Q-Q, call with K-K and A-A
    for (const h of ['9s 9d', 'Ts Th', 'As Jd', 'Ac Kd', 'Qc Qd']) { const r = threeWay(h); expect(r.fold, h).toBeGreaterThan(r.call); }
    for (const h of ['Kc Kd', 'Ac Ad']) { const r = threeWay(h); expect(r.call, h).toBeGreaterThan(r.fold); }
    // SB wins: the BTN is out and you have at least 30
    expect(worth([0, 182, 18], 2)).toBeGreaterThanOrEqual(30);
  }, 300000);
});
