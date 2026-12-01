import { Check, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import { useStore } from "../store/useStore";
import { pauseSmoothScroll } from "./SmoothScroll";

const EASE = "cubic-bezier(0.22,1,0.36,1)";
const OPEN_MS = 700;
const CLOSE_MS = 420;

/** Background photo for the popup, from public/popup (text removed so the live timer sits on it). */
export const POPUP_BACKGROUND = "/popup/background.jpg";

/**
 * Opening date and time in Pakistan time (UTC+5). Keep it equal to LAUNCH_AT in
 * public/coming-soon/index.html so the page and the popup count to the same moment.
 */
export const LAUNCH_AT = new Date("2027-01-01T00:00:00+05:00").getTime();

const pad = (n: number) => (n < 10 ? `0${n}` : String(n));

function timeLeft() {
  const left = Math.max(0, Math.floor((LAUNCH_AT - Date.now()) / 1000));
  return {
    weeks: String(Math.floor(left / 604800)),
    days: String(Math.floor((left % 604800) / 86400)),
    hours: pad(Math.floor((left % 86400) / 3600)),
    minutes: pad(Math.floor((left % 3600) / 60)),
    seconds: pad(left % 60),
    done: left === 0,
  };
}

/** Live countdown that ticks on each real second, like a digital clock. */
function useCountdown(active: boolean) {
  const [t, setT] = useState(timeLeft);
  useEffect(() => {
    if (!active) return;
    let timer = 0;
    const tick = () => {
      const next = timeLeft();
      setT(next);
      if (!next.done) timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [active]);
  return t;
}

/** Fades and lifts one block of the popup content in after the panel arrives. */
const rise = (shown: boolean, delay: number): React.CSSProperties => ({
  opacity: shown ? 1 : 0,
  transform: shown ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
  transition: `opacity 700ms ${EASE} ${shown ? delay : 0}ms, transform 700ms ${EASE} ${shown ? delay : 0}ms`,
});

function ComingSoonContent({ shown }: { shown: boolean }) {
  const t = useCountdown(shown);
  const [step, setStep] = useState<"button" | "form" | "thanks">("button");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === "form") inputRef.current?.focus();
  }, [step]);

  const units: [string, string][] = [
    [t.weeks, "Weeks"],
    [t.days, "Days"],
    [t.hours, "Hours"],
    [t.minutes, "Minutes"],
    [t.seconds, "Seconds"],
  ];

  return (
    <div className="relative z-[1] flex h-full w-full flex-col items-center justify-center px-5 py-14 text-center text-white sm:px-10">
      <h2
        className="font-sans text-[38px] font-medium uppercase leading-[1.02] tracking-[-0.035em] sm:text-[58px] lg:text-[84px]"
        style={rise(shown, 120)}
      >
        We will opening soon
      </h2>
      <p
        className="mx-auto mt-6 max-w-[640px] text-[14px] leading-[1.85] text-white/80 sm:mt-8 sm:text-[17px]"
        style={rise(shown, 200)}
      >
        Thank you for visiting our website. We are excited to announce that we will be opening soon. Our
        team is working hard behind the scenes to bring you the latest fashion trends and styles.
      </p>

      <ul
        className="mt-8 flex justify-center gap-3 sm:mt-10 sm:gap-12 lg:gap-16"
        aria-label="Time left until opening"
        style={rise(shown, 280)}
      >
        {units.map(([value, label]) => (
          <li key={label} className="flex min-w-[48px] flex-col items-center sm:min-w-[64px]">
            <span className="text-[30px] font-medium leading-none tabular-nums tracking-[-0.01em] sm:text-[46px]">
              {value}
            </span>
            <span className="my-3 h-1 w-1 bg-coral sm:my-4" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.06em] sm:text-[13px]">{label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-9 flex min-h-[64px] w-full justify-center sm:mt-11" style={rise(shown, 360)}>
        {step === "button" && (
          <button
            type="button"
            onClick={() => setStep("form")}
            className="h-14 min-w-[220px] bg-ink px-8 text-[14px] font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-300 hover:bg-white hover:text-ink sm:h-16 sm:min-w-[250px]"
          >
            Notify me
          </button>
        )}
        {step === "form" && (
          <form
            noValidate
            className="flex w-full max-w-[520px] flex-col gap-2 sm:flex-row sm:gap-0"
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
                setError(true);
                return;
              }
              setStep("thanks");
            }}
          >
            <label htmlFor="coming-soon-email" className="sr-only">
              Your email
            </label>
            <input
              ref={inputRef}
              id="coming-soon-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(false);
              }}
              placeholder={error ? "Please enter a valid email" : "Your email"}
              aria-invalid={error}
              autoComplete="email"
              className="h-14 min-w-0 flex-1 bg-white px-5 text-[15px] text-ink outline-none placeholder:text-muted sm:h-16"
            />
            <button
              type="submit"
              className="h-14 bg-ink px-8 text-[14px] font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-300 hover:bg-white hover:text-ink sm:h-16"
            >
              Notify me
            </button>
          </form>
        )}
        {step === "thanks" && (
          <p className="self-center text-[15px] text-white/85" role="status">
            Thank you. We will email you when we open.
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Coming Soon popup. Same layout and countdown as public/coming-soon/index.html, on the
 * photo from public/popup. It rises from the bottom of the screen into the centre.
 */
export function ComingSoonModal() {
  const open = useStore((s) => s.comingSoonOpen);
  const setOpen = useStore((s) => s.setComingSoonOpen);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Load the photo ahead of time so the popup opens complete, with no late image pop in.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const img = new Image();
      img.decoding = "async";
      img.src = POPUP_BACKGROUND;
    }, 1200);
    return () => window.clearTimeout(t);
  }, []);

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
        className="relative h-[min(88vh,720px)] w-full max-w-[1200px] overflow-hidden bg-[#2a2522] sm:h-auto sm:max-h-[88vh] sm:aspect-[1920/948]"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? "translate3d(0,0,0)" : "translate3d(0,60vh,0)",
          transition: `transform ${shown ? OPEN_MS : CLOSE_MS}ms ${EASE}, opacity ${shown ? OPEN_MS : CLOSE_MS}ms ${EASE}`,
          willChange: "transform, opacity",
        }}
      >
        <img
          src={POPUP_BACKGROUND}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[48%_center]"
        />
        {/* The photo is already toned down; a light shade keeps the copy readable on small screens. */}
        <div className="absolute inset-0 bg-black/15 sm:bg-black/5" aria-hidden="true" />
        <ComingSoonContent shown={shown} />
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
