import { Check, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import { useStore } from "../store/useStore";
import { pauseSmoothScroll } from "./SmoothScroll";

const EASE = "cubic-bezier(0.22,1,0.36,1)";
const OPEN_MS = 650;
const CLOSE_MS = 420;

/**
 * Coming Soon popup. It shows public/coming-soon/index.html itself, so the layout,
 * the women hero background and the live countdown are exactly the standalone page.
 * It rises from the bottom of the screen into the centre.
 */
export function ComingSoonModal() {
  const open = useStore((s) => s.comingSoonOpen);
  const setOpen = useStore((s) => s.setComingSoonOpen);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      pauseSmoothScroll(true);
      document.documentElement.style.overflow = "hidden";
      // Two frames so the start position paints before the transition runs.
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = window.setTimeout(() => {
      setMounted(false);
      pauseSmoothScroll(false);
      document.documentElement.style.overflow = "";
      lastFocus.current?.focus?.();
    }, CLOSE_MS);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Coming soon"
      data-lenis-prevent
    >
      <div
        className="absolute inset-0 bg-black/60"
        style={{ opacity: shown ? 1 : 0, transition: `opacity ${shown ? OPEN_MS : CLOSE_MS}ms ${EASE}` }}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        className="relative h-[min(760px,88vh)] w-full max-w-[1120px] overflow-hidden bg-[#1b1715]"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? "translate3d(0,0,0)" : "translate3d(0,60vh,0)",
          transition: `transform ${shown ? OPEN_MS : CLOSE_MS}ms ${EASE}, opacity ${shown ? OPEN_MS : CLOSE_MS}ms ${EASE}`,
          willChange: "transform, opacity",
        }}
      >
        <iframe title="Coming soon" src="/coming-soon/" className="h-full w-full border-0" />
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
        >
          <X size={16} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}

/**
 * Stock status action. In stock lists the products that are available; Out of stock
 * opens the Coming Soon popup. The dot shows the current product's own status.
 */
export function StockStatusMenu({
  status,
  size = "lg",
  align = "left",
  onInStock,
}: {
  status?: "in_stock" | "out_of_stock";
  size?: "lg" | "sm";
  align?: "left" | "right";
  onInStock?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const setComingSoonOpen = useStore((s) => s.setComingSoonOpen);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const chooseInStock = () => {
    setOpen(false);
    if (onInStock) onInStock();
    else navigate("/shop?stock=true");
  };
  const chooseOutOfStock = () => {
    setOpen(false);
    setComingSoonOpen(true);
  };

  const option =
    "flex w-full items-center gap-2.5 px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-label text-ink transition-colors duration-200 hover:bg-panel";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex items-center gap-2 border border-ink bg-white font-semibold uppercase text-ink transition-colors duration-200 hover:bg-ink hover:text-white",
          size === "lg" ? "h-12 px-5 text-[11px] tracking-label" : "h-10 px-4 text-[10px] tracking-wide2"
        )}
      >
        {status && (
          <span
            className={cn("h-2 w-2 rounded-full", status === "out_of_stock" ? "bg-[#d42a2a]" : "bg-[#159a4a]")}
            aria-label={status === "out_of_stock" ? "This item is out of stock" : "This item is in stock"}
          />
        )}
        Stock status
        <ChevronDown
          size={13}
          strokeWidth={1.5}
          className="transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
          aria-hidden="true"
        />
      </button>
      <div
        role="menu"
        className={cn(
          "absolute top-full z-40 mt-1 min-w-[190px] origin-top border border-line bg-white py-1",
          align === "right" ? "right-0" : "left-0",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        style={{
          opacity: open ? 1 : 0,
          transform: open ? "translate3d(0,0,0)" : "translate3d(0,-6px,0)",
          transition: `opacity 220ms ${EASE}, transform 220ms ${EASE}`,
        }}
        aria-hidden={!open}
      >
        <button type="button" role="menuitem" tabIndex={open ? 0 : -1} onClick={chooseInStock} className={option}>
          <span className="h-2 w-2 rounded-full bg-[#159a4a]" aria-hidden="true" />
          In stock
          {status === "in_stock" && <Check size={13} strokeWidth={1.8} className="ml-auto" aria-hidden="true" />}
        </button>
        <button type="button" role="menuitem" tabIndex={open ? 0 : -1} onClick={chooseOutOfStock} className={option}>
          <span className="h-2 w-2 rounded-full bg-[#d42a2a]" aria-hidden="true" />
          Out of stock
          {status === "out_of_stock" && <Check size={13} strokeWidth={1.8} className="ml-auto" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
