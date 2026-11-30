import type { BrandEntry } from "../data/content";
import { cn } from "../lib/utils";

/** Typographic brand logo. */
export function BrandMark({ brand, className }: { brand: BrandEntry; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex flex-col items-center whitespace-nowrap leading-none text-ink",
        brand.className,
        className
      )}
    >
      {brand.label}
      {brand.sub && (
        <span className="mt-1 text-[0.36em] font-semibold tracking-[0.3em]">{brand.sub}</span>
      )}
    </span>
  );
}
