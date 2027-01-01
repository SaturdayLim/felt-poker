import { afterEach, describe, expect, it, vi } from 'vitest';
import { canTransition, fadeSwap } from './viewSwap';

const world = (vendor: string, doc: object = { startViewTransition: () => undefined }) => { vi.stubGlobal('navigator', { vendor }); vi.stubGlobal('document', doc); };
afterEach(() => vi.unstubAllGlobals());

describe('page changes', () => {
  it('use no view transition on WebKit, where it can crash the page', () => {
    world('Apple Computer, Inc.');
    expect(canTransition()).toBe(false);
    expect(canTransition(true)).toBe(true);
    world('Google Inc.');
    expect(canTransition()).toBe(true);
    world('Google Inc.', {});
    expect(canTransition()).toBe(false);
  });
  it('fade: the page changes first, and a new change ends the fade before it', () => {
    const steps: string[] = [];
    const animate = () => { steps.push('fade'); return { cancel: () => steps.push('cancel') }; };
    world('Apple Computer, Inc.', { querySelector: () => ({ animate }) });
    fadeSwap(() => steps.push('one'));
    fadeSwap(() => steps.push('two'));
    expect(steps).toEqual(['one', 'fade', 'cancel', 'two', 'fade']);
  });
});
