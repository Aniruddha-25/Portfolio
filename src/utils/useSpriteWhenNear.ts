import { useEffect, useRef, useState } from "react";
import { loadedState, type LoadState } from "./loadState";

export type Sprite = {
  /** Undefined until the section is near, so nothing is requested before then. */
  url?: string;
  state: LoadState;
};

// Stops the skeleton if no browser signal ever arrives.
const GIVE_UP_MS = 30000;

// A sprite is one file holding all of a section's images. It is requested only once the section is
// close to the screen; the images then share that one download.
export function useSpriteWhenNear(url: string) {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [state, setState] = useState<LoadState>("loading");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const section = ref.current!;
    const file = new URL(url, document.baseURI).href;
    const start = performance.now();
    const finish = (next: LoadState) =>
      setState((current) => (current === "loading" ? next : current));

    // The main signal is the browser's record of the download. Every <use> of the file shares it,
    // and it arrives even while content-visibility is skipping the section.
    const downloads = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as PerformanceResourceTiming[]) {
        if (entry.name.split("#")[0] !== file) continue;
        const ok = entry.responseStatus ? entry.responseStatus < 400 : entry.decodedBodySize > 0;
        finish(ok ? loadedState(entry.duration) : "failed");
      }
    });
    downloads.observe({ type: "resource", buffered: true });

    // Backup: <use> events, which not every browser fires.
    const onUseEvent = (event: Event) => {
      if (!(event.target instanceof SVGUseElement)) return;
      finish(event.type === "load" ? loadedState(performance.now() - start) : "failed");
    };
    section.addEventListener("load", onUseEvent, true);
    section.addEventListener("error", onUseEvent, true);

    const giveUp = window.setTimeout(() => finish("done"), GIVE_UP_MS);

    return () => {
      downloads.disconnect();
      section.removeEventListener("load", onUseEvent, true);
      section.removeEventListener("error", onUseEvent, true);
      window.clearTimeout(giveUp);
    };
  }, [near, url]);

  // No skeleton before the request: it would animate, and use the CPU, with nothing downloading.
  const sprite: Sprite = near ? { url, state } : { state: "done" };
  return [ref, sprite] as const;
}
