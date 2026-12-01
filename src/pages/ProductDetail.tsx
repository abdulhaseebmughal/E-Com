import { ChevronLeft, ChevronRight, Heart, Link2, Minus, Plus, Ruler, Share2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { BrandMark } from "../components/BrandMark";
import { ProductCarousel } from "../components/Carousel";
import { Collapse } from "../components/Collapse";
import { useGarmentVariants, VariantLayers } from "../components/GarmentVariants";
import { Modal } from "../components/Modal";
import { NotifyModal, ProductCard, StatusStamp, StockBar, isOnSale } from "../components/ProductCard";
import { StockStatusMenu } from "../components/ComingSoon";
import { PageMeta } from "../components/PageMeta";
import { Breadcrumb } from "../components/SectionTitle";
import { SizeGuideModal } from "../components/SizeGuide";
import { SmartImage } from "../components/SmartImage";
import { PRODUCT_REVIEWS, brandEntryFor, brandStoryFor } from "../data/content";
import { PRODUCTS, isVariable, priceFor, productById, productBySlug } from "../data/products";
import { CATEGORIES } from "../data/site";
import { cn, formatPrice, formatPriceRange, isEmail } from "../lib/utils";
import { useStore } from "../store/useStore";
import { NotFound } from "./NotFound";

const RECENT_KEY = "moderno-recent";

function Stars({ value = 5, size = "text-[13px]" }: { value?: number; size?: string }) {
  return (
    <span className={cn("tracking-[0.12em]", size)} aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < Math.round(value) ? "text-ink" : "text-line"} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

function DetailSection({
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
  return (
    <div className="border-b border-line">
      <h2>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="flex w-full items-center justify-between py-5 text-left text-[13px] font-bold uppercase tracking-[0.02em] transition-colors hover:text-coral"
        >
          {title}
          {open ? <X size={14} strokeWidth={1.6} /> : <Plus size={15} strokeWidth={1.5} />}
        </button>
      </h2>
      <Collapse open={open}>
        <div className="pb-7 text-[13px] leading-[1.75] text-ink/75">{children}</div>
      </Collapse>
    </div>
  );
}

function ReviewForm({ productName }: { productName: string }) {
  const toast = useStore((s) => s.toast);
  const [rating, setRating] = useState(0);
  const [form, setForm] = useState({ text: "", name: "", email: "" });
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return setError("Please choose a rating.");
    if (!form.text.trim() || !form.name.trim()) return setError("Please fill in your review and name.");
    if (!isEmail(form.email)) return setError("Enter a valid email address.");
    setError("");
    setRating(0);
    setForm({ text: "", name: "", email: "" });
    toast("Thank you. Your review is awaiting approval.");
  };

  return (
    <form onSubmit={submit} className="mt-6 border-t border-line pt-6" noValidate>
      <p className="text-[12px] font-bold uppercase tracking-[0.02em] text-ink">Add a review for {productName}</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="text-[12px]">Your rating *</span>
        <div className="flex" role="radiogroup" aria-label="Your rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              onClick={() => setRating(n)}
              className={cn("px-0.5 text-[18px] transition-colors", n <= rating ? "text-ink" : "text-line hover:text-muted")}
            >
              ★
            </button>
          ))}
        </div>
      </div>
      <label className="mt-4 block">
        <span className="sr-only">Your review</span>
        <textarea
          value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
          placeholder="Your review *"
          rows={4}
          className="w-full border border-line px-4 py-3 text-[13px] outline-none transition-colors focus:border-ink"
        />
      </label>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label>
          <span className="sr-only">Name</span>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name *" className="field" />
        </label>
        <label>
          <span className="sr-only">Email</span>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email *" className="field" />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-[12px] text-coral">
          {error}
        </p>
      )}
      <button type="submit" className="btn-primary mt-4">
        Submit
      </button>
    </form>
  );
}

