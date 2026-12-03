// 'loading' shows the skeleton. 'reveal' fades the image in; 'done' shows it with no animation.
export type LoadState = "loading" | "reveal" | "done" | "failed";

// A download quicker than this (typically from the cache) gets no fade.
const INSTANT_MS = 100;

export const loadedState = (duration: number): LoadState =>
  duration < INSTANT_MS ? "done" : "reveal";

export const skeletonClass: Record<LoadState, string> = {
  loading: "skeleton",
  reveal: "skeleton-reveal",
  done: "",
  failed: "",
};
