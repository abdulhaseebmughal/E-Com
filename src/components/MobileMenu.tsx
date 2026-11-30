import { ChevronDown, Heart, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MEGA_MENU, NAV, SITE } from "../data/site";
import { cn } from "../lib/utils";
import { useStore } from "../store/useStore";
import { Drawer } from "./Drawer";

export function MobileMenu() {
  const open = useStore((s) => s.menuOpen);
  const setOpen = useStore((s) => s.setMenuOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const cartCount = useStore((s) => s.cart.reduce((n, l) => n + l.qty, 0));
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (open) setExpanded(null);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <Drawer open={open} onClose={close} title="Menu" side="left" widthClass="w-[86%] max-w-[360px]">
      <nav aria-label="Mobile navigation" className="px-6 py-4">
        <ul className="divide-y divide-line">
          {NAV.map((item) => {
            const hasChildren = Boolean(item.children || item.mega);
            const isOpen = expanded === item.label;
            return (
              <li key={item.label}>
                <div className="flex items-center justify-between">
                  <Link
                    to={item.to}
                    onClick={close}
                    className="flex-1 py-4 text-[12px] font-semibold uppercase tracking-label"
                  >
                    {item.label}
                  </Link>
                  {hasChildren && (
                    <button
                      type="button"
                      aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label}`}
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : item.label)}
                      className="p-3"
                    >
                      <ChevronDown
                        size={15}
                        strokeWidth={1.5}
                        className={cn("transition-transform", isOpen && "rotate-180")}
                      />
                    </button>
                  )}
                </div>

                {hasChildren && isOpen && (
                  <div className="pb-4 pl-1">
                    {item.children && (
                      <ul className="space-y-1.5">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              to={child.to}
                              onClick={close}
                              className="block py-1.5 text-[12px] text-muted hover:text-ink"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.mega && (
                      <div className="space-y-5 pt-2">
                        {MEGA_MENU.map((col) => (
                          <div key={col.title}>
                            <Link
                              to={col.to}
                              onClick={close}
                              className="text-[11px] font-semibold uppercase tracking-label"
                            >
                              {col.title}
                            </Link>
                            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                              {col.links.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    to={link.to}
                                    onClick={close}
                                    className="text-[12px] text-muted hover:text-ink"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-8 space-y-1 border-t border-line pt-6">
          <button
            type="button"
            onClick={() => {
              close();
              setSearchOpen(true);
            }}
            className="flex w-full items-center gap-3 py-2 text-[12px] uppercase tracking-label"
          >
            <Search size={16} strokeWidth={1.5} /> Search
          </button>
          <Link
            to="/wishlist"
            onClick={close}
            className="flex w-full items-center gap-3 py-2 text-[12px] uppercase tracking-label"
          >
            <Heart size={16} strokeWidth={1.5} /> Wishlist
          </Link>
          <Link
            to="/account"
            onClick={close}
            className="flex items-center gap-3 py-2 text-[12px] uppercase tracking-label"
          >
            <User size={16} strokeWidth={1.5} /> Account
          </Link>
          <button
            type="button"
            onClick={() => {
              close();
              setCartOpen(true);
            }}
            className="flex items-center gap-3 py-2 text-[12px] uppercase tracking-label"
          >
            <ShoppingBag size={16} strokeWidth={1.5} /> Bag ({cartCount})
          </button>
        </div>

        <p className="mt-8 text-[10px] uppercase leading-relaxed tracking-wide2 text-muted">
          {SITE.announcement}
        </p>
      </nav>
    </Drawer>
  );
}
