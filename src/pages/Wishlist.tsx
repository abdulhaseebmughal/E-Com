import { Heart, ShoppingBag, X } from "lucide-react";
import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { PriceBlock, StockBadge } from "../components/ProductCard";
import { PageHeader } from "../components/SectionTitle";
import { SmartImage } from "../components/SmartImage";
import { productById } from "../data/products";
import { useStore } from "../store/useStore";

export function Wishlist() {
  const wishlist = useStore((s) => s.wishlist);
  const removeFromWishlist = useStore((s) => s.removeFromWishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);
  const setQuickView = useStore((s) => s.setQuickView);
  const setCartOpen = useStore((s) => s.setCartOpen);

  const products = wishlist.map((id) => productById(id)).filter(Boolean);

  const moveToCart = (id: string) => {
    const product = productById(id);
    if (!product) return;
    if (product.outOfStock) return;
    if (product.sizes.length > 1) {
      setQuickView(id);
      return;
    }
    addToCart(product, product.sizes[0], product.colors?.[0]?.name, 1);
    removeFromWishlist(id);
    setCartOpen(true);
  };

  return (
    <>
      <PageMeta title="Wishlist" description="The pieces you have saved at MODERNO." />
      <PageHeader
        title="Wishlist"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Wishlist" }]}
      >
        <p className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">
          {products.length} saved piece{products.length === 1 ? "" : "s"}
        </p>
      </PageHeader>

      <div className="mx-auto max-w-site px-5 pb-24 pt-6">
        {products.length === 0 ? (
          <div className="flex flex-col items-center border border-line px-6 py-24 text-center">
            <Heart size={30} strokeWidth={1} className="text-muted" />
            <p className="mt-4 text-[15px] font-medium">Your wishlist is empty.</p>
            <p className="mt-2 max-w-[340px] text-[12px] leading-relaxed text-muted">
              Tap the heart on any piece to keep it here for later.
            </p>
            <Link to="/shop" className="btn-primary mt-7">
              Discover the collection
            </Link>
          </div>
        ) : (
          <div className="flex flex-wrap">
            {products.map((product) => {
              if (!product) return null;
              return (
                <article
                  key={product.id}
                  className="group relative -mb-px -mr-px flex w-1/2 flex-col border border-line bg-white md:w-1/3 lg:w-1/4"
                >
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center bg-white/95 transition-colors hover:bg-ink hover:text-white"
                  >
                    <X size={15} strokeWidth={1.5} />
                  </button>
                  <Link to={`/product/${product.slug}`}>
                    <SmartImage
                      src={product.images.front}
                      alt={`${product.brand} ${product.name}`}
                      wrapperClassName="aspect-[300/465] w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[9px] font-semibold uppercase tracking-wide2 text-muted">
                      {product.brand}
                    </span>
                    <Link
                      to={`/product/${product.slug}`}
                      className="mt-1 text-[13px] font-medium leading-snug hover:text-coral"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-2">
                      <PriceBlock product={product} />
                    </div>
                    <StockBadge product={product} size="sm" className="mt-2 self-start" />
                    <div className="mt-auto pt-4">
                      <button
                        type="button"
                        onClick={() => moveToCart(product.id)}
                        disabled={product.outOfStock}
                        className="flex h-10 w-full items-center justify-center gap-2 border border-ink text-[10px] font-semibold uppercase tracking-label transition-colors hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:border-line disabled:text-muted disabled:hover:bg-white disabled:hover:text-muted"
                      >
                        <ShoppingBag size={13} strokeWidth={1.5} />
                        Move to cart
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
