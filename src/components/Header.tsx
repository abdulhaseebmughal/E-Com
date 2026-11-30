import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MEGA_MENU, NAV, SITE } from "../data/site";
import { ASSETS } from "../data/assets";
import { cn } from "../lib/utils";
import { useStore } from "../store/useStore";
import { SmartImage } from "./SmartImage";

const iconBtn =
  "relative flex h-10 w-10 items-center justify-center transition-colors hover:text-coral";

function CountDot({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-coral px-1 text-[9px] font-bold leading-none text-white">
      {count > 99 ? "99+" : count}
    </span>
  );
}

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const cartCount = useStore((s) => s.cart.reduce((n, l) => n + l.qty, 0));
  const wishlistCount = useStore((s) => s.wishlist.length);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const setMenuOpen = useStore((s) => s.setMenuOpen);

  const isActive = (item: (typeof NAV)[number]) => {
    const matches = (to: string) => {
      const base = to.split("?")[0];
      return base === "/" ? location.pathname === "/" : location.pathname.startsWith(base);
    };
    if (item.to === "/") return matches("/");
    return matches(item.to) || Boolean(item.children?.some((c) => matches(c.to)));
  };

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y < 120) {
        setHidden(false);
      } else if (y > lastY + 6) {
        setHidden(true);
      } else if (y < lastY - 6) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setHidden(false);
  }, [location.pathname, location.search]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-white transition-transform duration-300",
        hidden && "-translate-y-full"
      )}
    >
      <div
        className={cn(
          "grid grid-cols-[1fr_auto_1fr] items-center px-4 transition-all duration-300 md:px-6",
          scrolled ? "h-[56px]" : "h-[64px]"
        )}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={cn(iconBtn, "-ml-2 lg:hidden")}
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
          <span className="hidden text-[10px] font-semibold uppercase tracking-wide2 lg:inline">
            {SITE.announcement}
          </span>
        </div>

        <Link to="/" aria-label={`${SITE.brandName} home`} className="flex items-center justify-center">
          <img
            src={ASSETS.logo}
            alt={SITE.brandName}
            className={cn(
              "h-auto transition-all duration-300",
              scrolled ? "w-[104px] md:w-[112px]" : "w-[96px] md:w-[124px]"
            )}
          />
        </Link>

        <div className="flex items-center justify-end gap-0.5 md:gap-1.5">
          <Link to="/account" className={cn(iconBtn, "hidden sm:flex")} aria-label="Account">
            <User size={20} strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className={iconBtn}
            aria-label="Search"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link
            to="/wishlist"
            className={cn(iconBtn, "hidden sm:flex")}
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <Heart size={20} strokeWidth={1.5} />
            <CountDot count={wishlistCount} />
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className={iconBtn}
            aria-label={`Shopping bag, ${cartCount} items`}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <CountDot count={cartCount} />
          </button>
        </div>
      </div>

      <div className="relative hidden border-t border-line lg:block">
        <nav aria-label="Main navigation">
          <ul className="flex h-11 items-center justify-center gap-10">
            {NAV.map((item) => (
              <li key={item.label} className={cn("group", item.mega ? "static" : "relative")}>
                <Link
                  to={item.to}
                  aria-current={!item.mega && isActive(item) ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center gap-1.5 border-b-2 border-transparent text-[12px] font-medium uppercase tracking-[0.02em] transition-colors hover:text-coral",
                    !item.mega && isActive(item) && "border-ink text-ink"
                  )}
                >
                  {item.label}
                  {(item.children || item.mega) && (
                    <ChevronDown size={12} strokeWidth={1.5} className="mt-px" aria-hidden="true" />
                  )}
                </Link>

                {item.children && (
                  <div className="invisible absolute left-1/2 top-full z-50 min-w-[210px] -translate-x-1/2 border border-line bg-white p-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.to}
                            className="block px-3 py-2.5 text-[11px] font-medium uppercase tracking-label text-muted transition-colors hover:bg-panel hover:text-ink"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.mega && (
                  <div className="invisible absolute inset-x-0 top-full z-50 border-y border-line bg-white opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="mx-auto grid max-w-site grid-cols-[repeat(4,1fr)_260px] gap-8 px-8 py-9">
                      {MEGA_MENU.map((col) => (
                        <div key={col.title}>
                          <Link
                            to={col.to}
                            className="text-[12px] font-semibold uppercase tracking-label hover:text-coral"
                          >
                            {col.title}
                          </Link>
                          <ul className="mt-4 space-y-2.5">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <Link
                                  to={link.to}
                                  className="text-[12px] text-muted transition-colors hover:text-ink"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link to="/shop" className="group/promo relative block overflow-hidden">
                        <SmartImage
                          src={ASSETS.megaPromo}
                          alt="The collections edit"
                          wrapperClassName="aspect-[4/5] w-full"
                          imgClassName="transition-transform duration-700 group-hover/promo:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-black/45 px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-wide2 text-white">
                          The Collections Edit — Shop Now
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
