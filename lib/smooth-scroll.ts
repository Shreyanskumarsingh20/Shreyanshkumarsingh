import type Lenis from "lenis";

// The one Lenis instance (created by components/SmoothScroll.tsx), shared so
// programmatic scrolls — command-palette jumps, the minigame's scroll back
// to the hero — glide on the same curve as the wheel instead of jumping.

let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

/** Synchronise the window and Lenis when scrubbing or switching layouts. */
export function scrollToPosition(top: number, remeasure = false) {
  if (remeasure) instance?.resize();
  if (instance) instance.scrollTo(top, { immediate: true });
  else window.scrollTo({ top, behavior: "instant" });
}

/** Smooth-scrolls to an element; falls back to native scrolling when Lenis
 *  is off (reduced motion) or not mounted yet. */
export function scrollToElement(el: HTMLElement) {
  if (instance) instance.scrollTo(el);
  else el.scrollIntoView({ block: "start" });
}
