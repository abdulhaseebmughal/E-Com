import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

let instance: Lenis | null = null;

/** Freezes page scrolling while a full screen popup is open. */
export const pauseSmoothScroll = (pause: boolean) => {
  if (!instance) return;
  if (pause) instance.stop();
  else instance.start();
};

/** Smooth inertial page scrolling. Reduced motion users keep native scrolling. */
export function SmoothScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      touchMultiplier: 1.4,
    });
    instance = lenis;
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      instance = null;
    };
  }, []);

  useEffect(() => {
    if (instance) instance.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
