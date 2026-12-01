import { Eye, Heart, LayoutGrid, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { isVariable, type Product } from "../data/products";
import { isEmail, cn, formatPriceRange, formatPrice } from "../lib/utils";
import { useStore } from "../store/useStore";
import { Modal } from "./Modal";
import { SmartImage } from "./SmartImage";

export function PriceBlock({
  product,
  className,
  showDiscount = true,
}: {
  product: Product;
  className?: string;
  showDiscount?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[13px]", className)}>
      <span className="font-medium text-ink">
        {formatPriceRange(product.price, product.priceMax)}
      </span>
      {product.oldPrice && (
        <span className="text-[11px] text-muted line-through">{formatPrice(product.oldPrice)}</span>
      )}
      {showDiscount && product.discountPct && (
        <span className="text-[10px] font-semibold uppercase tracking-label text-coral">
          {product.discountPct}% off
        </span>
      )}
    </div>
  );
}

/**
 * Stock Status badge. Green "In stock" keeps Add to Cart active; red "Out of stock"
 * goes with a disabled Add to Cart. Driven by `product.stockStatus`.
 */
export function StockBadge({
  product,
  size = "lg",
  className,
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const inStock = product.stockStatus !== "out_of_stock";
  return (
    <span
      role="status"
      aria-label={`Stock status ${inStock ? "in stock" : "out of stock"}`}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center gap-2 font-semibold uppercase leading-none text-white",
        inStock ? "bg-[#1e7e45]" : "bg-[#c0392b]",
        size === "lg" && "h-12 px-6 text-[11px] tracking-label",
        size === "md" && "h-11 px-4 text-[10px] tracking-label",
        size === "sm" && "h-5 px-2 text-[9px] tracking-[0.04em]",
        className
      )}
    >
      <span className={cn("rounded-full bg-white", size === "sm" ? "h-1 w-1" : "h-1.5 w-1.5")} aria-hidden="true" />
      {inStock ? "In stock" : "Out of stock"}
    </span>
  );
}

export const isOnSale = (p: Product) => p.oldPrice !== undefined || p.discountPct !== undefined;

/** Sold and Sale stamps shown on product images: solid red or green with a fine inset white frame. */
export function StatusStamp({ kind, size = "sm" }: { kind: "sold" | "sale"; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[3px] font-extrabold uppercase leading-none text-white",
        kind === "sold" ? "bg-[#d42a2a]" : "bg-[#159a4a]",
        size === "md" ? "h-8 min-w-[64px] px-3.5 text-[13px] tracking-[0.06em]" : "h-6 min-w-[48px] px-2.5 text-[10px] tracking-[0.06em]"
      )}
      style={{ outline: "1px solid rgba(255,255,255,0.9)", outlineOffset: size === "md" ? "-4px" : "-3px" }}
    >
      {kind === "sold" ? "Sold" : "Sale"}
    </span>
  );
}

export function StatusStamps({ product, size = "sm", className }: { product: Product; size?: "sm" | "md"; className?: string }) {
  const sold = product.outOfStock;
  const sale = isOnSale(product);
  if (!sold && !sale) return null;
  return (
    <div className={cn("pointer-events-none absolute left-2 top-2 z-10 flex gap-1.5", className)}>
      {sold && <StatusStamp kind="sold" size={size} />}
      {sale && <StatusStamp kind="sale" size={size} />}
    </div>
  );
}

export function BadgeRow({ product }: { product: Product }) {
  // Percentage badges are replaced by the Sale stamp.
  const badges = product.badges.filter((b) => !b.startsWith("-"));
  return (
    <>
      <StatusStamps product={product} />
      <div className="pointer-events-none absolute right-2 top-2 z-10 flex max-w-[calc(100%-16px)] flex-wrap justify-end gap-1">
        {badges.map((badge) => (
          <span
            key={badge}
            className="border border-ink bg-white/90 px-1.5 py-1 text-[9px] font-semibold uppercase leading-none tracking-label text-ink"
          >
            {badge}
          </span>
        ))}
      </div>
    </>
  );
}

export function StockBar({ product }: { product: Product }) {
  if (!product.stock) return null;
  const { sold, available } = product.stock;
  const total = sold + available || 1;
  return (
    <div className="mt-3">
      <div className="h-[3px] w-full bg-line" role="presentation">
        <div
          className="h-full bg-ink"
          style={{ width: `${Math.min(100, Math.max(0, (sold / total) * 100))}%` }}
        />
      </div>
      <p className="mt-1.5 text-[9px] font-medium uppercase tracking-wide2 text-muted">
        Sold: {sold} <span className="mx-1 text-line">|</span> Available: {available}
      </p>
    </div>
  );
}

