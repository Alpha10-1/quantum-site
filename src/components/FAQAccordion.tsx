import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FAQItem = { q: string; a: string };

type Props = {
  items: FAQItem[];
  cardClassName: string;
  className?: string;
};

export default function FAQAccordion({ items, cardClassName, className }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={className}>
      <div className={`${cardClassName} p-6 md:p-8`}>
        <h3 className="text-xl font-extrabold text-white md:text-2xl">FAQs</h3>
        <p className="mt-2 text-sm text-white/70 md:text-base">
          Quick answers to common questions.
        </p>

        <div className="mt-5 divide-y divide-white/10">
          {items.map((it, idx) => {
            const isOpen = open === idx;
            return (
              <button
                key={it.q}
                type="button"
                onClick={() => setOpen(isOpen ? null : idx)}
                className="w-full py-4 text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-sm font-semibold text-white md:text-base">{it.q}</div>
                  <ChevronDown
                    className={`mt-0.5 h-5 w-5 shrink-0 text-white/70 transition ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </div>

                {isOpen ? (
                  <div className="mt-2 text-sm leading-relaxed text-white/70">{it.a}</div>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}