/* How one page takes the place of another: with the browser's view transition, or with a short fade.
   WebKit (26.6, seen in Playwright on Windows) can crash when document.startViewTransition runs while a CSS animation or
   transition plays. The pulse of the live dot on Home was enough. Stopping the animations first was not: page changes in quick
   succession still crashed it. So on WebKit the new page fades in and no view transition runs.
   docs/webkit-crash-test.html tests a phone. If iPhones pass it, set WEBKIT_TRANSITIONS to true: nothing else has to change. */

const WEBKIT_TRANSITIONS = false;

/** WebKit: Safari, and every browser on an iPhone. */
const isWebKit = () => navigator.vendor === 'Apple Computer, Inc.';

/** True where a page change may use document.startViewTransition. */
export const canTransition = (allowWebKit = WEBKIT_TRANSITIONS) => !!document.startViewTransition && (allowWebKit || !isWebKit());

const FADE_MS = 200;
let fade: Animation | undefined;
/** Changes the page with `apply`, then fades the new page in. Opacity only: a transform would move the fixed bars with the page.
    Animation speed Off makes it a cut (lib/motion.ts). */
export function fadeSwap(apply: () => void) {
  fade?.cancel();
  apply();
  fade = document.querySelector('.felt-app')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_MS, easing: 'ease-out' });
}
