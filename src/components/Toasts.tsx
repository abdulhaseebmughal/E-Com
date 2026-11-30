import { Check, X } from "lucide-react";
import { useStore } from "../store/useStore";

export function Toasts() {
  const toasts = useStore((s) => s.toasts);
  const dismiss = useStore((s) => s.dismissToast);

  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-[95] flex w-[calc(100%-32px)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 border border-ink bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-label shadow-[0_8px_30px_rgba(0,0,0,0.08)] animate-toastIn"
        >
          <span
            className={
              toast.tone === "error"
                ? "flex h-6 w-6 shrink-0 items-center justify-center bg-coral text-white"
                : "flex h-6 w-6 shrink-0 items-center justify-center bg-ink text-white"
            }
          >
            {toast.tone === "error" ? <X size={13} /> : <Check size={13} />}
          </span>
          <span className="flex-1 normal-case tracking-normal text-[12px] text-ink">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismiss(toast.id)}
            className="p-1 text-muted hover:text-ink"
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
