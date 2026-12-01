import { ChevronDown, Minus, Plus } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { ASSETS } from "../data/assets";
import {
  ALL_SIZES,
  BRANDS,
  COLOR_FILTERS,
  PRICE_MAX,
  PRICE_MIN,
  PRODUCTS,
  STYLES,
  SUBCATEGORIES,
  TEXTILES,
  type Category,
} from "../data/products";
import { cn, formatPrice } from "../lib/utils";
import { Collapse } from "./Collapse";

export interface ShopFilterValues {
  categories: Category[];
  subs: string[];
  brands: string[];
  sizes: string[];
  colors: string[];
  textiles: string[];
  styles: string[];
  minPrice: number;
  maxPrice: number;
}

export type FilterListKey = "categories" | "subs" | "sizes" | "colors" | "textiles" | "styles";

const CATEGORY_ORDER: { key: Category; label: string }[] = [
  { key: "accessories", label: "Accessories" },
  { key: "kids", label: "Kids" },
  { key: "men", label: "Men" },
  { key: "women", label: "Women" },
];

const STYLE_COUNTS = Object.fromEntries(
  STYLES.map((s) => [s, PRODUCTS.filter((p) => p.style?.includes(s)).length])
);

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between py-[18px] text-left text-[13px] font-bold uppercase tracking-[0.02em] transition-colors hover:text-coral"
        >
          {title}
          {open ? <Minus size={15} strokeWidth={1.5} /> : <Plus size={15} strokeWidth={1.5} />}
        </button>
      </h3>
      <Collapse open={open} id={id}>
        <div className="pb-6">{children}</div>
      </Collapse>
    </div>
  );
}

function CheckRow({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 text-[14px] text-ink/85">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          "flex h-3.5 w-3.5 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink",
          checked ? "border-ink bg-ink" : "border-line group-hover:border-ink"
        )}
      >
        {checked && <span className="h-1.5 w-1.5 bg-white" />}
      </span>
      <span className="transition-colors group-hover:text-ink">{label}</span>
      {count !== undefined && <span className="text-[10px] text-muted">{count}</span>}
    </label>
  );
}

