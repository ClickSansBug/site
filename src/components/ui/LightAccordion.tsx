"use client";

import { type ReactNode, useState } from "react";

import { cn } from "@/utils/cn";

export type LightAccordionItem = { id: string; head: ReactNode; body: ReactNode };

type LightAccordionProps = {
  items: LightAccordionItem[];
  className?: string;
  /** Text colour of an open row's details (the design's small prices turn dark). */
  headClassName?: string;
};

/**
 * Rows on a light background (subscriptions, conditions, questions): one open
 * at a time per group, the open row fills with green (pages-tel.js).
 */
export function LightAccordion({ items, className, headClassName }: LightAccordionProps) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className={cn("mt-6.5", className)}>
      {items.map((item, index) => {
        const isOn = open === item.id;
        const afterOn = index > 0 && open === items[index - 1]?.id;
        return (
          <div
            key={item.id}
            data-accordion-item
            data-open={isOn || undefined}
            className={cn(
              "group/row border-ink/14 before:bg-green relative isolate border-t transition-colors duration-350 ease-standard before:absolute before:inset-y-0 before:-inset-x-(--spacing-offer-overhang) before:-z-1 before:origin-left before:transition-transform before:duration-500 before:ease-in-out-sharp last:border-b",
              isOn ? "text-night border-t-transparent before:scale-x-100" : "before:scale-x-0",
              afterOn && "border-t-transparent",
            )}
          >
            <button
              type="button"
              aria-expanded={isOn}
              onClick={() => setOpen(isOn ? null : item.id)}
              className={cn(
                "relative flex w-full cursor-pointer items-center gap-3.5 border-0 bg-transparent py-4.5 pr-9 pl-0 text-left text-inherit",
                headClassName,
              )}
            >
              {item.head}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1/2 right-0 -mt-2.75 grid size-5.5 place-items-center rounded-full transition-transform duration-350 ease-standard",
                  isOn ? "bg-night rotate-180 text-white" : "text-chevron shadow-row-toggle",
                )}
              >
                <svg viewBox="0 0 10 10" className="size-2.5">
                  <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-400 ease-standard",
                isOn ? "grid-rows-[1fr]" : "grid-rows-[0fr]", // integration-allow: height animation of the open row (0fr to 1fr)
              )}
            >
              <div className="min-h-0 overflow-hidden">{item.body}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
