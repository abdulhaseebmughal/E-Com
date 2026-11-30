import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { cn } from "../lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  widthClass?: string;
  hideHeader?: boolean;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  widthClass = "max-w-[980px]",
  hideHeader = false,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/50 animate-fadeIn"
        tabIndex={-1}
      />
      <div
        className={cn(
          "relative flex max-h-[92vh] w-full flex-col overflow-hidden bg-white animate-fadeUp",
          widthClass
        )}
      >
        {!hideHeader && (
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <h2 className="label-sm">{title}</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="p-1 hover:text-coral">
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
        )}
        {hideHeader && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 bg-white/90 p-2 hover:text-coral"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        )}
        <div data-lenis-prevent className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