export function ShopFilters({
  values,
  onToggle,
  onPrice,
  onBrand,
}: {
  values: ShopFilterValues;
  onToggle: (key: FilterListKey, value: string) => void;
  onPrice: (min: number, max: number) => void;
  onBrand: (brand: string | null) => void;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(() => ({
    Categories: values.categories.length > 0 || values.subs.length > 0,
    Price: values.minPrice > PRICE_MIN || values.maxPrice < PRICE_MAX,
    Color: values.colors.length > 0,
    Size: values.sizes.length > 0,
    Textile: values.textiles.length > 0,
    Style: values.styles.length > 0,
    Brand: values.brands.length > 0,
  }));
  const [expandedCats, setExpandedCats] = useState<Category[]>(() =>
    CATEGORY_ORDER.map((c) => c.key).filter((k) => values.subs.some((s) => s.startsWith(`${k}/`)))
  );
  const [draft, setDraft] = useState<[number, number]>([values.minPrice, values.maxPrice]);
  const brandSelectId = useId();

  useEffect(() => {
    setDraft([values.minPrice, values.maxPrice]);
  }, [values.minPrice, values.maxPrice]);

  const toggleSection = (name: string) => setOpen((o) => ({ ...o, [name]: !o[name] }));
  const span = PRICE_MAX - PRICE_MIN || 1;
  const leftPct = ((draft[0] - PRICE_MIN) / span) * 100;
  const rightPct = ((draft[1] - PRICE_MIN) / span) * 100;

  return (
    <div>
      <Section title="Categories" open={open.Categories} onToggle={() => toggleSection("Categories")}>
        <ul className="space-y-3">
          {CATEGORY_ORDER.map((cat) => {
            const expanded = expandedCats.includes(cat.key);
            return (
              <li key={cat.key}>
                <div className="flex items-center justify-between">
                  <CheckRow
                    checked={values.categories.includes(cat.key)}
                    onChange={() => onToggle("categories", cat.key)}
                    label={cat.label}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCats((list) =>
                        expanded ? list.filter((k) => k !== cat.key) : [...list, cat.key]
                      )
                    }
                    aria-expanded={expanded}
                    aria-label={`${expanded ? "Hide" : "Show"} ${cat.label} subcategories`}
                    className="p-1 transition-colors hover:text-coral"
                  >
                    {expanded ? <Minus size={15} strokeWidth={1.4} /> : <Plus size={15} strokeWidth={1.4} />}
                  </button>
                </div>
                <Collapse open={expanded}>
                  <ul className="space-y-2.5 pb-1 pl-7 pt-3">
                    {SUBCATEGORIES[cat.key].map((sub) => {
                      const key = `${cat.key}/${sub}`;
                      return (
                        <li key={key}>
                          <CheckRow
                            checked={values.subs.includes(key)}
                            onChange={() => onToggle("subs", key)}
                            label={sub}
                            count={PRODUCTS.filter((p) => p.category === cat.key && p.subcategory === sub).length}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </Collapse>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Price" open={open.Price} onToggle={() => toggleSection("Price")}>
        <div className="relative mx-[7px] h-[14px]">
          <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-line" aria-hidden="true" />
          <span
            className="absolute top-1/2 h-[2px] -translate-y-1/2 bg-ink"
            style={{ left: `${leftPct}%`, right: `${100 - rightPct}%` }}
            aria-hidden="true"
          />
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={10}
            value={draft[0]}
            onChange={(e) => setDraft(([, max]) => [Math.min(Number(e.target.value), max - 10), max])}
            aria-label="Minimum price"
            className="range-dual"
            style={{ zIndex: leftPct > 90 ? 3 : 2 }}
          />
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={10}
            value={draft[1]}
            onChange={(e) => setDraft(([min]) => [min, Math.max(Number(e.target.value), min + 10)])}
            aria-label="Maximum price"
            className="range-dual"
          />
        </div>
        <p className="mt-4 text-[12px] uppercase tracking-[0.02em] text-ink/70">
          Price:{" "}
          <span className="font-bold text-ink">
            {formatPrice(draft[0]).replace(".00", "")} to {formatPrice(draft[1]).replace(".00", "")}
          </span>
        </p>
        <button
          type="button"
          onClick={() => onPrice(draft[0], draft[1])}
          className="mt-4 h-11 w-full border border-ink text-[13px] font-medium uppercase tracking-[0.04em] transition-colors hover:bg-ink hover:text-white"
        >
          Filter
        </button>
      </Section>

      <Section title="Color" open={open.Color} onToggle={() => toggleSection("Color")}>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_FILTERS.map((color) => {
            const active = values.colors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => onToggle("colors", color.name)}
                aria-label={color.name}
                aria-pressed={active}
                title={color.name}
                className={cn(
                  "h-[22px] w-[22px] rounded-full border transition-all duration-200 hover:scale-110",
                  active ? "border-ink ring-1 ring-ink ring-offset-2" : "border-line"
                )}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </Section>

      <Section title="Size" open={open.Size} onToggle={() => toggleSection("Size")}>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = values.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => onToggle("sizes", size)}
                aria-pressed={active}
                className={cn(
                  "h-[30px] min-w-[30px] border px-2 text-[12px] transition-colors",
                  active ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Textile" open={open.Textile} onToggle={() => toggleSection("Textile")}>
        <div className="flex flex-wrap gap-3">
          {TEXTILES.map((textile) => {
            const active = values.textiles.includes(textile);
            return (
              <button
                key={textile}
                type="button"
                onClick={() => onToggle("textiles", textile)}
                aria-pressed={active}
                aria-label={textile}
                title={textile}
                className={cn(
                  "h-16 w-16 overflow-hidden border-2 p-0.5 transition-colors",
                  active ? "border-ink" : "border-transparent hover:border-line"
                )}
              >
                <img src={ASSETS.textiles[textile]} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Style" open={open.Style} onToggle={() => toggleSection("Style")}>
        <ul className="space-y-3">
          {STYLES.map((style) => (
            <li key={style}>
              <CheckRow
                checked={values.styles.includes(style)}
                onChange={() => onToggle("styles", style)}
                label={style}
                count={STYLE_COUNTS[style]}
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Brand" open={open.Brand} onToggle={() => toggleSection("Brand")}>
        <div className="relative">
          <label htmlFor={brandSelectId} className="sr-only">
            Brand
          </label>
          <select
            id={brandSelectId}
            value={values.brands.length === 1 ? values.brands[0] : ""}
            onChange={(e) => onBrand(e.target.value || null)}
            className="h-12 w-full cursor-pointer appearance-none border border-line bg-white px-4 pr-10 text-[14px] text-ink/85 outline-none transition-colors focus:border-ink"
          >
            <option value="">Any Brand</option>
            {BRANDS.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          <ChevronDown
            size={15}
            strokeWidth={1.5}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
        </div>
      </Section>
    </div>
  );
}
