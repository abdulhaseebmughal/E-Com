import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronLeft size={15} strokeWidth={1.5} />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-label={`Page ${n}`}
          aria-current={page === n ? "page" : undefined}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full border text-[12px] font-medium transition-colors",
            page === n
              ? "border-ink bg-ink text-white"
              : "border-line text-ink hover:border-ink"
          )}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronRight size={15} strokeWidth={1.5} />
      </button>
    </nav>
  );
}
