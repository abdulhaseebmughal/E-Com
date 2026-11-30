import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "../lib/utils";

export interface AccordionItemData {
  title: string;
  content: ReactNode;
}

export function Accordion({
  items,
  defaultOpen = 0,
  className,
}: {
  items: AccordionItemData[];
  defaultOpen?: number;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title} className="border-b border-line">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[11px] font-semibold uppercase tracking-label"
              >
                {item.title}
                <ChevronDown
                  size={15}
                  strokeWidth={1.5}
                  className={cn("shrink-0 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              hidden={!isOpen}
              className="pb-5 text-[12px] leading-relaxed text-muted"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
