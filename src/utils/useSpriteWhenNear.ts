import { useEffect, useRef, useState } from "react";

// A sprite is one file holding all of a section's images. It is requested only once the section is
// close to the screen; the images then share that one download.
export function useSpriteWhenNear() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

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

  return [ref, near] as const;
}