export function NotifyModal({
  product,
  open,
  onClose,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const toast = useStore((s) => s.toast);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setEmail("");
    onClose();
    toast(`We will email you when ${product.name} is back in stock.`);
  };

  return (
    <Modal open={open} onClose={onClose} title="Notify me" widthClass="max-w-md">
      <form onSubmit={submit} className="p-6" noValidate>
        <p className="text-[12px] leading-relaxed text-muted">
          Leave your email and we will let you know the moment this piece is available again.
        </p>
        <p className="mt-4 text-[12px] font-medium">{product.name}</p>
        <label htmlFor={`notify-${product.id}`} className="field-label mt-5">
          Your email
        </label>
        <input
          id={`notify-${product.id}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field"
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `notify-error-${product.id}` : undefined}
        />
        {error && (
          <p id={`notify-error-${product.id}`} role="alert" className="mt-2 text-[11px] text-coral">
            {error}
          </p>
        )}
        <button type="submit" className="btn-primary mt-5 w-full">
          Notify me
        </button>
      </form>
    </Modal>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const setQuickView = useStore((s) => s.setQuickView);
  const setComingSoonOpen = useStore((s) => s.setComingSoonOpen);

  /** Clicking any link on an out of stock product opens the Coming Soon popup. */
  const onCardClick = (e: React.MouseEvent) => {
    if (!product.outOfStock) return;
    if ((e.target as HTMLElement).closest("a")) {
      e.preventDefault();
      e.stopPropagation();
      setComingSoonOpen(true);
    }
  };
  const addToCart = useStore((s) => s.addToCart);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const [notifyOpen, setNotifyOpen] = useState(false);

  const saved = wishlist.includes(product.id);
  const needsSizeChoice = isVariable(product);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.outOfStock) return;
    if (needsSizeChoice) {
      setQuickView(product.id);
      return;
    }
    addToCart(product, product.sizes[0], product.colors?.[0]?.name, 1);
    setCartOpen(true);
  };

  const actionClass =
    "flex h-9 min-w-0 flex-1 items-center justify-center gap-1.5 bg-white px-2 text-[11px] font-semibold uppercase tracking-[0.02em] text-ink transition-colors duration-200 hover:bg-ink hover:text-white";

  return (
    <article className="group relative flex h-full flex-col bg-white" onClickCapture={onCardClick}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-px right-0 z-20 border border-transparent transition-colors duration-300 group-hover:border-ink"
      />
      <div className="relative">
        <Link
          to={`/product/${product.slug}`}
          aria-label={`${product.brand} ${product.name}`}
          className="block"
        >
          <div className="relative aspect-[300/465] overflow-hidden bg-[#f3f3f3]">
            <SmartImage
              src={product.images.front}
              alt={`${product.brand} ${product.name}`}
              wrapperClassName="absolute inset-0 h-full w-full"
              imgClassName={cn(product.outOfStock && "opacity-80 saturate-50")}
              sizesAttr="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-within:opacity-100">
              <SmartImage
                src={product.images.back}
                alt=""
                wrapperClassName="absolute inset-0 h-full w-full"
                imgClassName={cn(product.outOfStock && "saturate-50")}
                sizesAttr="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
            </div>
          </div>
          <BadgeRow product={product} />
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={saved}
          className={cn(
            "absolute left-2 top-2 z-10 flex h-8 w-8 items-center justify-center text-ink transition-opacity duration-300 hover:text-coral group-hover:opacity-100 group-focus-within:opacity-100",
            saved ? "opacity-100" : "opacity-0"
          )}
        >
          <Heart size={17} strokeWidth={1.4} className={saved ? "fill-coral text-coral" : ""} />
        </button>

        <div className="card-actions absolute inset-x-1 bottom-1 z-10 flex translate-y-2 gap-1 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setQuickView(product.id);
            }}
            aria-label="Quick view"
            className={actionClass}
          >
            <Eye size={14} strokeWidth={1.5} className="shrink-0" />
            <span className="card-action-label truncate">Quick view</span>
          </button>
          {needsSizeChoice && !product.outOfStock ? (
            <Link to={`/product/${product.slug}`} aria-label="Select options" className={actionClass}>
              <LayoutGrid size={12} strokeWidth={1.8} className="shrink-0" />
              <span className="card-action-label truncate">Select options</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              disabled={product.outOfStock}
              aria-label="Add to cart"
              className={cn(actionClass, "disabled:cursor-not-allowed disabled:text-muted disabled:hover:bg-white disabled:hover:text-muted")}
            >
              <ShoppingBag size={13} strokeWidth={1.5} className="shrink-0" />
              <span className="card-action-label truncate">Add to cart</span>
            </button>
          )}
        </div>
      </div>

      <Link
        to={`/product/${product.slug}`}
        className="flex flex-1 flex-col px-4 pb-5 pt-4"
      >
        {product.colors && product.colors.length > 1 && (
          <div className="mb-3 flex items-center gap-1.5">
            {product.colors.slice(0, 5).map((c) => (
              <span
                key={c.name}
                title={c.name}
                aria-label={c.name}
                className="h-3.5 w-3.5 rounded-full border border-line"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.04em] text-ink/70">
            {product.brand}
          </span>
          {product.rating && (
            <span className="whitespace-nowrap text-[10px] font-medium text-ink">
              <span className="mr-0.5 text-coral">★</span>
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>
        <h3 className="mt-1.5 text-[13px] font-medium leading-snug text-ink">{product.name}</h3>
        <p className="clamp-3 mt-2 text-[11px] leading-[1.6] text-muted">{product.description}</p>
        <div className="mt-auto pt-3">
          <PriceBlock product={product} showDiscount={false} className="text-[12px]" />
          <StockBadge product={product} size="sm" className="mt-2" />
          <StockBar product={product} />
        </div>
      </Link>

      {notifyOpen && (
        <NotifyModal product={product} open={notifyOpen} onClose={() => setNotifyOpen(false)} />
      )}
      {saved && <span className="sr-only">Saved to wishlist</span>}
    </article>
  );
}
