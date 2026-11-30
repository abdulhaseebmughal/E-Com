import { MARQUEE_ITEMS } from "../data/content";

// Enough repeats that one group is wider than very wide screens, so the -50% loop never shows a gap.
const GROUP = Array.from({ length: 4 }, () => MARQUEE_ITEMS).flat();

export function Marquee({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div
      className={
        tone === "dark"
          ? "overflow-hidden border-y border-white/15 bg-night py-5 text-white md:py-6"
          : "overflow-hidden border-y border-ink bg-white py-5 text-ink md:py-6"
      }
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {GROUP.map((item, i) => (
              <li
                key={i}
                className="flex items-center whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.02em] md:text-[13px]"
              >
                {item}
                <span className="px-3 md:px-4">·</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
