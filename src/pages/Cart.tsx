import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { PageHeader } from "../components/SectionTitle";
import { SmartImage } from "../components/SmartImage";
import { priceFor, productById } from "../data/products";
import { SITE } from "../data/site";
import { formatPrice } from "../lib/utils";
import { useStore } from "../store/useStore";

export const COUPON_KEY = "moderno-coupon";

export function Cart() {
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const removeLine = useStore((s) => s.removeLine);
  const toast = useStore((s) => s.toast);

  const [coupon, setCoupon] = useState<string>(() => {
    try {
      return sessionStorage.getItem(COUPON_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const lines = cart
    .map((line) => ({ line, product: productById(line.productId) }))
    .filter((x) => x.product);

  const subtotal = lines.reduce(
    (sum, { line, product }) => sum + (product ? priceFor(product, line.size) : 0) * line.qty,
    0
  );
  const discount = coupon ? subtotal * 0.1 : 0;
  const shipping = subtotal === 0 || subtotal >= SITE.freeShippingThreshold ? 0 : 15;
  const total = subtotal - discount + shipping;

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() !== "MODERNO10") {
      setCouponError("That code is not valid. Try MODERNO10.");
      return;
    }
    setCouponError("");
    setCoupon("MODERNO10");
    setCouponInput("");
    try {
      sessionStorage.setItem(COUPON_KEY, "MODERNO10");
    } catch {
      /* ignore */
    }
    toast("Coupon applied — 10% off your order.");
  };

  const removeCoupon = () => {
    setCoupon("");
    try {
      sessionStorage.removeItem(COUPON_KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <PageMeta title="Shopping Bag" description="Review the pieces in your MODERNO shopping bag." />
      <PageHeader title="Cart" breadcrumb={[{ label: "Home", to: "/" }, { label: "Cart" }]} />

      {lines.length === 0 ? (
        <div className="mx-auto max-w-site px-5 pb-24 pt-8">
          <div className="flex flex-col items-center border border-line px-6 py-24 text-center">
            <p className="text-[16px] font-medium">Your bag is empty.</p>
            <p className="mt-2 max-w-[320px] text-[12px] leading-relaxed text-muted">
              Discover the season's edit and add the pieces worth keeping.
            </p>
            <Link to="/shop" className="btn-primary mt-7">
              Continue shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-site px-5 pb-20 pt-8">
          <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
            <div>
              <div className="hidden grid-cols-[1fr_120px_140px_100px_32px] gap-4 border-b border-ink pb-3 text-[9px] font-semibold uppercase tracking-wide2 text-muted md:grid">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
                <span className="sr-only">Remove</span>
              </div>

              <ul className="divide-y divide-line">
                {lines.map(({ line, product }) => {
                  if (!product) return null;
                  const key = `${line.productId}-${line.size}-${line.color ?? ""}`;
                  return (
                    <li
                      key={key}
                      className="grid grid-cols-[92px_1fr] gap-4 py-5 md:grid-cols-[1fr_120px_140px_100px_32px] md:items-center"
                    >
                      <div className="flex gap-4 md:col-span-1">
                        <Link to={`/product/${product.slug}`} className="w-[92px] shrink-0">
                          <SmartImage
                            src={product.images.front}
                            alt={product.name}
                            wrapperClassName="aspect-[300/465] w-full"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-semibold uppercase tracking-wide2 text-muted">
                            {product.brand}
                          </p>
                          <Link
                            to={`/product/${product.slug}`}
                            className="mt-1 block text-[12px] font-medium leading-snug hover:text-coral"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1.5 text-[10px] uppercase tracking-label text-muted">
                            Size: {line.size}
                            {line.color ? ` / ${line.color}` : ""}
                          </p>
                          <p className="mt-1 text-[12px] md:hidden">
                            {formatPrice(priceFor(product, line.size))}
                          </p>
                        </div>
                      </div>

                      <div className="hidden text-[12px] md:block">
                        {formatPrice(priceFor(product, line.size))}
                      </div>

                      <div className="col-span-2 flex items-center justify-between md:col-span-1">
                        <div className="flex h-9 items-center border border-line">
                          <button
                            type="button"
                            onClick={() => setQty(line.productId, line.size, line.color, line.qty - 1)}
                            className="flex h-full w-9 items-center justify-center hover:bg-panel"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-[11px]" aria-live="polite">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(line.productId, line.size, line.color, line.qty + 1)}
                            className="flex h-full w-9 items-center justify-center hover:bg-panel"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <div className="flex items-center gap-4 md:hidden">
                          <span className="text-[12px] font-medium">
                            {formatPrice(priceFor(product, line.size) * line.qty)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeLine(line.productId, line.size, line.color)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1 text-muted hover:text-coral"
                          >
                            <Trash2 size={15} strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>

                      <div className="hidden text-[12px] font-medium md:block">
                        {formatPrice(priceFor(product, line.size) * line.qty)}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.productId, line.size, line.color)}
                        aria-label={`Remove ${product.name}`}
                        className="hidden justify-self-end p-1 text-muted hover:text-coral md:block"
                      >
                        <Trash2 size={15} strokeWidth={1.5} />
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <Link
                  to="/shop"
                  className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-label hover:text-coral"
                >
                  <ArrowLeft size={13} strokeWidth={1.5} /> Continue shopping
                </Link>
                <form onSubmit={applyCoupon} className="flex w-full max-w-[400px] gap-2" noValidate>
                  <label htmlFor="coupon" className="sr-only">
                    Coupon code
                  </label>
                  <input
                    id="coupon"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      setCouponError("");
                    }}
                    placeholder={coupon ? "MODERNO10 applied" : "Coupon code"}
                    className="field h-11 flex-1"
                    aria-invalid={Boolean(couponError)}
                  />
                  <button type="submit" className="btn-secondary h-11 shrink-0 px-5">
                    Apply
                  </button>
                </form>
              </div>
              {couponError && <p role="alert" className="mt-2 text-right text-[11px] text-coral">{couponError}</p>}
            </div>

            <aside className="h-fit border border-line p-6 lg:sticky lg:top-[136px]">
              <h2 className="text-[12px] font-semibold uppercase tracking-label">Order summary</h2>
              <dl className="mt-5 space-y-3 text-[12px]">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Shipping</dt>
                  <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
                </div>
                {coupon && (
                  <div className="flex justify-between text-coral">
                    <dt>Discount (MODERNO10)</dt>
                    <dd>−{formatPrice(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-line pt-3 text-[14px] font-medium">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              {coupon ? (
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="mt-4 text-[10px] font-semibold uppercase tracking-label text-muted underline underline-offset-4 hover:text-ink"
                >
                  Remove coupon
                </button>
              ) : (
                <p className="mt-4 text-[10px] uppercase tracking-wide2 text-muted">
                  First order? Use code MODERNO10 for 10% off.
                </p>
              )}
              <Link to="/checkout" className="btn-primary mt-6 w-full">
                Proceed to checkout
              </Link>
              <p className="mt-4 text-[10px] leading-relaxed text-muted">
                Free standard shipping on orders over {formatPrice(SITE.freeShippingThreshold)}.
                Secure checkout and 30-day returns.
              </p>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
