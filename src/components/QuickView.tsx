import { Heart, Minus, Plus, Ruler } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { priceFor, productById } from "../data/products";
import { SizeGuideModal } from "./SizeGuide";
import { cn, formatPriceRange, formatPrice } from "../lib/utils";
import { useStore } from "../store/useStore";
import { Modal } from "./Modal";
import { SmartImage } from "./SmartImage";
import { useGarmentVariants, VariantLayers } from "./GarmentVariants";
import { NotifyModal, StockBadge } from "./ProductCard";

export function QuickView() {
  const productId = useStore((s) => s.quickViewId);
  const setQuickView = useStore((s) => s.setQuickView);
  const addToCart = useStore((s) => s.addToCart);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);
  const toast = useStore((s) => s.toast);

  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [sizeGuide, setSizeGuide] = useState(false);

  const product = productId ? productById(productId) : undefined;

  useEffect(() => {
    if (!product) return;
    setSize(product.defaults?.size ?? (product.sizes.length === 1 ? product.sizes[0] : ""));
    setColor(product.defaults?.color ?? (product.colors?.length === 1 ? product.colors[0].name : ""));
    setQty(1);
    setActiveImage(0);
  }, [productId, product]);

  const garment = useGarmentVariants(product);

  if (!product) return null;

  const images = product.gallery;
  const saved = wishlist.includes(product.id);

  const add = () => {
    if (product.outOfStock) return;
    if (!size) {
      toast("Please select a size.", "error");
      return;
    }
    if ((product.colors?.length ?? 0) > 1 && !color) {
      toast("Please select a color.", "error");
      return;
    }
    addToCart(product, size, color || undefined, qty);
    setQuickView(null);
    setCartOpen(true);
  };

  return (
    <>
      <Modal
        open={Boolean(productId)}
        onClose={() => setQuickView(null)}
        title="Quick view"
        hideHeader
        widthClass="max-w-[960px]"
      >
        <div className="grid md:grid-cols-2">
          <div className="bg-panel p-4 md:p-6">
            <div className="relative">
              <SmartImage
                src={images[activeImage]}
                alt={`${product.brand} ${product.name}`}
                wrapperClassName="aspect-[300/465] w-full"
              />
              <VariantLayers img={images[activeImage]} color={color} garment={garment} fit="object-cover" />
            </div>
            <div className="mt-3 flex gap-2">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-pressed={activeImage === i}
                  className={cn(
                    "w-16 border p-0 transition-colors",
                    activeImage === i ? "border-ink" : "border-transparent"
                  )}
                >
                  <div className="relative">
                    <SmartImage src={img} alt="" wrapperClassName="aspect-[300/465]" />
                    <VariantLayers img={img} color={color} garment={garment} fit="object-cover" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col p-6 md:p-8">
            <span className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">
              {product.brand}
            </span>
            <h2 className="mt-2 text-[22px] font-medium leading-tight">{product.name}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="text-[15px]">
                {size && product.sizePrices?.[size] !== undefined
                  ? formatPrice(priceFor(product, size))
                  : formatPriceRange(product.price, product.priceMax)}
              </span>
              {product.oldPrice && (
                <span className="text-[12px] text-muted line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              {product.rating && (
                <span className="text-[11px]">
                  <span className="text-coral">★</span> {product.rating.toFixed(1)}
                </span>
              )}
            </div>

            <p className="mt-4 text-[12px] leading-relaxed text-muted">{product.description}</p>

            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <p className="field-label">Color{color ? ` ${color}` : ""}</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColor(c.name)}
                      aria-label={c.name}
                      aria-pressed={color === c.name}
                      className={cn(
                        "h-7 w-7 rounded-full border transition-all",
                        color === c.name ? "border-ink ring-1 ring-ink ring-offset-1" : "border-line"
                      )}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes.length > 1 && (
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <p className="field-label">Size{size ? ` — ${size}` : ""}</p>
                  {product.category !== "accessories" && (
                    <button
                      type="button"
                      onClick={() => setSizeGuide(true)}
                      className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-label transition-colors hover:text-coral"
                    >
                      <Ruler size={12} strokeWidth={1.5} /> Size guide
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
                        "h-9 min-w-[44px] border px-3 text-[11px] font-medium uppercase tracking-label transition-colors",
                        size === s
                          ? "border-ink bg-ink text-white"
                          : "border-line hover:border-ink"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-stretch gap-2">
              <div className="flex h-11 items-center border border-line">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-full w-10 items-center justify-center hover:bg-panel"
                  aria-label="Decrease quantity"
                >
                  <Minus size={13} />
                </button>
                <span className="w-8 text-center text-[12px]" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  className="flex h-full w-10 items-center justify-center hover:bg-panel"
                  aria-label="Increase quantity"
                >
                  <Plus size={13} />
                </button>
              </div>
              <button
                type="button"
                onClick={add}
                disabled={product.outOfStock}
                className="btn-primary flex-1 disabled:cursor-not-allowed disabled:border-line disabled:bg-line disabled:text-muted"
              >
                Add to cart
              </button>
              <StockBadge product={product} size="md" />
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={saved}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-line transition-colors hover:border-ink"
              >
                <Heart
                  size={16}
                  strokeWidth={1.5}
                  className={saved ? "fill-coral text-coral" : ""}
                />
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={() => setQuickView(null)}
              className="btn-ghost mt-5 self-start border-b border-ink pb-1"
            >
              View full details
            </Link>
          </div>
        </div>
      </Modal>
      <NotifyModal product={product} open={notifyOpen} onClose={() => setNotifyOpen(false)} />
      <SizeGuideModal open={sizeGuide} onClose={() => setSizeGuide(false)} />
    </>
  );
}