export function ProductDetail() {
  const { slug = "" } = useParams();
  const product = productBySlug(slug);

  const addToCart = useStore((s) => s.addToCart);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);
  const toast = useStore((s) => s.toast);

  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [lightbox, setLightbox] = useState(false);
  const [sizeGuide, setSizeGuide] = useState(false);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("description");
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const [recent, setRecent] = useState<string[]>([]);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const shareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!product) return;
    setImageIndex(0);
    setQty(1);
    setSize(product.defaults?.size ?? (product.sizes.length === 1 ? product.sizes[0] : ""));
    setColor(product.defaults?.color ?? (product.colors?.length === 1 ? product.colors[0].name : ""));
    setSizeGuide(false);
    setNotifyOpen(false);
    setShareOpen(false);
    setOpenSection("description");

    try {
      const stored: string[] = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
      const others = stored.filter((id) => id !== product.id && productById(id));
      setRecent(others.slice(0, 5));
      localStorage.setItem(RECENT_KEY, JSON.stringify([product.id, ...others].slice(0, 8)));
    } catch {
      setRecent([]);
    }
  }, [product?.id]);

  useEffect(() => {
    if (!shareOpen) return;
    const onDown = (e: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) setShareOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [shareOpen]);

  const related = useMemo(() => {
    if (!product) return [];
    const others = PRODUCTS.filter((p) => p.id !== product.id);
    const sameSub = others.filter((p) => p.category === product.category && p.subcategory === product.subcategory);
    const sameCat = others.filter((p) => p.category === product.category && p.subcategory !== product.subcategory);
    const rest = others.filter((p) => p.category !== product.category);
    return [...sameSub, ...sameCat, ...rest].slice(0, 5);
  }, [product]);

  const garment = useGarmentVariants(product);

  if (!product) return <NotFound />;

  const images = product.gallery;
  const saved = wishlist.includes(product.id);
  const needsSize = product.sizes.length > 1;
  const needsColor = (product.colors?.length ?? 0) > 1;
  const variable = isVariable(product);
  const hasSelection = Boolean((needsSize && size) || (needsColor && color));
  const selectedPrice = priceFor(product, size);
  const categoryLabel = CATEGORIES.find((c) => c.key === product.category)?.label ?? product.category;
  const brandEntry = brandEntryFor(product.brand);
  const showSizeGuide = needsSize && product.category !== "accessories";
  const flagBadges = product.badges.filter((b) => !b.startsWith("-"));
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const missingSelection = () => {
    const missing = [needsSize && !size && "size", needsColor && !color && "color"].filter(Boolean);
    if (missing.length) {
      toast(`Please select a ${missing.join(" and ")}.`, "error");
      return true;
    }
    return false;
  };

  const handleAdd = () => {
    if (product.outOfStock) return;
    if (missingSelection()) return;
    addToCart(product, size || product.sizes[0], color || product.colors?.[0]?.name, qty);
    setCartOpen(true);
  };

  const clearSelection = () => {
    setSize(product.sizes.length === 1 ? product.sizes[0] : "");
    setColor(product.colors?.length === 1 ? product.colors[0].name : "");
  };

  const openReviews = () => {
    setOpenSection("reviews");
    reviewsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast("Link copied to clipboard.");
    } catch {
      toast("Could not copy the link.", "error");
    }
    setShareOpen(false);
  };

  const toggle = (name: string) => setOpenSection((s) => (s === name ? null : name));
  const step = (dir: 1 | -1) => setImageIndex((i) => (i + dir + images.length) % images.length);

  const additionalInfo = [
    ["Brand", product.brand],
    ["Category", `${categoryLabel} / ${product.subcategory}`],
    needsSize ? ["Size", product.sizes.join(" · ")] : null,
    product.colors?.length ? ["Color", product.colors.map((c) => c.name).join(" · ")] : null,
    product.textile ? ["Textile", product.textile] : null,
    product.style?.length ? ["Style", product.style.join(" · ")] : null,
  ].filter((row): row is string[] => Boolean(row));

  return (
    <>
      <PageMeta title={product.name} description={product.description} />

      <div className="mx-auto grid max-w-site gap-10 px-5 pb-16 pt-6 lg:grid-cols-2 lg:gap-12 lg:px-[60px] lg:pb-20 lg:pt-8 xl:gap-20">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <div
            className="group relative mx-auto max-w-[520px] cursor-zoom-in overflow-hidden bg-white"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoomOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
            }}
            onClick={() => setLightbox(true)}
          >
            <div
              className="relative aspect-[640/992] transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.6]"
              style={{ transformOrigin: zoomOrigin }}
            >
              {images.map((img, i) => (
                <div
                  key={img}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500 ease-out",
                    i === imageIndex ? "opacity-100" : "opacity-0"
                  )}
                  aria-hidden={i !== imageIndex}
                >
                  <SmartImage
                    src={img}
                    alt={`${product.brand} ${product.name} — view ${i + 1}`}
                    wrapperClassName="absolute inset-0 bg-white"
                    imgClassName="object-contain"
                    eager={i === 0}
                  />
                  <VariantLayers img={img} color={color} garment={garment} />
                </div>
              ))}
            </div>
            {(flagBadges.length > 0 || product.outOfStock || isOnSale(product)) && (
              <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
                {product.outOfStock && <StatusStamp kind="sold" size="md" />}
                {isOnSale(product) && <StatusStamp kind="sale" size="md" />}
                {flagBadges.map((badge) => (
                  <span key={badge} className="border border-ink bg-white px-2 py-1 text-[10px] font-semibold uppercase leading-none tracking-label">
                    {badge}
                  </span>
                ))}
              </div>
            )}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white transition-colors hover:bg-ink hover:text-white"
                >
                  <ChevronLeft size={15} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white transition-colors hover:bg-ink hover:text-white"
                >
                  <ChevronRight size={15} strokeWidth={1.5} />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-4 flex justify-center gap-3">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-pressed={imageIndex === i}
                  className={cn(
                    "w-[64px] border p-0.5 transition-colors sm:w-[72px]",
                    imageIndex === i ? "border-ink" : "border-transparent hover:border-line"
                  )}
                >
                  <div className="relative">
                    <SmartImage src={img} alt="" wrapperClassName="aspect-[640/992] w-full bg-white" imgClassName="object-contain" />
                    <VariantLayers img={img} color={color} garment={garment} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0 lg:max-w-[520px]">
          <Breadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Shop", to: "/shop" },
              { label: categoryLabel, to: `/shop?category=${product.category}` },
              { label: product.subcategory, to: `/shop?sub=${encodeURIComponent(`${product.category}/${product.subcategory}`)}` },
              { label: product.name },
            ]}
          />

          <Link
            to={`/shop?brand=${encodeURIComponent(product.brand)}`}
            className="mt-7 inline-block transition-opacity hover:opacity-70"
            aria-label={`More from ${product.brand}`}
          >
            {brandEntry ? (
              <BrandMark brand={brandEntry} className="origin-left scale-90" />
            ) : (
              <span className="font-serif text-[22px] font-bold tracking-[0.06em]">{product.brand}</span>
            )}
          </Link>

          <h1 className="mt-5 text-[26px] font-medium leading-[1.15] tracking-[-0.01em] md:text-[30px]">{product.name}</h1>

          {product.reviewCount > 0 && (
            <button type="button" onClick={openReviews} className="mt-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.04em] hover:text-coral">
              <Stars value={product.rating} />
              {product.reviewCount} customer reviews
            </button>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {product.discountPct && (
              <span className="text-[11px] font-semibold uppercase leading-none tracking-label text-ink">
                {product.discountPct}% off
              </span>
            )}
            <span className="text-[18px] font-medium">{formatPriceRange(product.price, product.priceMax)}</span>
            {product.oldPrice && (
              <span className="text-[13px] text-muted line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>

          <p className="mt-5 text-[13px] leading-[1.8] text-ink/75">{product.description}</p>

          {variable && (
            <div className="mt-8 space-y-6">
              {needsSize && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[13px] font-bold uppercase tracking-[0.02em]">Size</span>
                    {showSizeGuide && (
                      <button
                        type="button"
                        onClick={() => setSizeGuide(true)}
                        className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] transition-colors hover:text-coral"
                      >
                        <Ruler size={13} strokeWidth={1.5} /> Size guide
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        aria-pressed={size === s}
                        className={cn(
                          "h-[34px] min-w-[38px] border px-2.5 text-[12px] transition-colors",
                          size === s ? "border-ink text-ink" : "border-line text-ink/70 hover:border-ink"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {needsColor && product.colors && (
                <div>
                  <span className="mb-3 block text-[13px] font-bold uppercase tracking-[0.02em]">
                    Color {color && <span className="font-normal normal-case text-muted">{color}</span>}
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColor(c.name)}
                        aria-label={c.name}
                        aria-pressed={color === c.name}
                        title={c.name}
                        className={cn(
                          "h-[22px] w-[22px] rounded-full border transition-all duration-200",
                          color === c.name ? "border-ink ring-1 ring-ink ring-offset-2" : "border-line hover:scale-110"
                        )}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <Collapse open={hasSelection}>
                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-[18px] font-medium">{formatPrice(selectedPrice)}</span>
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.04em] transition-colors hover:text-coral"
                  >
                    <X size={12} strokeWidth={1.6} /> Clear
                  </button>
                </div>
              </Collapse>
            </div>
          )}

          {product.stock && (
            <div className="mt-6">
              <StockBar product={product} />
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <div className="flex h-12 items-center border border-line">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-full w-10 items-center justify-center transition-colors hover:text-coral"
                aria-label="Decrease quantity"
              >
                <Minus size={14} strokeWidth={1.5} />
              </button>
              <span className="w-8 text-center text-[13px]" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="flex h-full w-10 items-center justify-center transition-colors hover:text-coral"
                aria-label="Increase quantity"
              >
                <Plus size={14} strokeWidth={1.5} />
              </button>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              disabled={product.outOfStock}
              className="btn-primary h-12 min-w-[200px] flex-1 px-10 disabled:cursor-not-allowed disabled:border-line disabled:bg-line disabled:text-muted sm:flex-none"
            >
              Add to cart
            </button>
            <StockStatusMenu status={product.stockStatus} />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 text-[11px] font-semibold uppercase tracking-[0.04em]">
            <button type="button" onClick={() => toggleWishlist(product.id)} aria-pressed={saved} className="flex items-center gap-2 transition-colors hover:text-coral">
              <Heart size={15} strokeWidth={1.5} className={saved ? "fill-coral text-coral" : ""} />
              {saved ? "In wishlist" : "Add to wishlist"}
            </button>
            <div className="relative" ref={shareRef}>
              <button
                type="button"
                onClick={() => setShareOpen((v) => !v)}
                aria-expanded={shareOpen}
                className="flex items-center gap-2 transition-colors hover:text-coral"
              >
                <Share2 size={14} strokeWidth={1.5} /> Share
              </button>
              {shareOpen && (
                <div className="absolute left-0 top-full z-30 mt-2 flex w-[180px] animate-fadeIn flex-col border border-line bg-white py-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                  {[
                    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`],
                    ["X", `https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`],
                    ["Pinterest", `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}`],
                  ].map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={() => setShareOpen(false)}
                      className="px-4 py-2 text-[11px] font-medium normal-case tracking-normal transition-colors hover:bg-panel"
                    >
                      {label}
                    </a>
                  ))}
                  <button type="button" onClick={copyLink} className="flex items-center gap-2 px-4 py-2 text-left text-[11px] font-medium normal-case tracking-normal transition-colors hover:bg-panel">
                    <Link2 size={12} strokeWidth={1.5} /> Copy link
                  </button>
                </div>
              )}
            </div>
          </div>

          <dl className="mt-8 grid gap-3 text-[11px] uppercase tracking-[0.04em] sm:grid-cols-3">
            <div className="flex gap-1.5">
              <dt className="text-ink">SKU:</dt>
              <dd className="text-muted">{product.sku}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="text-ink">Category:</dt>
              <dd>
                <Link
                  to={`/shop?sub=${encodeURIComponent(`${product.category}/${product.subcategory}`)}`}
                  className="text-muted transition-colors hover:text-coral"
                >
                  {product.subcategory}
                </Link>
              </dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="text-ink">Tag:</dt>
              <dd>
                <Link to={`/shop?category=${product.category}`} className="text-muted transition-colors hover:text-coral">
                  {categoryLabel}
                </Link>
              </dd>
            </div>
          </dl>

          <div className="mt-8 border-t border-line">
            <DetailSection title="Description" open={openSection === "description"} onToggle={() => toggle("description")}>
              <ul className="space-y-1.5">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>
              <p className="mt-5">{brandStoryFor(product.brand)}</p>
            </DetailSection>
            <DetailSection
              title="Additional information"
              open={openSection === "info"}
              onToggle={() => toggle("info")}
            >
              <table className="w-full border-collapse text-left text-[12px]">
                <tbody>
                  {additionalInfo.map(([label, value]) => (
                    <tr key={label} className="border-b border-line last:border-0">
                      <th className="w-[38%] py-2.5 pr-3 font-semibold uppercase tracking-[0.04em] text-ink">{label}</th>
                      <td className="py-2.5">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </DetailSection>
            <div ref={reviewsRef}>
              <DetailSection
                title={`Reviews (${product.reviewCount})`}
                open={openSection === "reviews"}
                onToggle={() => toggle("reviews")}
              >
                {product.reviewCount > 0 ? (
                  <ul className="space-y-5">
                    {PRODUCT_REVIEWS.slice(0, product.reviewCount).map((review) => (
                      <li key={review.name} className="border-b border-line pb-5 last:border-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[12px] font-bold uppercase tracking-[0.02em] text-ink">{review.name}</span>
                          <Stars value={review.rating} size="text-[12px]" />
                        </div>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.04em] text-muted">{review.date}</p>
                        <p className="mt-2">{review.text}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>There are no reviews yet.</p>
                )}
                <ReviewForm productName={product.name} />
              </DetailSection>
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-line pt-12 md:pt-16" aria-labelledby="related-title">
        <h2 id="related-title" className="text-center text-[22px] font-medium uppercase tracking-[0.04em] md:text-[24px]">
          Related products
        </h2>
        <div className="mx-auto mt-8 max-w-site border-x border-line md:mt-10">
          <ProductCarousel products={related} label="Related products" />
        </div>
      </section>

      {recent.length > 0 && (
        <section className="pb-4 pt-14 md:pt-16" aria-labelledby="recent-title">
          <h2 id="recent-title" className="text-center text-[22px] font-medium uppercase tracking-[0.04em] md:text-[24px]">
            Recently viewed products
          </h2>
          <ul className="mx-auto mt-8 flex max-w-site flex-wrap justify-center border-t border-line md:mt-10">
            {recent.map((id) => {
              const item = productById(id);
              if (!item) return null;
              return (
                <li key={id} className="w-1/2 border-b border-l border-r border-line md:w-1/3 lg:w-1/5 [&+&]:-ml-px">
                  <ProductCard product={item} />
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Modal open={lightbox} onClose={() => setLightbox(false)} title="Image preview" widthClass="max-w-3xl">
        <div className="relative bg-white p-4">
          <div className="relative mx-auto aspect-[640/992] max-h-[78vh] w-auto">
            <SmartImage
              src={images[imageIndex]}
              alt={`${product.brand} ${product.name}`}
              wrapperClassName="absolute inset-0 bg-white"
              imgClassName="object-contain"
            />
            <VariantLayers img={images[imageIndex]} color={color} garment={garment} />
          </div>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white transition-colors hover:bg-ink hover:text-white"
              >
                <ChevronLeft size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white transition-colors hover:bg-ink hover:text-white"
              >
                <ChevronRight size={16} strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>
      </Modal>

      <SizeGuideModal open={sizeGuide} onClose={() => setSizeGuide(false)} />
      <NotifyModal product={product} open={notifyOpen} onClose={() => setNotifyOpen(false)} />
    </>
  );
}
