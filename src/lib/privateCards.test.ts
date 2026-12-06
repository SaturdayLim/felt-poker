import { describe, expect, it } from 'vitest';
import type { Card } from '../types';
import { draftFor, draftWith, ownCards } from './privateCards';

describe('private cards entered on the host phone', () => {
  const ak: Card[] = ['As', 'Kd'] as Card[];

  it('the host cards from one hand do not carry into the next hand', () => {
    // hand 1: the host enters their own cards through Player cards
    const d = draftWith(null, 'hand-1', 'Mike', ak);
    expect(ownCards(draftFor(d, 'hand-1'), [], undefined, 'Mike')).toEqual(ak);
    expect(Object.keys(draftFor(d, 'hand-1'))).toEqual(['Mike']);
    // Save, next hand: the same recorder stays on screen with the old entry still in its state
    expect(draftFor(d, 'hand-2')).toEqual({});
    expect(ownCards(draftFor(d, 'hand-2'), [], undefined, 'Mike')).toBeUndefined();
  });

  it('a new entry drops the cards of an earlier hand', () => {
    const d1 = draftWith(null, 'hand-1', 'Mike', ak);
    const d2 = draftWith(d1, 'hand-2', 'Eve', ['2c', '2d'] as Card[]);
    expect(draftFor(d2, 'hand-2')).toEqual({ Eve: ['2c', '2d'] });
  });

  it('own cards: the sheet entry first, then cards typed under You, then the saved hand', () => {
    expect(ownCards({}, ak, { Mike: ['2c', '2d'] as Card[] }, 'Mike')).toEqual(ak);
    expect(ownCards({}, [], { Mike: ['2c', '2d'] as Card[] }, 'Mike')).toEqual(['2c', '2d']);
    expect(ownCards({ Mike: ['Qh', 'Qs'] as Card[] }, ak, undefined, 'Mike')).toEqual(['Qh', 'Qs']);
  });
});
