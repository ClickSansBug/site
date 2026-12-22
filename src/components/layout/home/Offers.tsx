"use client";

import { useEffect, useRef, useState } from "react";

import { OpeningPanel } from "@/components/ui/OpeningPanel";
import { PriceAccordion } from "@/components/ui/PriceAccordion";
import type { homeOffers } from "@/config/content/home";
import { cn } from "@/utils/cn";

type OffersProps = { content: typeof homeOffers; arrow: string };

const priceDelays = ["delay-0", "delay-140", "delay-280"];

/**
 * « Quel site vous faut-il ? »: the three prices in a black panel.
 * Phone: one row opens on touch (accordion). Computer: each row links to its
 * offer on the pricing page; the hovered row fills with green.
 */
export function Offers({ content, arrow }: OffersProps) {
  const [hovered, setHovered] = useState(content.openRow);
  const [seen, setSeen] = useState(false);
  const pricesRef = useRef<HTMLDivElement>(null);

  // The figures rise when the prices reach the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, o) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          o.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (pricesRef.current) observer.observe(pricesRef.current);
    return () => observer.disconnect();
  }, []);

  const price = (row: (typeof content.rows)[number], index: number, isOn: boolean, phone: boolean) => (
    <span className="text-fs-offer-price block overflow-hidden font-semibold tabular-nums">
      <span
        className={cn(
          "inline-block transition-transform duration-800 ease-out-snap",
          priceDelays[index],
          !seen && "translate-y-full",
        )}
      >
        <small
          className={cn(
            "text-fs-offer-from mb-1 block font-medium tracking-normal transition-colors duration-400",
            isOn ? "text-night" : phone ? "text-white/50" : "text-cream",
          )}
        >
          {content.from}
        </small>
        {row.price}
      </span>
    </span>
  );
  const name = (row: (typeof content.rows)[number], isOn: boolean, phone: boolean) => (
    <span
      className={cn(
        "block pb-1.5 text-right font-semibold whitespace-nowrap",
        phone ? "text-fs-offer-name-phone mr-5.5" : "text-fs-offer-name",
      )}
    >
      {row.name}
      <small
        className={cn(
          "text-fs-offer-scope block font-regular transition-colors duration-400",
          isOn ? "text-night" : phone ? "text-white/50" : "text-cream",
        )}
      >
        {row.scope}
      </small>
    </span>
  );
  const fill =
    "before:absolute before:inset-y-0 before:-inset-x-(--spacing-offer-overhang) before:-z-1 before:origin-left before:bg-green before:transition-transform before:duration-550 before:ease-in-out-sharp";

  return (
    <OpeningPanel
      as="section"
      className="bg-night border-ink/10 relative m-0 mb-4.5 border-t px-4.5 pt-12 pb-13 text-white desk:m-6 desk:grid desk:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] desk:grid-rows-[auto_1fr_auto] desk:gap-x-16 desk:rounded-panel desk:px-page desk:pt-18 desk:pb-16" // integration-allow: grid of the design (0.8fr / 2fr, rows auto 1fr auto)
    >
      <h2 className="text-fs-offers-title-phone desk:text-fs-section-title tracking-title m-0 font-bold desk:col-start-1">
        {content.titleStart} <em className="text-green font-bold not-italic desk:block">{content.titleEnd}</em>
      </h2>

      {/* Phone: accordion */}
      <PriceAccordion
        className="desk:hidden"
        rows={content.rows}
        from={content.from}
        initialOpen={content.openRow}
        renderBody={(row, isOn) => (
          <span
            className={cn(
              "block overflow-hidden",
              isOn
                ? "text-fs-offer-text-open text-night border-night mt-3 border-l-2 py-0.5 pl-3.5"
                : "text-fs-offer-text-phone text-ink/70",
            )}
          >
            {row.text}
          </span>
        )}
      />

      {/* Computer: links to the pricing page, the hovered row fills with green */}
      <div ref={pricesRef} className="hidden desk:col-start-2 desk:row-span-3 desk:row-start-1 desk:block">
        {content.rows.map((row, index) => {
          const isOn = hovered === row.id;
          const afterOn = index > 0 && hovered === content.rows[index - 1]?.id;
          return (
            <a
              key={row.id}
              href={row.href}
              onPointerEnter={() => setHovered(row.id)}
              className={cn(
                "relative isolate flex cursor-pointer items-end gap-10 border-t border-white/13 pt-6.5 pb-6 text-left no-underline last:border-b",
                fill,
                isOn ? "text-night border-t-transparent before:scale-x-100" : "text-white before:scale-x-0",
                afterOn && "border-t-transparent",
              )}
            >
              <span className="flex flex-none basis-offer-label items-end justify-between gap-3">
                {price(row, index, isOn, false)}
                {name(row, isOn, false)}
              </span>
              <span className="block flex-1">
                <span
                  className={cn(
                    "text-fs-offer-text block overflow-hidden pb-2.5 transition-colors duration-400",
                    isOn ? "text-night" : "text-cream",
                  )}
                >
                  {row.text}
                  <span
                    className={cn(
                      "text-fs-offer-detail bg-night text-cream rounded-button mt-3.5 block w-fit px-3.5 py-2.25 font-bold transition-opacity duration-250",
                      isOn ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {content.detail} {arrow}
                  </span>
                </span>
              </span>
            </a>
          );
        })}
      </div>

      <p className="text-fs-guarantee-phone desk:text-fs-guarantee mt-4.5 text-white/62 desk:col-start-1 desk:row-start-2 desk:mt-7 desk:max-w-guarantee desk:self-start desk:text-cream">
        <strong className="font-semibold text-white">{content.guaranteeStrong}</strong>
        {content.guarantee}
      </p>
      <a
        href={content.allPrices.href}
        className="text-fs-offers-link-phone decoration-green mt-3.5 inline-block font-semibold text-white underline decoration-2 underline-offset-6 desk:hidden"
      >
        {content.allPrices.label}
      </a>
      <a
        href={content.allPrices.href}
        className="group text-fs-offers-button bg-green text-night rounded-button hover:bg-cream mt-8 hidden items-center justify-between px-5.5 py-4.5 font-bold no-underline transition-colors duration-300 desk:col-start-1 desk:row-start-3 desk:flex desk:self-end"
      >
        {content.allPrices.label}{" "}
        <span aria-hidden="true" className="block transition-transform duration-300 ease-out-snap group-hover:translate-x-1.5">
          {arrow}
        </span>
      </a>
    </OpeningPanel>
  );
}
