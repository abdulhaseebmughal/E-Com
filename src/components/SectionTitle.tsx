import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export function SectionTitle({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag
      className={cn(
        "text-center text-[26px] font-medium uppercase leading-none tracking-[0.04em] md:text-[30px]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function Breadcrumb({
  items,
  className,
}: {
  items: { label: string; to?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-wide2 text-muted">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-2">
            {item.to ? (
              <Link to={item.to} className="link-fade hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
            {i < items.length - 1 && (
              <ChevronRight size={10} strokeWidth={1.5} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  title,
  breadcrumb,
  children,
}: {
  title: string;
  breadcrumb: { label: string; to?: string }[];
  children?: ReactNode;
}) {
  return (
    <header>
      <div className="border-y border-line bg-panel">
        <div className="mx-auto flex h-11 max-w-site items-center justify-center px-5">
          <Breadcrumb items={breadcrumb} />
        </div>
      </div>
      <div className="mx-auto flex max-w-site flex-col gap-4 px-5 pb-6 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-[26px] font-medium uppercase leading-none tracking-[0.04em] md:text-[32px]">
          {title}
        </h1>
        {children}
      </div>
    </header>
  );
}
