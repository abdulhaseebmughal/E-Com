import { ChevronDown, Loader2, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ContentArea } from "../components/ContentArea";
import { StockStatusMenu } from "../components/ComingSoon";
import { Drawer } from "../components/Drawer";
import { PageMeta } from "../components/PageMeta";
import { ProductCard } from "../components/ProductCard";
import { Breadcrumb } from "../components/SectionTitle";
import { ShopFilters, type FilterListKey, type ShopFilterValues } from "../components/ShopFilters";
import { SmartImage } from "../components/SmartImage";
import { ASSETS } from "../data/assets";
import { SHOP_CONTENT } from "../data/content";
import {
  COLOR_FILTERS,
  PRICE_MAX,
  PRICE_MIN,
  PRODUCTS,
  type Category,
  type Product,
} from "../data/products";
import { CATEGORIES } from "../data/site";
import { clamp, cn, formatPrice } from "../lib/utils";

const PAGE_SIZE = 24;
const LOAD_STEP = 12;

const SORT_OPTIONS = [
  { value: "default", label: "Default sorting" },
  { value: "popularity", label: "Sort by popularity" },
  { value: "rating", label: "Sort by average rating" },
  { value: "newest", label: "Sort by latest" },
  { value: "price-asc", label: "Sort by price: low to high" },
  { value: "price-desc", label: "Sort by price: high to low" },
] as const;

const CATEGORY_KEYS = CATEGORIES.map((c) => c.key) as Category[];
const isCategory = (value: string): value is Category => CATEGORY_KEYS.includes(value as Category);

const PARAM_FOR: Record<FilterListKey, string> = {
  categories: "category",
  subs: "sub",
  sizes: "size",
  colors: "color",
  textiles: "textile",
  styles: "style",
};

const HERO_COPY: Record<Category | "all", { eyebrow: string; title: string; text: string }> = {
  all: {
    eyebrow: "New season the full edit",
    title: "The Collections",
    text: "Womenswear menswear kidswear and accessories from the worlds most considered labels.",
  },
  women: {
    eyebrow: "Shop women",
    title: "Womens Edit",
    text: "Evening gowns relaxed denim and soft knits for every moment of the season.",
  },
  men: {
    eyebrow: "Shop men",
    title: "Mens Edit",
    text: "Modern tailoring crisp shirting and outerwear made to last.",
  },
  kids: {
    eyebrow: "Shop kids",
    title: "Kids Edit",
    text: "Considered pieces for smaller wardrobes easy to wear and made to move.",
  },
  accessories: {
    eyebrow: "Shop accessories",
    title: "Accessories",
    text: "Bags shoes sunglasses and jewelry the finishing note to every look.",
  },
};

const parseList = (params: URLSearchParams, key: string) =>
  params
    .getAll(key)
    .flatMap((value) => value.split(","))
    .map((v) => v.trim())
    .filter(Boolean);

function ShopHero({ category }: { category: Category | null }) {
  const key = category ?? "all";
  const copy = HERO_COPY[key];
  return (
    <section className="relative h-[260px] overflow-hidden bg-[#f3f3f3] sm:h-[340px] lg:h-[420px]" aria-label={copy.title}>
      <SmartImage
        key={key}
        src={ASSETS.shopHero[key]}
        alt=""
        wrapperClassName="absolute inset-0"
        imgClassName="hero-zoom object-[center_35%]"
        eager
      />
      <span className="absolute inset-0 bg-black/35" aria-hidden="true" />
      <div key={`copy-${key}`} className="relative z-10 flex h-full animate-fadeUp flex-col items-center justify-center px-6 text-center text-white">
        <p className="text-[11px] font-semibold uppercase tracking-wide2 text-white/85">{copy.eyebrow}</p>
        <p className="mt-4 text-[36px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[48px] lg:text-[60px]">
          {copy.title}
        </p>
        <p className="mt-4 max-w-[460px] text-[13px] leading-[1.7] text-white/85 sm:text-[14px]">{copy.text}</p>
      </div>
    </section>
  );
}

