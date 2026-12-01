import { useState } from "react";
import { SIZE_CHART } from "../data/content";
import { SITE } from "../data/site";
import { cn } from "../lib/utils";
import { Modal } from "./Modal";

const toCm = (inches: number) => Math.round(inches * 2.54);

export function SizeGuideModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const range = ([a, b]: number[]) =>
    unit === "in" ? `${a} to ${b}` : `${toCm(a)} to ${toCm(b)}`;

  return (
    <Modal open={open} onClose={onClose} title="Size guide" widthClass="max-w-2xl">
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[420px] text-[12px] leading-relaxed text-muted">{SIZE_CHART.note}</p>
          <div className="flex border border-line" role="group" aria-label="Measurement unit">
            {(["in", "cm"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                aria-pressed={unit === u}
                className={cn(
                  "h-8 w-12 text-[11px] font-semibold uppercase transition-colors",
                  unit === u ? "bg-ink text-white" : "hover:bg-panel"
                )}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-[12px]">
            <thead>
              <tr className="border-b border-ink text-[10px] uppercase tracking-label">
                <th className="py-2.5 pr-3 font-semibold">Size</th>
                <th className="py-2.5 pr-3 font-semibold">US</th>
                <th className="py-2.5 pr-3 font-semibold">Bust ({unit})</th>
                <th className="py-2.5 pr-3 font-semibold">Waist ({unit})</th>
                <th className="py-2.5 font-semibold">Hip ({unit})</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_CHART.rows.map((row) => (
                <tr key={row.size} className="border-b border-line transition-colors hover:bg-panel">
                  <td className="py-3 pr-3 font-semibold">{row.size}</td>
                  <td className="py-3 pr-3">{row.us}</td>
                  <td className="py-3 pr-3">{range(row.bust)}</td>
                  <td className="py-3 pr-3">{range(row.waist)}</td>
                  <td className="py-3">{range(row.hip)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 text-[12px] leading-relaxed text-muted sm:grid-cols-3">
          <p>
            <span className="block font-semibold uppercase tracking-label text-ink">Bust</span>
            Measure around the fullest part of your chest keeping the tape level.
          </p>
          <p>
            <span className="block font-semibold uppercase tracking-label text-ink">Waist</span>
            Measure around your natural waistline the narrowest part of your torso.
          </p>
          <p>
            <span className="block font-semibold uppercase tracking-label text-ink">Hip</span>
            Stand with feet together and measure around the fullest part of your hips.
          </p>
        </div>

        <p className="mt-6 text-[10px] uppercase tracking-wide2 text-muted">
          Need help? Contact our client advisors at {SITE.phones[0]}.
        </p>
      </div>
    </Modal>
  );
}
