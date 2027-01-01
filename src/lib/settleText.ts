import type { Game, ID } from '../types';
import { settleGap } from './calc';
import { gameTitle, money } from './format';

/** A short message for one player who still owes money. Names and amounts only. Empty when that player owes nothing. */
export function reminderText(g: Game, name: (id: ID) => string, from: ID): string {
  const due = g.transfers.filter((t) => t.from === from && !t.resolved);
  if (!due.length) return '';
  const fmt = (a: number) => money(a, g.currency), to = (t: Game['transfers'][number]) => `${name(t.to)} ${fmt(t.amount)}`;
  if (due.length === 1) return `Hi ${name(from)}, you still owe ${to(due[0])} from ${gameTitle(g)}.`;
  return [`Hi ${name(from)}, you still owe ${fmt(due.reduce((a, t) => a + t.amount, 0))} from ${gameTitle(g)}:`, ...due.map(to)].join('\n');
}

/** The payments of a closed game as plain text for a chat: who pays whom, then what is paid already. Payment names and
    amounts only: no player code, no cards and no link. */
export function settleText(g: Game, name: (id: ID) => string): string {
  const fmt = (a: number) => money(a, g.currency);
  const open = g.transfers.filter((t) => !t.resolved), paid = g.transfers.filter((t) => t.resolved);
  const spent = g.expenses.reduce((a, e) => a + e.amount, 0), left = settleGap(g);
  const head = [gameTitle(g), g.type === 'cash' ? `1 chip = ${fmt(g.unitValue)}` : '', spent > 0 ? `Expenses included: ${fmt(spent)}` : ''];
  const blocks = [
    head,
    open.length ? ['To pay:', ...open.map((t) => `${name(t.from)} pays ${name(t.to)} ${fmt(t.amount)}`)] : [g.transfers.length ? 'All paid.' : left ? '' : 'Nobody owes anything.'],
    paid.length ? ['Paid:', ...paid.map((t) => `${name(t.from)} paid ${name(t.to)} ${fmt(t.amount)}`)] : [],
    left ? [`${fmt(Math.abs(left))} ${left > 0 ? 'has no payer' : 'has no receiver'}. Agree who takes it.`] : [],
  ];
  return blocks.map((b) => b.filter(Boolean).join('\n')).filter(Boolean).join('\n\n');
}
