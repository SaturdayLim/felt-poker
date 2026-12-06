import { describe, expect, it } from 'vitest';
import { fixture, name, settings } from './dataMd.fixture';
import { buildModel } from './model';
import { buildJoint, gradeOf, jointHand } from './joint';
import type { Hand, Player, Settings } from '../types';

const players = ['Ann', 'Bo', 'Cy'].map((id) => ({ id, name: id, code: `${id}CODE` })) as unknown as Player[];
const recorded = (g: ReturnType<typeof fixture>) => g.hands.filter((h) => !h.missed && h.log);

describe('joint report analysis', () => {
  it('adds nothing to a report that is not joint', () => {
    const g = fixture();
    const m = buildModel({ players, games: [g], settings: settings as unknown as Settings });
    expect('joint' in m).toBe(false);
    expect(buildModel({ players, games: [g], settings: settings as unknown as Settings }, 0, { joint: true }).joint?.v).toBe(1);
  });

  it('reads seats: shown cards beat an entry, an entry counts, no entry is unknown', () => {
    const g = fixture();
    const [h1, h2] = recorded(g);
    const a = jointHand(g, h1, name, true);
    expect(a.cover).toBe('none');
    expect(a.seats.every((s) => s.why === 'none')).toBe(true);
    h2.private = { ...h2.private, Cy: ['8s', '8c'] } as Hand['private'];
    const b = jointHand(g, h2, name, true);
    const bo = b.seats.find((s) => s.id === 'Bo')!;
    expect(bo.cards).toEqual(['Ks', 'Kd']);
    expect(b.seats.find((s) => s.id === 'Ann')!.cards).toEqual(['9s', '9c']);
    expect(b.seats.find((s) => s.id === 'Cy')!.cards).toEqual(['8s', '8c']);
    expect(b.cover).toBe('all');
  });

  it('half a pair is unknown, and the truth never uses it', () => {
    const g = fixture();
    const h2 = recorded(g)[1];
    h2.private = { ...h2.private, Ann: ['9s'] } as Hand['private'];
    const b = jointHand(g, h2, name, true);
    const ann = b.seats.find((s) => s.id === 'Ann')!;
    expect(ann.cards).toBeUndefined();
    expect(ann.why).toBe('half');
    expect(b.cover).toBe('part');
  });

  it('cards shown at the table beat a half pair entered by the same player', () => {
    const g = fixture();
    const h2 = recorded(g)[1];
    h2.private = { ...h2.private, Bo: ['Qc'] } as Hand['private'];
    expect(jointHand(g, h2, name, true).seats.find((s) => s.id === 'Bo')!.cards).toEqual(['Ks', 'Kd']);
  });

  it('true odds add up to about 100 with every seat known, and repeat on a second run', () => {
    const g = fixture();
    const h2 = recorded(g)[1];
    h2.private = { ...h2.private, Cy: ['8s', '8c'] } as Hand['private'];
    const a = jointHand(g, h2, name, true), b = jointHand(g, h2, name, true);
    expect(a).toEqual(b);
    const first = a.states[0];
    const sum = first.live.reduce((t, i) => t + (first.tru[i] ?? 0), 0);
    expect(sum).toBeGreaterThanOrEqual(98);
    expect(sum).toBeLessThanOrEqual(102);
    // every action of a fully known hand says who was ahead
    expect(a.streets.flatMap((s) => s.acts).every((x) => x.ahead !== undefined)).toBe(true);
  });

  it('7-2 review: the chase result is the hand result against a fold at the first chance', () => {
    const g = fixture();
    const h2 = recorded(g)[1];
    h2.private = { ...h2.private, Cy: ['7c', '2d'] } as Hand['private'];
    h2.bounty = undefined;
    const j = buildJoint(g, recorded(g), name, true, settings as unknown as Settings);
    const row = j.b72!.hands.find((x) => x.p === 'Cy')!;
    const seat = jointHand(g, h2, name, true);
    const ci = seat.seats.findIndex((s) => s.id === 'Cy');
    expect(row.result).toBe(seat.nets[ci]);
    // Bo has the button with 3 players: Cy is the small blind (1 chip), so a fold at once loses 1
    expect(row.chase).toBe(row.result + 1);
    expect(row.bounty).toBe('missed');
    expect(j.b72!.players.Cy.dealt).toBe(1);
    // 3 known seats, offsuit only: 3 x 12 / 1326, to one decimal
    expect(j.b72!.expected).toBe(Math.round(((3 * 12) / 1326) * 10) / 10);
  });

  it('grades a call or fold by the chips given up', () => {
    expect(gradeOf(1, 40, 2)).toBe('green');
    expect(gradeOf(5, 40, 2)).toBe('blue');
    expect(gradeOf(15, 40, 2)).toBe('red');
  });

  it('60 known hands take well under a second on the PC', () => {
    const g = fixture();
    const h2 = recorded(g)[1];
    h2.private = { ...h2.private, Cy: ['8s', '8c'] } as Hand['private'];
    g.hands = Array.from({ length: 60 }, (_, i) => ({ ...h2, id: `x${i}`, n: i + 1 }));
    const t = performance.now();
    buildJoint(g, g.hands, name, true, settings as unknown as Settings);
    expect(performance.now() - t).toBeLessThan(1000);
  });
});
