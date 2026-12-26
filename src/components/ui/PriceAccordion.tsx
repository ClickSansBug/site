"use client";

import { type ReactNode, useRef, useState } from "react";

import { ChevronIcon } from "@/components/ui/ChevronIcon";
import { OfferPrice } from "@/components/ui/OfferPrice";
import { useSeenOnce } from "@/hooks/use-seen-once";
import { cn } from "@/utils/cn";

type PriceRowContent = { id: string; price: string; name: string; scope: string };

type PriceAccordionProps<T extends PriceRowContent> = {
  rows: T[];
  from: string;
  /** Row open at arrival. */
  initialOpen: string | null;
  /** Content of a row once open. */
  renderBody: (row: T, open: boolean) => ReactNode;
  className?: string;
};

/**
 * The three prices in very large type, in a black panel (phone): one row opens
 * on touch and fills with green; the figures rise when they reach the screen
 * (accueil-telephone-v2.js / pages-tel.js).
 */
export function PriceAccordion<T extends PriceRowContent>({ rows, from, initialOpen, renderBody, className }: PriceAccordionProps<T>) {
  const [open, setOpen] = useState<string | null>(initialOpen);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeenOnce(ref, 0.3);

  return (
    <div ref={ref} className={cn("mt-5", className)}>
      {rows.map((row, index) => {
        const isOn = open === row.id;
        const afterOn = index > 0 && open === rows[index - 1]?.id;
        return (
          <button
            key={row.id}
            type="button"
            aria-expanded={isOn}
            onClick={() => setOpen(isOn ? null : row.id)}
            className={cn(
              "before:bg-green relative isolate block w-full cursor-pointer border-0 border-t border-white/13 bg-transparent pt-5.5 pb-4.5 text-left before:absolute before:inset-y-0 before:-inset-x-(--spacing-offer-overhang) before:-z-1 before:origin-left before:transition-transform before:duration-550 before:ease-in-out-sharp last:border-b",
              isOn ? "text-night border-t-transparent before:scale-x-100" : "before:scale-x-0",
              afterOn && "border-t-transparent",
            )}
          >
            <span className="flex items-end justify-between gap-3">
              <OfferPrice price={row.price} from={from} index={index} seen={seen} isOn={isOn} offClassName="text-white/50" />
              <span className="text-fs-offer-name-phone mr-5.5 block pb-1.5 text-right font-semibold whitespace-nowrap">
                {row.name}
                <small
                  className={cn(
                    "text-fs-offer-scope block font-regular transition-colors duration-400",
                    isOn ? "text-night" : "text-white/50",
                  )}
                >
                  {row.scope}
                </small>
              </span>
            </span>
            <span
              className={cn(
                "grid transition-all duration-400 ease-standard",
                isOn ? "grid-rows-[1fr]" : "grid-rows-[0fr]", // integration-allow: height animation of the open row (0fr to 1fr)
              )}
            >
              {renderBody(row, isOn)}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-6 right-0 grid size-5.5 place-items-center rounded-full transition duration-350 ease-standard",
                isOn ? "bg-night rotate-180 text-white" : "text-offer-toggle shadow-offer-toggle",
              )}
            >
              <ChevronIcon />
            </span>
          </button>
        );
      })}
    </div>
  );
}
