"use client";

import { useEffect, useRef } from "react";

// The product's film. It shows its opening frame first and plays, silent and looping, unless the
// visitor has asked for less motion.
export function ProductFilm({
  mp4,
  webm,
  poster,
  label,
  className,
  fade,
}: {
  mp4: string;
  webm: string;
  poster: string;
  label: string;
  className?: string;
  // Arrives with the rest of its section.
  fade?: boolean;
}) {
  const video = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.play().catch(() => {});
  }, []);

  return (
    <div className={className} data-hn-fade={fade ? "" : undefined}>
      <video ref={video} muted loop playsInline preload="metadata" poster={poster} aria-label={label}>
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
    </div>
  );
}
