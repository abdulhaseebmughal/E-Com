import { Minus, Plus, X } from "lucide-react";
import { Link } from "react-router-dom";
import { priceFor, productById } from "../data/products";
import { SITE } from "../data/site";
import { cn, formatPrice } from "../lib/utils";
import { useStore } from "../store/useStore";
import { Drawer } from "./Drawer";
import { SmartImage } from "./SmartImage";

export function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const setOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const removeLine = useStore((s) => s.removeLine);

  const lines = cart
    .map((line) => ({ line, product: productById(line.productId) }))
    .filter((x) => x.product);

  const subtotal = lines.reduce(
    (sum, { line, product }) => sum + (product ? priceFor(product, line.size) : 0) * line.qty,
    0
  );
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const threshold = SITE.freeShippingThreshold;
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, (subtotal / threshold) * 100);

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      title={`Your bag (${count})`}
      footer={
        lines.length > 0 ? (
          <div>
            <div className="mb-4 flex items-center justify-between text-[13px]">
              <span className="label-sm">Subtotal</span>
              <span className="font-medium" aria-live="polite">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mb-4 text-[11px] leading-relaxed text-muted">
              Shipping and discounts are calculated at checkout.
            </p>
            <div className="grid gap-2">
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Checkout
              </Link>
              <Link
                to="/cart"
                onClick={() => setOpen(false)}
                className="btn-secondary w-full"
              >
                View cart
              </Link>
            </div>
          </div>
        ) : undefined
      }
    >
      <div className="flex h-full flex-col">
        <div className="border-b border-line px-6 py-4">
          <p className="text-[11px] text-muted">
            {remaining > 0 ? (
              <>
                You are <span className="font-semibold text-ink">{formatPrice(remaining)}</span> away
                from free standard shipping.
              </>
            ) : (
              <span className="font-medium text-ink">You have unlocked free standard shipping.</span>
            )}
          </p>
          <div className="mt-3 h-[3px] w-full bg-line">
            <div
              className={cn("h-full transition-all duration-500", remaining > 0 ? "bg-ink" : "bg-coral")}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-[13px] font-medium">Your bag is empty.</p>
            <p className="mt-2 max-w-[240px] text-[12px] leading-relaxed text-muted">
              Explore the new season and find something worth keeping.
            </p>
            <Link to="/shop" onClick={() => setOpen(false)} className="btn-primary mt-6">
              Shop now
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {lines.map(({ line, product }) => {
              if (!product) return null;
              return (
                <li
                  key={`${line.productId}-${line.size}-${line.color ?? ""}`}
                  className="flex gap-4 px-6 py-5"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={() => setOpen(false)}
                    className="w-[84px] shrink-0"
                  >
                    <SmartImage
                      src={product.images.front}
                      alt={product.name}
                      wrapperClassName="aspect-[300/465] w-full"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide2 text-muted">
                          {product.brand}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setOpen(false)}
                          className="mt-0.5 block truncate text-[12px] font-medium hover:text-coral"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-[10px] uppercase tracking-label text-muted">
                          {line.size}
                          {line.color ? ` / ${line.color}` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.productId, line.size, line.color)}
                        className="p-1 text-muted hover:text-ink"
                        aria-label={`Remove ${product.name}`}
                      >
                        <X size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-3">
                      <div className="flex h-8 items-center border border-line">
                        <button
                          type="button"
                          onClick={() =>
                            setQty(line.productId, line.size, line.color, line.qty - 1)
                          }
                          className="flex h-full w-8 items-center justify-center hover:bg-panel"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-7 text-center text-[11px]" aria-live="polite">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQty(line.productId, line.size, line.color, line.qty + 1)
                          }
                          className="flex h-full w-8 items-center justify-center hover:bg-panel"
                          aria-label="Increase quantity"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                      <span className="text-[12px] font-medium">
                        {formatPrice(priceFor(product, line.size) * line.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Drawer>
  );
}
