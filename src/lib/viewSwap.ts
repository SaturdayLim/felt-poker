/* A page transition is safe only on a still page. WebKit (26.6, seen in Playwright on Windows) closes the page when
   document.startViewTransition swaps in a large page while any CSS animation or transition runs: the pulse of the live dot on
   Home was enough. Stopping it in the same frame is too late; two frames later is safe. So on WebKit the page is made still
   first, and the transition starts two frames later. Other browsers, and a page that is already still, start at once. */

/** WebKit: Safari, and every browser on an iPhone. */
export const isWebKit = () => typeof navigator !== 'undefined' && navigator.vendor === 'Apple Computer, Inc.';

const moving = (): Animation[] => (document.getAnimations?.() ?? []).filter((a) => a.playState === 'running');

/** Takes each running animation to its end. One that never ends is taken off and returned, so it can start again later. */
export function settle(list: Animation[]): Animation[] {
  const loops: Animation[] = [];
  for (const a of list) {
    if (a.effect?.getComputedTiming().endTime === Infinity) { a.cancel(); loops.push(a); }
    else try { a.finish(); } catch { a.cancel(); }
  }
  return loops;
}

/** Rounds of two frames to wait for a still page. After them the page changes with no transition: a cut is better than a crash. */
const ROUNDS = 3;

/** Runs `swap` once the page is still. `swap(true)` may use a view transition and returns its end; `swap(false)` must not.
    `current` says whether the change is still wanted: a later one takes its place. */
export function whenStill(swap: (canMove: boolean) => Promise<unknown> | void, current: () => boolean = () => true) {
  if (!isWebKit() || !moving().length) { swap(true); return; }
  const loops: Animation[] = [];
  // the loops on parts that are still on the page (the page did not change, or shares them) start again
  const resume = () => loops.forEach((a) => { const el = (a.effect as KeyframeEffect | null)?.target; if (el?.isConnected) a.play(); });
  const frames = (then: () => void) => {
    let done = false;
    const once = () => { if (!done) { done = true; window.clearTimeout(t); then(); } };
    // a page in the background gets no frames
    const t = window.setTimeout(once, 120);
    requestAnimationFrame(() => requestAnimationFrame(once));
  };
  const round = (left: number) => {
    loops.push(...settle(moving()));
    frames(() => {
      if (!current()) { resume(); return; }
      const still = !moving().length;
      if (!still && left > 1) { round(left - 1); return; }
      const end = swap(still);
      if (end) end.then(resume, resume); else resume();
    });
  };
  round(ROUNDS);
}
