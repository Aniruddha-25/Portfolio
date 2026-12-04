import { useState } from "react";
import type { LoadState } from "../../../utils/loadState";
import type { Sprite } from "../../../utils/useSpriteWhenNear";
import "./Skeleton.css";

// One observer for every skeleton: the shimmer only runs while its box is in the viewport.
const viewport = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    target.toggleAttribute("data-in-view", isIntersecting);
  }
});

function watchViewport(element: Element | null) {
  if (!element) return;
  viewport.observe(element);
  return () => viewport.unobserve(element);
}

interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** Load immediately, for above-the-fold images (e.g. the hero photo). */
  priority?: boolean;
}

// An image that the browser lazy-loads, with a skeleton in its place until it has arrived.
export function SkeletonImage({ alt, priority = false, ...props }: SkeletonImageProps) {
  const [state, setState] = useState<LoadState>("loading");

  return (
    <span
      ref={state === "loading" ? watchViewport : undefined}
      className={`skeleton-image ${state === "loading" ? "skeleton" : ""}`}
    >
      <img
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        alt={alt}
        onLoad={() => setState("done")}
        // Drops the skeleton, so the browser's alt text shows.
        onError={() => setState("failed")}
        {...props}
      />
    </span>
  );
}

interface SpriteImageProps extends React.SVGAttributes<SVGSVGElement> {
  /** From useSpriteWhenNear. */
  sprite: Sprite;
  /** The symbol's id in the sprite. */
  id: string;
  label: string;
}

// One image out of a sprite, with a skeleton in its place until the sprite has arrived.
export function SpriteImage({ sprite, id, label, className = "", ...props }: SpriteImageProps) {
  const loading = sprite.state === "loading";
  const { viewBox, width } = props;

  // An <svg> can't have a pseudo-element, so a <span> stands in for it while it loads, with the same
  // classes and proportions. The <svg> waits at zero size, then takes its place.
  return (
    <span className="skeleton-sprite">
      {loading && (
        <span
          ref={watchViewport}
          aria-hidden="true"
          className={`skeleton-box skeleton ${className}`}
          style={
            {
              "--skeleton-width": width && `${width}px`,
              aspectRatio: viewBox?.split(" ").slice(2).join(" / "),
            } as React.CSSProperties
          }
        />
      )}
      <svg
        role="img"
        aria-label={label}
        {...props}
        className={loading ? "skeleton-pending" : className}
      >
        <use href={sprite.url && `${sprite.url}#${id}`} />
      </svg>
    </span>
  );
}
