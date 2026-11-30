import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "../lib/utils";

const arrow =
  "absolute top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white text-ink transition-colors duration-300 hover:bg-ink hover:text-white";

/** Auto advancing crossfade slider. Every slide stays mounted so there is no flicker between images. */
export function FadeSlider({
  images,
  alt,
  interval = 3500,
  className,
}: {
  images: string[];
  alt: string;
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;

  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [paused, count, interval]);

  return (
    <div
      className={cn("relative overflow-hidden bg-[#f3f3f3]", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${alt} ${i + 1}`}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
            i === index ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
      <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={cn(arrow, "left-4")}>
        <ChevronLeft size={14} strokeWidth={1.5} />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next image" className={cn(arrow, "right-4")}>
        <ChevronRight size={14} strokeWidth={1.5} />
      </button>
    </div>
  );
}
