import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { whenStill } from './viewSwap';

type Fake = { playState: string; effect: { target: { isConnected: boolean }; getComputedTiming: () => { endTime: number } }; finish: () => void; cancel: () => void; play: () => void };
let list: Fake[];
let frames: (() => void)[];
const anim = (endTime: number, sticky = false): Fake => {
  const a: Fake = {
    playState: 'running', effect: { target: { isConnected: true }, getComputedTiming: () => ({ endTime }) },
    finish: vi.fn(() => { if (!sticky) a.playState = 'finished'; }), cancel: vi.fn(() => { a.playState = 'idle'; }), play: vi.fn(() => { a.playState = 'running'; }),
  };
  return a;
};
const frame = () => { const f = frames; frames = []; f.forEach((x) => x()); };
const world = (vendor: string) => vi.stubGlobal('navigator', { vendor });

beforeEach(() => {
  list = []; frames = [];
  world('Apple Computer, Inc.');
  vi.stubGlobal('document', { getAnimations: () => list });
  vi.stubGlobal('window', { setTimeout: () => 1, clearTimeout: () => undefined });
  vi.stubGlobal('requestAnimationFrame', (f: () => void) => { frames.push(f); return 1; });
});
afterEach(() => vi.unstubAllGlobals());

describe('whenStill', () => {
  it('starts at once on a still page, and in other browsers', () => {
    const swap = vi.fn();
    whenStill(swap);
    expect(swap).toHaveBeenCalledWith(true);
    world('Google Inc.'); list = [anim(Infinity)];
    whenStill(swap);
    expect(swap).toHaveBeenCalledTimes(2);
    expect(list[0].cancel).not.toHaveBeenCalled();
  });
  it('in WebKit stops what moves, waits two frames, and starts a loop again after the transition', async () => {
    const loop = anim(Infinity), press = anim(200), gone = anim(Infinity);
    list = [loop, press, gone];
    const swap = vi.fn(() => { gone.effect.target.isConnected = false; return Promise.resolve(); });
    whenStill(swap);
    expect(loop.cancel).toHaveBeenCalled(); expect(press.finish).toHaveBeenCalled();
    frame(); expect(swap).not.toHaveBeenCalled();
    frame(); expect(swap).toHaveBeenCalledWith(true);
    await Promise.resolve();
    expect(loop.play).toHaveBeenCalled(); expect(gone.play).not.toHaveBeenCalled();
  });
  it('changes the page with no transition when the page never gets still', () => {
    list = [anim(200, true)];
    const swap = vi.fn();
    whenStill(swap);
    for (let i = 0; i < 6; i++) frame();
    expect(swap).toHaveBeenCalledTimes(1); expect(swap).toHaveBeenCalledWith(false);
  });
  it('drops a change that a later one replaced', () => {
    const loop = anim(Infinity); list = [loop];
    const swap = vi.fn();
    whenStill(swap, () => false);
    frame(); frame();
    expect(swap).not.toHaveBeenCalled(); expect(loop.play).toHaveBeenCalled();
  });
});
