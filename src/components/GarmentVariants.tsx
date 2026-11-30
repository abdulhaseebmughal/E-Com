import { useEffect, useState } from "react";
import type { Product } from "../data/products";
import { recolorGarment } from "../lib/recolor";
import { cn } from "../lib/utils";

const FADE_MS = 700;

export interface GarmentVariants {
  /** Colour the photos were shot in. */
  baseName?: string;
  /** Other colours a recoloured photo can exist for. */
  variantNames: string[];
  /** `${image}|${colour}` to recoloured blob URL, filled in as each one is ready. */
  urls: Record<string, string>;
}

/**
 * Prepares a recoloured copy of every product photo for every non base colour, in the
 * background after the page has painted, so switching colour is instant.
 */
export function useGarmentVariants(product: Product | undefined): GarmentVariants {
  const [urls, setUrls] = useState<Record<string, string>>({});
  const colors = product?.colors ?? [];
  const baseName = colors.length > 1 ? product?.defaults?.color ?? colors[0].name : undefined;
  const variantNames = baseName ? colors.filter((c) => c.name !== baseName).map((c) => c.name) : [];

  useEffect(() => {
    setUrls({});
    if (!product || !baseName) return;
    const base = product.colors?.find((c) => c.name === baseName);
    if (!base) return;
    let alive = true;
    const timer = window.setTimeout(() => {
      for (const img of product.gallery) {
        for (const c of product.colors ?? []) {
          if (c.name === base.name) continue;
          recolorGarment(img, base.hex, c.hex).then((url) => {
            if (alive && url) setUrls((prev) => ({ ...prev, [`${img}|${c.name}`]: url }));
          });
        }
      }
    }, 250);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id, baseName]);

  return { baseName, variantNames, urls };
}

/**
 * Recoloured copies of one photo stacked over the original. The chosen colour fades in on
 * top; the colour it replaces stays underneath until the fade ends, so the switch never
 * dips through the original colour.
 */
export function VariantLayers({
  img,
  color,
  garment,
  fit = "object-contain",
}: {
  img: string;
  color: string;
  garment: GarmentVariants;
  fit?: "object-contain" | "object-cover";
}) {
  if (!garment.variantNames.length) return null;
  const activeReady = Boolean(garment.urls[`${img}|${color}`]);
  return (
    <>
      {garment.variantNames.map((name) => {
        const url = garment.urls[`${img}|${name}`];
        if (!url) return null;
        const active = name === color;
        return <Layer key={name} url={url} active={active} holdUnder={!active && activeReady} fit={fit} />;
      })}
    </>
  );
}

function Layer({
  url,
  active,
  holdUnder,
  fit,
}: {
  url: string;
  active: boolean;
  holdUnder: boolean;
  fit: string;
}) {
  const [decoded, setDecoded] = useState(false);
  return (
    <img
      src={url}
      alt=""
      aria-hidden="true"
      draggable={false}
      onLoad={() => requestAnimationFrame(() => setDecoded(true))}
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full transition-opacity ease-[cubic-bezier(0.4,0,0.2,1)]",
        fit,
        active && decoded ? "z-[2] opacity-100" : "z-[1] opacity-0"
      )}
      style={{
        transitionDuration: `${FADE_MS}ms`,
        transitionDelay: holdUnder ? `${FADE_MS}ms` : "0ms",
      }}
    />
  );
}
