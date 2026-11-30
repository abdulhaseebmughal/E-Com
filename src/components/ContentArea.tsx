import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import type { ContentBlock } from "../data/content";
import { Collapse } from "./Collapse";
import { Reveal } from "./Reveal";

/** Editorial text block shown just before the footer, with a smooth "Read more". */
export function ContentArea({ content }: { content: ContentBlock }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const [first, ...rest] = content.paragraphs;

  return (
    <section className="border-t border-line bg-panel px-5 py-16 md:py-24" aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-[860px] text-center">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-wide2 text-muted">{content.eyebrow}</p>
          <span className="mx-auto mt-4 block h-px w-12 bg-ink" aria-hidden="true" />
          <h2
            id={`${id}-title`}
            className="mt-5 text-[24px] font-medium leading-tight tracking-[-0.01em] md:text-[32px]"
          >
            {content.title}
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-6 text-[14px] leading-[1.9] text-ink/70">{first}</p>
        </Reveal>
        {rest.length > 0 && (
          <>
            <Collapse open={expanded} id={`${id}-more`}>
              <div className="space-y-4 pt-4">
                {rest.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-[14px] leading-[1.9] text-ink/70">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Collapse>
            <Reveal delay={200}>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                aria-controls={`${id}-more`}
                className="group mt-7 inline-flex items-center gap-2 border-b border-ink pb-1 text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors hover:border-coral hover:text-coral"
              >
                {expanded ? "Read less" : "Read more"}
                {expanded ? (
                  <Minus size={13} strokeWidth={1.6} />
                ) : (
                  <Plus size={13} strokeWidth={1.6} className="transition-transform duration-300 group-hover:rotate-90" />
                )}
              </button>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}
