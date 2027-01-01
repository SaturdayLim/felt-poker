import { describe, expect, it } from 'vitest';
import type { Game } from '../types';
import { reminderText, settleText } from './settleText';

const game = (over: Partial<Game> = {}): Game => ({
  id: 'g', name: 'Potato Day', type: 'cash', status: 'closed', createdAt: 0, startedAt: new Date(2026, 10, 1, 20).getTime(), currency: 'S$', unitValue: 0.1, sb: 1, bb: 2, defaultBuyIn: 200,
  playerIds: ['a', 'b', 'c'], seats: { a: 1, b: 2, c: 3 }, buyIns: ['a', 'b', 'c'].map((p) => ({ id: p, playerId: p, amount: 200, at: 1 })),
  cashOuts: [{ playerId: 'a', amount: 350, at: 2 }, { playerId: 'b', amount: 100, at: 2 }, { playerId: 'c', amount: 150, at: 2 }] as unknown as Game['cashOuts'],
  statusEvents: [], hands: [], expenses: [], transfers: [{ id: '1', from: 'b', to: 'a', amount: 10, resolved: false }, { id: '2', from: 'c', to: 'a', amount: 5, resolved: false }], ...over,
});
const name = (id: string) => ({ a: 'Mike', b: 'Nat', c: 'Eve' }[id] ?? id);

describe('reminderText', () => {
  it('asks one player for what is still open, and leaves everyone else out', () => {
    expect(reminderText(game(), name, 'b')).toBe('Hi Nat, you still owe Mike S$10.00 from Potato Day (1 Nov 2026).');
    expect(reminderText(game(), name, 'a')).toBe('');
  });
  it('lists two payments with their total, without the paid ones', () => {
    const g = game({ transfers: [{ id: '1', from: 'b', to: 'a', amount: 10, resolved: false }, { id: '2', from: 'b', to: 'c', amount: 5.5, resolved: false }] });
    expect(reminderText(g, name, 'b')).toBe('Hi Nat, you still owe S$15.50 from Potato Day (1 Nov 2026):\nMike S$10.00\nEve S$5.50');
    g.transfers[0].resolved = true;
    expect(reminderText(g, name, 'b')).toBe('Hi Nat, you still owe Eve S$5.50 from Potato Day (1 Nov 2026).');
  });
});

describe('settleText', () => {
  it('lists who pays whom, in money', () => {
    expect(settleText(game(), name)).toBe('Potato Day (1 Nov 2026)\n1 chip = S$0.10\n\nTo pay:\nNat pays Mike S$10.00\nEve pays Mike S$5.00');
  });
  it('puts payments already made apart', () => {
    const g = game();
    g.transfers[0].resolved = true;
    expect(settleText(g, name)).toContain('To pay:\nEve pays Mike S$5.00\n\nPaid:\nNat paid Mike S$10.00');
    g.transfers[1].resolved = true;
    expect(settleText(g, name)).toContain('All paid.\n\nPaid:\n');
  });
  it('says when nobody owes anything, and names money that no payment covers', () => {
    const even = game({ transfers: [], cashOuts: ['a', 'b', 'c'].map((p) => ({ playerId: p, amount: 200, at: 2 })) as unknown as Game['cashOuts'] });
    expect(settleText(even, name)).toContain('Nobody owes anything.');
    const over = game({ transfers: [], cashOuts: [{ playerId: 'a', amount: 230, at: 2 }, { playerId: 'b', amount: 200, at: 2 }, { playerId: 'c', amount: 200, at: 2 }] as unknown as Game['cashOuts'] });
    expect(settleText(over, name)).toMatch(/S\$3\.00 has no payer/);
    expect(settleText(over, name)).not.toContain('Nobody owes');
  });
});
