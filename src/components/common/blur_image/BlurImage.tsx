import { useState } from "react";

interface BlurImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** Load immediately, for above-the-fold images (e.g. the hero photo). */
  priority?: boolean;
}

// An image that the browser lazy-loads, sharpening from a blur once it has arrived.
function BlurImage({ alt, style, priority = false, ...props }: BlurImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      alt={alt}
      style={{
        filter: loaded ? "blur(0px)" : "blur(12px)",
        transition: "filter 0.5s ease-out",
        ...style,
      }}
      onLoad={() => setLoaded(true)}
      // Don't leave the alt text of a failed image blurred.
      onError={() => setLoaded(true)}
      {...props}
    />
  );
}

export default BlurImage;