export function Shop({ layout = "sidebar" }: { layout?: "sidebar" | "categories" }) {
  const [params, setParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadTimer = useRef<number>();

  const withSidebar = layout === "sidebar";
  const query = params.get("q") ?? "";
  const sort = params.get("sort") ?? "default";
  const saleOnly = params.get("sale") === "true";
  const inStockOnly = params.get("stock") === "true";

  const values: ShopFilterValues = useMemo(
    () => ({
      categories: parseList(params, "category").filter(isCategory),
      subs: parseList(params, "sub"),
      brands: parseList(params, "brand"),
      sizes: parseList(params, "size"),
      colors: parseList(params, "color"),
      textiles: parseList(params, "textile"),
      styles: parseList(params, "style"),
      minPrice: clamp(Number(params.get("min")) || PRICE_MIN, PRICE_MIN, PRICE_MAX),
      maxPrice: clamp(Number(params.get("max")) || PRICE_MAX, PRICE_MIN, PRICE_MAX),
    }),
    [params]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const brands = values.brands.map((b) => b.toLowerCase());
    const colorNames = COLOR_FILTERS.filter((c) => values.colors.includes(c.name)).flatMap((c) => c.match);

    const matchesCategory = (p: Product) => {
      if (!values.categories.length && !values.subs.length) return true;
      if (values.subs.includes(`${p.category}/${p.subcategory}`)) return true;
      const subInCategory = values.subs.some((s) => s.startsWith(`${p.category}/`));
      return values.categories.includes(p.category) && !subInCategory;
    };

    let list = PRODUCTS.filter((p) => {
      if (!matchesCategory(p)) return false;
      if (q && !`${p.name} ${p.brand} ${p.category} ${p.subcategory}`.toLowerCase().includes(q)) return false;
      if (brands.length && !brands.includes(p.brand.toLowerCase())) return false;
      if (values.sizes.length && !values.sizes.some((s) => p.sizes.includes(s))) return false;
      if (colorNames.length && !p.colors?.some((c) => colorNames.includes(c.name))) return false;
      if (values.textiles.length && !(p.textile && values.textiles.includes(p.textile))) return false;
      if (values.styles.length && !p.style?.some((s) => values.styles.includes(s))) return false;
      if ((p.priceMax ?? p.price) < values.minPrice || p.price > values.maxPrice) return false;
      if (saleOnly && !(p.oldPrice || p.discountPct)) return false;
      if (inStockOnly && p.outOfStock) return false;
      return true;
    });

    switch (sort) {
      case "popularity":
        list = [...list].sort(
          (a, b) =>
            (b.rating ?? 0) * 10 + (b.stock?.sold ?? 0) - ((a.rating ?? 0) * 10 + (a.stock?.sold ?? 0))
        );
        break;
      case "newest":
        list = [...list].reverse();
        break;
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      default:
        break;
    }
    return list;
  }, [values, query, sort, saleOnly, inStockOnly]);

  const filterKey = params.toString();
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [filterKey]);

  useEffect(() => () => window.clearTimeout(loadTimer.current), []);

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    });
    next.delete("page");
    setParams(next, { replace: false });
  };

  const toggleList = (key: FilterListKey, value: string) => {
    const current = values[key] as string[];
    const removing = current.includes(value);
    const nextList = removing ? current.filter((v) => v !== value) : [...current, value];
    const patch: Record<string, string | null> = { [PARAM_FOR[key]]: nextList.length ? nextList.join(",") : null };
    if (key === "categories" && removing) {
      const subs = values.subs.filter((s) => !s.startsWith(`${value}/`));
      patch.sub = subs.length ? subs.join(",") : null;
    }
    update(patch);
  };

  const setPrice = (min: number, max: number) =>
    update({
      min: min > PRICE_MIN ? String(min) : null,
      max: max < PRICE_MAX ? String(max) : null,
    });

  const setBrand = (brand: string | null) => update({ brand });

  const selectCategoryTile = (key: Category) => {
    const onlyThis = values.categories.length === 1 && values.categories[0] === key && !values.subs.length;
    update({ category: onlyThis ? null : key, sub: null });
  };

  const clearAll = () => setParams(new URLSearchParams());

  const loadMore = () => {
    setLoadingMore(true);
    loadTimer.current = window.setTimeout(() => {
      setVisible((v) => v + LOAD_STEP);
      setLoadingMore(false);
    }, 450);
  };

  const chips: { key: string; label: string; remove: () => void }[] = [
    ...values.categories.map((c) => ({
      key: `cat-${c}`,
      label: CATEGORIES.find((x) => x.key === c)?.label ?? c,
      remove: () => toggleList("categories", c),
    })),
    ...values.subs.map((s) => ({ key: `sub-${s}`, label: s.split("/")[1] ?? s, remove: () => toggleList("subs", s) })),
    ...values.brands.map((b) => ({
      key: `brand-${b}`,
      label: b,
      remove: () => update({ brand: values.brands.filter((x) => x !== b).join(",") || null }),
    })),
    ...values.sizes.map((s) => ({ key: `size-${s}`, label: `Size ${s}`, remove: () => toggleList("sizes", s) })),
    ...values.colors.map((c) => ({ key: `color-${c}`, label: c, remove: () => toggleList("colors", c) })),
    ...values.textiles.map((t) => ({ key: `textile-${t}`, label: t, remove: () => toggleList("textiles", t) })),
    ...values.styles.map((s) => ({ key: `style-${s}`, label: s, remove: () => toggleList("styles", s) })),
    ...(values.minPrice > PRICE_MIN || values.maxPrice < PRICE_MAX
      ? [
          {
            key: "price",
            label: `${formatPrice(values.minPrice).replace(".00", "")} to ${formatPrice(values.maxPrice).replace(".00", "")}`,
            remove: () => update({ min: null, max: null }),
          },
        ]
      : []),
    ...(saleOnly ? [{ key: "sale", label: "On sale", remove: () => update({ sale: null }) }] : []),
    ...(inStockOnly ? [{ key: "stock", label: "In stock", remove: () => update({ stock: null }) }] : []),
    ...(query ? [{ key: "q", label: `${query}`, remove: () => update({ q: null }) }] : []),
  ];

  const shown = Math.min(visible, filtered.length);
  const items = filtered.slice(0, shown);
  const heroCategory = values.categories.length === 1 ? values.categories[0] : null;

  const filterPanel = (
    <ShopFilters values={values} onToggle={toggleList} onPrice={setPrice} onBrand={setBrand} />
  );

  return (
    <>
      <PageMeta
        title={withSidebar ? "Shop" : "Shop by Category"}
        description="Browse the full OSHALLO edit women men kids and accessories."
      />

      <ShopHero category={heroCategory} />

      <div className="border-b border-line">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-3 px-5 py-3 md:grid-cols-[1fr_auto_1fr] lg:px-[30px]">
          <p className="order-2 text-[10px] font-semibold uppercase tracking-wide2 text-muted md:order-none" aria-live="polite">
            Showing {filtered.length === 0 ? 0 : `1 to ${shown}`} of {filtered.length} results
          </p>
          <div className="order-1 md:order-none">
            <Breadcrumb
              items={
                withSidebar
                  ? [{ label: "Home", to: "/" }, { label: "Shop" }]
                  : [{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: "Categories" }]
              }
            />
          </div>
          <div className="order-3 flex min-w-0 flex-wrap items-center justify-between gap-3 md:order-none md:justify-end">
            <StockStatusMenu
              size="sm"
              align="right"
              status={inStockOnly ? "in_stock" : undefined}
              onInStock={() => update({ stock: "true" })}
            />
            <div className="relative min-w-0">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => update({ sort: e.target.value === "default" ? null : e.target.value })}
                className="h-9 w-full max-w-[210px] cursor-pointer appearance-none truncate bg-transparent pr-6 text-[10px] font-semibold uppercase tracking-wide2 text-ink outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={13} strokeWidth={1.5} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className={cn(
                "flex h-10 shrink-0 items-center gap-2 border border-ink bg-ink px-4 text-[10px] font-semibold uppercase tracking-wide2 text-white transition-colors hover:bg-white hover:text-ink sm:px-5",
                withSidebar && "lg:hidden"
              )}
            >
              <SlidersHorizontal size={13} strokeWidth={1.5} />
              Filter
              {chips.length > 0 && (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[9px] leading-none text-white">
                  {chips.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-7 px-5 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-[30px] lg:py-7">
        <h1 className="text-[24px] font-bold uppercase leading-none tracking-[0.02em] md:text-[28px]">Shop</h1>
        <ul className="grid grid-cols-4 lg:flex" aria-label="Shop by category">
          {CATEGORIES.map((cat, i) => {
            const active = values.categories.length === 1 && values.categories[0] === cat.key;
            return (
              <li key={cat.key} className={cn(i > 0 && "-ml-px")}>
                <button
                  type="button"
                  onClick={() => selectCategoryTile(cat.key)}
                  aria-pressed={active}
                  className="group block w-full lg:w-[150px] xl:w-[170px]"
                >
                  <span
                    className={cn(
                      "relative flex aspect-square items-center justify-center border transition-colors duration-300",
                      active ? "z-10 border-ink" : "border-line group-hover:z-10 group-hover:border-ink"
                    )}
                  >
                    <img
                      src={ASSETS.categoryIcons[cat.key]}
                      alt=""
                      className="h-[62%] w-[62%] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </span>
                  <span
                    className={cn(
                      "mt-3 block text-center text-[10px] font-medium uppercase tracking-[0.04em] transition-colors sm:text-[12px]",
                      active ? "text-coral" : "text-ink group-hover:text-coral"
                    )}
                  >
                    {cat.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={cn("border-t border-line", withSidebar && "lg:grid lg:grid-cols-[270px_minmax(0,1fr)]")}>
        {withSidebar && (
          <aside className="hidden border-r border-line px-[15px] lg:block" aria-label="Product filters">
            {filterPanel}
          </aside>
        )}

        <div className="min-w-0">
          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-4 lg:px-[30px]">
              {chips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.remove}
                  className="flex items-center gap-2 border border-line px-3 py-1.5 text-[10px] font-medium uppercase tracking-label transition-colors hover:border-ink"
                >
                  {chip.label}
                  <X size={11} strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">Remove filter</span>
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="text-[10px] font-semibold uppercase tracking-label text-muted underline underline-offset-4 hover:text-ink"
              >
                Clear all
              </button>
            </div>
          )}

          {items.length === 0 ? (
            <div className="m-5 flex flex-col items-center justify-center border border-line px-6 py-24 text-center">
              <p className="text-[15px] font-medium">No products match these filters.</p>
              <p className="mt-2 max-w-[320px] text-[12px] leading-relaxed text-muted">
                Try removing a filter or exploring another category.
              </p>
              <button type="button" onClick={clearAll} className="btn-secondary mt-6">
                Clear all filters
              </button>
            </div>
          ) : (
            <div
              className={cn(
                "grid grid-cols-2 md:grid-cols-3",
                withSidebar ? "xl:grid-cols-4" : "lg:grid-cols-4 min-[1700px]:grid-cols-5"
              )}
            >
              {items.map((product, i) => (
                <div
                  key={product.id}
                  className="animate-fadeUp border-b border-r border-line bg-white"
                  style={{ animationDelay: `${Math.min((i % LOAD_STEP) * 40, 400)}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex flex-col items-center px-5 py-14">
              <p className="text-[11px] uppercase tracking-wide2 text-muted">
                You have viewed {shown} of {filtered.length} products
              </p>
              <div className="mt-3 h-[2px] w-[200px] bg-line" aria-hidden="true">
                <div
                  className="h-full bg-ink transition-[width] duration-500 ease-out"
                  style={{ width: `${(shown / filtered.length) * 100}%` }}
                />
              </div>
              {shown < filtered.length && (
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="mt-7 inline-flex h-12 min-w-[170px] items-center justify-center gap-2 border border-ink bg-ink px-8 text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-white hover:text-ink disabled:cursor-wait"
                >
                  {loadingMore && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
                  {loadingMore ? "Loading" : "Load more"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <ContentArea content={SHOP_CONTENT} />

      <Drawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filters"
        footer={
          <div className="flex gap-2">
            <button type="button" onClick={clearAll} className="btn-secondary flex-1">
              Clear all
            </button>
            <button type="button" onClick={() => setFilterOpen(false)} className="btn-primary flex-1">
              Show {filtered.length} results
            </button>
          </div>
        }
      >
        <div className="px-6">{filterPanel}</div>
      </Drawer>
    </>
  );
}
