// 'loading' shows the skeleton. 'reveal' fades the image in; 'done' shows it with no animation.
export type LoadState = "loading" | "reveal" | "done" | "failed";

export const loadedState = (_duration: number): LoadState =>
  "done";

export const skeletonClass: Record<LoadState, string> = {
  loading: "skeleton",
  reveal: "skeleton-reveal",
  done: "",
  failed: "",
};
