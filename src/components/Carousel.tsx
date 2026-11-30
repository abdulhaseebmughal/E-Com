import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "../data/products";
import { cn } from "../lib/utils";
import { ProductCard } from "./ProductCard";

function Dot({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-current={active ? "true" : undefined}
      className={cn(
        "flex h-3 w-3 items-center justify-center rounded-full border transition-colors",
        active ? "border-ink" : "border-transparent bg-line hover:bg-muted"
      )}
    >
      {active && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
    </button>
  );
}

const mod = (n: number, m: number) => ((n % m) + m) % m;
const SLIDE_MS = 550;

const arrowClass =
  "absolute top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white text-ink opacity-0 transition-all duration-300 hover:bg-ink hover:text-white focus-visible:opacity-100 group-hover/carousel:opacity-100 [@media(hover:none)]:opacity-100";

/**
 * Edge-to-edge product row. With more products than fit, it loops endlessly one card at a time;
 * each slot is keyed by its absolute position so cards never re-mount (no image flash) while sliding.
 */
export function ProductCarousel({
  products,
  label,
}: {
  products: Product[];
  label?: string;
}) {
  const [visible, setVisible] = useState(5);
  const [offset, setOffset] = useState(0);
  const [shift, setShift] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w >= 1024 ? 5 : w >= 768 ? 3 : 2);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const count = products.length;
  const loop = count > 1 && count >= visible;
  const step = 100 / visible;
  const productKey = products.map((p) => p.id).join("|");

  useEffect(() => {
    setOffset(0);
    setShift(0);
  }, [productKey]);

  useEffect(() => {
    if (shift === 0) return;
    const timer = window.setTimeout(() => {
      setOffset((o) => o + shift);
      setShift(0);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [shift]);

  const slide = useCallback(
    (dir: 1 | -1) => {
      if (!loop || shift !== 0) return;
      setShift(dir);
    },
    [loop, shift]
  );

  const goTo = (index: number) => {
    if (shift !== 0) return;
    const current = mod(offset, count);
    if (index === current) return;
    if (index === mod(current + 1, count)) slide(1);
    else if (index === mod(current - 1, count)) slide(-1);
    else setOffset(offset + (index - current));
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) slide(dx < 0 ? 1 : -1);
  };

  const slotClass = "w-1/2 shrink-0 border-l border-line md:w-1/3 lg:w-1/5";

  if (!loop) {
    return (
      <div className="border-y border-line">
        <div className="flex" role="region" aria-label={label ?? "Product carousel"}>
          {products.map((product) => (
            <div key={product.id} className={slotClass}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const slots = Array.from({ length: visible + 2 }, (_, i) => offset - 1 + i);

  return (
    <div>
      <div
        className="group/carousel relative overflow-hidden border-y border-line"
        role="region"
        aria-roledescription="carousel"
        aria-label={label ?? "Product carousel"}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex"
          style={{
            transform: `translateX(${-(1 + shift) * step}%)`,
            transition: shift !== 0 ? `transform ${SLIDE_MS}ms cubic-bezier(0.25, 0.8, 0.25, 1)` : "none",
          }}
        >
          {slots.map((abs) => {
            const inView = abs >= offset && abs < offset + visible;
            return (
              <div key={abs} className={slotClass} aria-hidden={!inView} {...(inView ? {} : { inert: "" })}>
                <ProductCard product={products[mod(abs, count)]} />
              </div>
            );
          })}
        </div>

        <button type="button" onClick={() => slide(-1)} aria-label="Previous products" className={cn(arrowClass, "left-3 md:left-4")}>
          <ChevronLeft size={15} strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => slide(1)} aria-label="Next products" className={cn(arrowClass, "right-3 md:right-4")}>
          <ChevronRight size={15} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-2.5 pt-5">
        {products.map((p, i) => (
          <Dot
            key={p.id}
            active={mod(offset, count) === i}
            onClick={() => goTo(i)}
            label={`Show ${p.name} first`}
          />
        ))}
      </div>
    </div>
  );
}

export function ReviewCarousel({
  reviews,
}: {
  reviews: { quote: string; name: string; publication: string; avatar: string }[];
}) {
  const [index, setIndex] = useState(0);
  const count = reviews.length;

  return (
    <div className="relative mx-auto max-w-[1224px]">
      <div className="relative h-[430px] overflow-hidden sm:h-[390px] md:h-[320px]">
        {reviews.map((review, i) => {
          const offset = (i - index + count) % count;
          const position = offset === 0 ? 0 : offset === 1 ? 1 : -1;
          const shift =
            position === 0 ? "-50%" : position === 1 ? "calc(-50% + 65%)" : "calc(-50% - 65%)";
          return (
            <figure
              key={review.name}
              aria-hidden={position !== 0}
              style={{ transform: `translate(${shift}, -50%)` }}
              className={cn(
                "absolute left-1/2 top-1/2 flex w-[calc(100%-40px)] max-w-[800px] flex-col items-center gap-5 px-6 py-8 transition-all duration-500 md:min-h-[240px] md:flex-row md:items-center md:gap-8 md:px-12 md:py-10",
                position === 0
                  ? "z-10 border border-ink bg-white"
                  : "pointer-events-none z-0 border border-transparent bg-transparent opacity-30"
              )}
            >
              <img
                src={review.avatar}
                alt={review.name}
                className="h-[88px] w-[88px] shrink-0 rounded-full object-cover md:h-[104px] md:w-[104px]"
                loading="lazy"
              />
              <div className="text-center md:text-left">
                <blockquote className="text-[13px] leading-[1.75] text-ink/70 md:text-[14px]">
                  {review.quote}
                </blockquote>
                <figcaption className="mt-5 text-[12px] font-bold uppercase tracking-[0.02em] text-ink">
                  {review.name}, {review.publication}
                </figcaption>
              </div>
            </figure>
          );
        })}

        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-[calc(100%-40px)] max-w-[800px] -translate-x-1/2 -translate-y-1/2 items-center justify-between">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + count) % count)}
            aria-label="Previous review"
            className="pointer-events-auto flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-ink bg-white transition-colors hover:bg-ink hover:text-white"
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % count)}
            aria-label="Next review"
            className="pointer-events-auto flex h-10 w-10 translate-x-1/2 items-center justify-center rounded-full border border-ink bg-white transition-colors hover:bg-ink hover:text-white"
          >
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="mt-7 flex items-center justify-center gap-3">
        {reviews.map((r, i) => (
          <button
            key={r.name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Review ${i + 1}`}
            aria-current={index === i ? "true" : undefined}
            className="flex h-4 w-4 items-center justify-center rounded-full"
          >
            <span
              className={cn(
                "flex items-center justify-center rounded-full transition-all",
                index === i
                  ? "h-3.5 w-3.5 border border-ink bg-white"
                  : "h-1.5 w-1.5 bg-[#c9c9c9]"
              )}
            >
              {index === i && <span className="h-1 w-1 rounded-full bg-ink" />}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
