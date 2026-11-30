import { useEffect, useRef, useState } from "react";
import { FALLBACK_IMAGE } from "../data/assets";
import { cn } from "../lib/utils";

interface SmartImageProps {
  src: string;
  alt: string;
  wrapperClassName?: string;
  imgClassName?: string;
  eager?: boolean;
  fallback?: string;
  sizesAttr?: string;
  onClick?: () => void;
}

export function SmartImage({
  src,
  alt,
  wrapperClassName = "aspect-[300/465]",
  imgClassName,
  eager = false,
  fallback = FALLBACK_IMAGE,
  sizesAttr,
  onClick,
}: SmartImageProps) {
  const [current, setCurrent] = useState(src);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const previousSrc = useRef(src);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (previousSrc.current === src) return;
    previousSrc.current = src;
    setCurrent(src);
    setLoaded(false);
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const node = imgRef.current;
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, [current]);

  const ownsPosition = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(wrapperClassName);

  return (
    <div
      className={cn(
        "overflow-hidden bg-[#f3f3f3]",
        !ownsPosition && "relative",
        wrapperClassName
      )}
    >
      {!loaded && !failed && (
        <div className="skeleton absolute inset-0" aria-hidden="true" />
      )}
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[#f3f3f3]">
          <span className="text-[10px] font-medium uppercase tracking-wide2 text-soft-muted">
            {alt || "MODERNO"}
          </span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={current}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={eager ? "high" : "auto"}
          sizes={sizesAttr}
          onClick={onClick}
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (current !== fallback) {
              setCurrent(fallback);
            } else {
              setFailed(true);
            }
          }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}
    </div>
  );
}
