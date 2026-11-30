import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { BlogPost } from "../data/content";
import { cn } from "../lib/utils";

const arrow =
  "absolute top-[150px] z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border bg-white transition-colors duration-300 md:flex";

/**
 * Latest news slider. Three cards show at once and the track moves one card per step,
 * so with four posts there are two positions. It auto advances back and forth.
 */
export function NewsSlider({
  posts,
  imageFor,
  interval = 4500,
}: {
  posts: BlogPost[];
  imageFor: (post: BlogPost) => string;
  interval?: number;
}) {
  const [perView, setPerView] = useState(3);
  const [pos, setPos] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const max = Math.max(0, posts.length - perView);
  const at = Math.min(pos, max);

  useEffect(() => {
    if (paused || max === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      const next = at + dir;
      if (next > max) {
        setDir(-1);
        setPos(Math.max(0, max - 1));
      } else if (next < 0) {
        setDir(1);
        setPos(Math.min(max, 1));
      } else {
        setPos(next);
      }
    }, interval);
    return () => window.clearTimeout(timer);
  }, [at, dir, max, paused, interval]);

  const goTo = (n: number) => {
    setDir(n >= at ? 1 : -1);
    setPos(Math.max(0, Math.min(max, n)));
  };

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative">
        <div className="overflow-hidden border border-line">
          <div
            className="flex transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{ transform: `translate3d(-${(at * 100) / perView}%,0,0)` }}
          >
            {posts.map((post, i) => (
              <article
                key={post.slug}
                className={cn("flex shrink-0 flex-col bg-white", i > 0 && "border-l border-line")}
                style={{ width: `${100 / perView}%` }}
              >
                <Link to={`/blog/${post.slug}`} className="relative block aspect-[640/343] overflow-hidden bg-[#f3f3f3]">
                  <img
                    src={imageFor(post)}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {post.category === "Promo" && (
                    <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink">
                      <Play size={12} fill="currentColor" strokeWidth={0} />
                    </span>
                  )}
                </Link>
                <div className="flex flex-1 flex-col px-[30px] pb-8 pt-7">
                  <span className="self-start border border-line px-2 py-1 text-[10px] font-semibold uppercase leading-none tracking-wide2 text-muted">
                    {post.date}
                  </span>
                  <h3 className="mt-4 text-[22px] font-medium leading-[1.2]">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-4 flex-1 text-[12px] leading-[1.8] text-muted">{post.excerpt}</p>
                  <p className="mt-6 text-[10px] font-medium uppercase">{post.category}</p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-4 flex items-center gap-2 text-[11px] font-semibold uppercase"
                  >
                    Read more <ArrowRight size={12} strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        {max > 0 && (
          <>
            <button
              type="button"
              onClick={() => goTo(at - 1)}
              disabled={at === 0}
              aria-label="Previous news"
              className={cn(arrow, "-left-[18px]", at === 0 ? "border-line text-line" : "border-ink text-ink hover:bg-ink hover:text-white")}
            >
              <ChevronLeft size={14} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => goTo(at + 1)}
              disabled={at === max}
              aria-label="Next news"
              className={cn(arrow, "-right-[18px]", at === max ? "border-line text-line" : "border-ink text-ink hover:bg-ink hover:text-white")}
            >
              <ChevronRight size={14} strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>
      {max > 0 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          {Array.from({ length: max + 1 }, (_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-label={`Show news position ${n + 1}`}
              aria-current={n === at ? "true" : undefined}
              className={cn(
                "flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-colors duration-300",
                n === at ? "border-ink" : "border-transparent"
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full transition-colors duration-300", n === at ? "bg-ink" : "bg-line")} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
