import { describe, expect, it } from 'vitest';
import { gameLedger } from './ledger';
import { gameDataMd } from './dataMd';
import { fixture, name, settings } from './dataMd.fixture';

describe("gameDataMd", () => {
  const g = fixture();
  const md = gameDataMd(g, name, settings);

  it('has the sections in the owner order', () => {
    const at = ['# Potato Day', '## Players', '## Event Ledger', '## Hands', '## Stack Check'].map((s) => md.indexOf(s));
    expect(at.every((x) => x >= 0)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it('holds the game header: name, date, type, blinds, buy-in, unit value, house rules and times', () => {
    expect(md).toContain('| Type | Cash |');
    expect(md).toContain('| Blinds | 1/2 chips (SB/BB) |');
    expect(md).toContain('| Buy-in | 100 chips (default) |');
    expect(md).toContain('| Unit value | 1 chip = S$0.10 |');
    expect(md).toContain('Minimum raise: Last raise');
    expect(md).toContain('7-2 bounty: on, 5 chips from each other player dealt in; Revealed; offsuit only');
    expect(md).toContain('| Started | 2026-11-01 20:00:00 |');
    expect(md).toContain('| Ended | 2026-11-01 21:20:00 |');
  });

  it('lists every player with buy-ins, cash-out, net and money in brackets', () => {
    expect(md).toMatch(/\| 1 \| Ann \| 1 \| 100 \(S\$10\.00\) \| 90 \(S\$9\.00\) \| -10 \(-S\$1\.00\) \|/);
    expect(md).toMatch(/\| 3 \| Cy \| 2 \| 150 \(S\$15\.00\) \| 150 \(S\$15\.00\) \| 0 \(S\$0\.00\) \|/);
    expect(md).toMatch(/\| 2 \| Bo \| 1 \| 100 \(S\$10\.00\) \| 110 \(S\$11\.00\) \| \+10 \(\+S\$1\.00\) \|/);
    expect(md).toContain('Count minus estimate');
  });

  it('lists every ledger event with its ref, time and after-hand number', () => {
    const rows = gameLedger(g, name);
    expect(rows.length).toBeGreaterThan(8);
    for (const r of rows) expect(md).toContain(`| ${r.ref} | `);
    expect(md).toContain('| E1 | 2026-11-01 20:01:00 | 0 | Buy-in | Ann |');
    expect(md).toMatch(/Chip move \(tip\) \| Bo \| Cy \| 3 \|/);
    expect(md).toContain('7-2 bounty');
  });

  it('writes every hand, in order, with its streets, actions and results', () => {
    for (const n of [1, 2, 3]) expect(md).toContain(`### Hand ${n}`);
    expect(md.indexOf('### Hand 1 (Ann)')).toBeLessThan(md.indexOf('### Hand 2 (Bo)'));
    expect(md).toContain('- Button: Ann');
    expect(md).toContain('Stacks at the start: ');
    expect(md).toContain('**Preflop**. Pot at the close: 13');
    expect(md).toContain('**Flop**: 2h 7d Th. Pot at the close: 21');
    expect(md).toContain('SB (Bo) posts SB to 1');
    expect(md).toContain('BTN (Ann) raises to 6 (adds 6, pot ');
    expect(md).toMatch(/Winners: Ann 21/);
    expect(md).toContain('- Cards shown at the table: Bo Ks Kd');
    expect(md).toContain('- Not shown: Ann');
    expect(md).toContain('- 7-2 bounty: Bo won 10 from Ann 5, Cy 5');
    expect(md).toContain('- Pots:');
    expect(md).toContain('- Returned chips: none');
    expect(md).toContain('- Flags: big pot');
    expect(md).toContain('Missed: the hand was played and not recorded');
  });

  it('writes a stack check for every hand, before and after, with the ledger refs after it', () => {
    const check = md.slice(md.indexOf('## Stack Check'));
    for (const n of [1, 2, 3]) expect(check).toContain(`### Hand ${n}`);
    expect(check).toContain('| Player | Dealt in | Before | After | Change |');
    // hand 1: Ann puts in 14 and wins 21: +7; Bo loses 1; Cy loses 6
    expect(check).toMatch(/### Hand 1[\s\S]*\| Ann \| Yes \| 100 \| 107 \| \+7 \|/);
    expect(check).toMatch(/### Hand 1[\s\S]*\| Bo \| Yes \| 100 \| 99 \| -1 \|/);
    expect(check).toMatch(/### Hand 1[\s\S]*\| Cy \| Yes \| 100 \| 94 \| -6 \|/);
    expect(check).toMatch(/Events after this hand: E\d+/);
  });

  it('never carries a private hole card', () => {
    for (const card of ['Qc', 'Jc', '9s', '9c', '8s', '8c']) expect(md).not.toContain(card);
    expect(md).toContain('Ks Kd');
  });

  it('escapes a pipe in a name so a table row holds', () => {
    const out = gameDataMd(g, (id) => (id === 'Ann' ? 'A|nn' : id), settings);
    expect(out).toContain('A\\|nn');
  });
});
