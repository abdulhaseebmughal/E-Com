import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../lib/utils";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "right";
  children: ReactNode;
  widthClass?: string;
  footer?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  children,
  widthClass = "w-full max-w-[440px]",
  footer,
}: DrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label="Close drawer"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/40 animate-fadeIn"
        tabIndex={-1}
      />
      <div
        className={cn(
          "absolute top-0 flex h-full flex-col bg-white shadow-none",
          widthClass,
          side === "right" ? "right-0 animate-slideIn" : "left-0 animate-slideIn"
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-6">
          <h2 className="label-sm">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="-mr-2 p-2 transition-colors hover:text-coral"
            aria-label="Close"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
        <div data-lenis-prevent className="flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="shrink-0 border-t border-line bg-white p-6">{footer}</div>}
      </div>
    </div>
  );
}
