import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "../data/products";

export interface CartLine {
  productId: string;
  size: string;
  color?: string;
  qty: number;
}

export interface Order {
  id: string;
  date: string;
  email: string;
  total: number;
  items: { productId: string; name: string; size: string; color?: string; qty: number; price: number }[];
}

export interface AccountUser {
  name: string;
  email: string;
}

export interface Toast {
  id: number;
  message: string;
  tone: "success" | "error";
}

interface StoreState {
  cart: CartLine[];
  wishlist: string[];
  account: AccountUser | null;
  orders: Order[];
  // transient UI
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickViewId: string | null;
  filterOpen: boolean;
  comingSoonOpen: boolean;
  toasts: Toast[];
  // cart
  addToCart: (product: Product, size: string, color?: string, qty?: number) => void;
  setQty: (productId: string, size: string, color: string | undefined, qty: number) => void;
  removeLine: (productId: string, size: string, color?: string) => void;
  clearCart: () => void;
  cartCount: () => number;
  // wishlist
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  // account
  login: (user: AccountUser) => void;
  register: (user: AccountUser) => void;
  logout: () => void;
  addOrder: (order: Order) => void;
  // ui
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setQuickView: (id: string | null) => void;
  setFilterOpen: (open: boolean) => void;
  setComingSoonOpen: (open: boolean) => void;
  toast: (message: string, tone?: "success" | "error") => void;
  dismissToast: (id: number) => void;
}

let toastSeed = 0;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      account: null,
      orders: [],
      cartOpen: false,
      searchOpen: false,
      menuOpen: false,
      quickViewId: null,
      filterOpen: false,
      comingSoonOpen: false,
      toasts: [],

      addToCart: (product, size, color, qty = 1) => {
        set((state) => {
          const existing = state.cart.find(
            (l) => l.productId === product.id && l.size === size && l.color === color
          );
          const cart = existing
            ? state.cart.map((l) =>
                l === existing ? { ...l, qty: Math.min(99, l.qty + qty) } : l
              )
            : [...state.cart, { productId: product.id, size, color, qty }];
          return { cart };
        });
        get().toast(`${product.name} added to bag`);
      },

      setQty: (productId, size, color, qty) =>
        set((state) => ({
          cart: state.cart
            .map((l) =>
              l.productId === productId && l.size === size && l.color === color
                ? { ...l, qty: Math.max(0, Math.min(99, qty)) }
                : l
            )
            .filter((l) => l.qty > 0),
        })),

      removeLine: (productId, size, color) =>
        set((state) => ({
          cart: state.cart.filter(
            (l) => !(l.productId === productId && l.size === size && l.color === color)
          ),
        })),

      clearCart: () => set({ cart: [] }),

      cartCount: () => get().cart.reduce((n, l) => n + l.qty, 0),

      toggleWishlist: (productId) => {
        const inList = get().wishlist.includes(productId);
        set((state) => ({
          wishlist: inList
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }));
        get().toast(inList ? "Removed from wishlist" : "Saved to wishlist");
      },

      removeFromWishlist: (productId) =>
        set((state) => ({ wishlist: state.wishlist.filter((id) => id !== productId) })),

      login: (user) => set({ account: user }),
      register: (user) => set({ account: user }),
      logout: () => set({ account: null }),
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),

      setCartOpen: (open) => set({ cartOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setMenuOpen: (open) => set({ menuOpen: open }),
      setQuickView: (id) => set({ quickViewId: id }),
      setFilterOpen: (open) => set({ filterOpen: open }),
      setComingSoonOpen: (open) => set({ comingSoonOpen: open }),

      toast: (message, tone = "success") => {
        const id = ++toastSeed;
        set((state) => ({ toasts: [...state.toasts, { id, message, tone }] }));
        window.setTimeout(() => {
          set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
        }, 3200);
      },

      dismissToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: "moderno-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        account: state.account,
        orders: state.orders,
      }),
    }
  )
);
