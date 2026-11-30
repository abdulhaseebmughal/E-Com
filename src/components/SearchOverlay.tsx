import { ArrowRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { formatPrice } from "../lib/utils";
import { useStore } from "../store/useStore";
import { SmartImage } from "./SmartImage";

const POPULAR = ["Dresses", "Bags", "Sneakers", "Tailoring", "Jeans", "Prada"];

export function SearchOverlay() {
  const open = useStore((s) => s.searchOpen);
  const setOpen = useStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, setOpen]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.includes(q)
    ).slice(0, 7);
  }, [query]);

  if (!open) return null;

  const go = (to: string) => {
    setOpen(false);
    navigate(to);
  };

  return (
    <div data-lenis-prevent className="fixed inset-0 z-[70] overflow-y-auto bg-white animate-fadeIn" role="dialog" aria-modal="true" aria-label="Search">
      <div className="mx-auto max-w-[900px] px-5 pb-20 pt-8 md:pt-16">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">Search the store</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close search"
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wide2 hover:text-coral"
          >
            Close <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) go(`/shop?q=${encodeURIComponent(query.trim())}`);
          }}
          className="mt-8 flex items-center gap-4 border-b border-ink pb-4"
        >
          <Search size={22} strokeWidth={1.5} className="shrink-0 text-muted" aria-hidden="true" />
          <label htmlFor="site-search" className="sr-only">
            Search products and brands
          </label>
          <input
            ref={inputRef}
            id="site-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, categories"
            className="w-full bg-transparent text-[22px] font-light uppercase tracking-[0.04em] outline-none placeholder:text-muted md:text-[32px]"
            autoComplete="off"
          />
          <button
            type="submit"
            aria-label="Search"
            className="flex h-10 w-10 shrink-0 items-center justify-center hover:text-coral"
          >
            <ArrowRight size={20} strokeWidth={1.5} />
          </button>
        </form>

        {query.trim() === "" ? (
          <div className="mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">Popular searches</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {POPULAR.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="border border-line px-4 py-2 text-[11px] uppercase tracking-label transition-colors hover:border-ink"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <p className="mt-10 text-[13px] text-muted">
            No results for “{query}”. Try another name, brand or category.
          </p>
        ) : (
          <div className="mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">
              {results.length} result{results.length === 1 ? "" : "s"}
            </p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(`/product/${p.slug}`)}
                    className="flex w-full items-center gap-4 py-4 text-left transition-colors hover:bg-panel"
                  >
                    <SmartImage
                      src={p.images.front}
                      alt={p.name}
                      wrapperClassName="aspect-[300/465] w-12 shrink-0"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[9px] font-semibold uppercase tracking-wide2 text-muted">
                        {p.brand}
                      </span>
                      <span className="mt-0.5 block truncate text-[13px] font-medium">{p.name}</span>
                    </span>
                    <span className="shrink-0 text-[12px] font-medium">{formatPrice(p.price)}</span>
                    <ArrowRight size={15} strokeWidth={1.5} className="shrink-0 text-muted" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => go(`/shop?q=${encodeURIComponent(query.trim())}`)}
              className="btn-secondary mt-6"
            >
              View all results
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
