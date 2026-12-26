"use client";

import { useRef } from "react";

import { LightAccordion } from "@/components/ui/LightAccordion";
import { OpeningPanel } from "@/components/ui/OpeningPanel";
import { PriceAccordion } from "@/components/ui/PriceAccordion";
import type { pricingContent } from "@/config/content/pricing";
import { useHashScroll } from "@/hooks/use-hash-scroll";
import { cn } from "@/utils/cn";

type PricingPhoneProps = { content: typeof pricingContent };

const includedList = (items: string[], className?: string) => (
  <span className={cn("block", className)}>
    {items.map((item) => (
      <span
        key={item}
        className="text-fs-included-phone border-night/22 block border-t py-2.25 font-medium last:border-b"
      >
        {item}
      </span>
    ))}
  </span>
);

/** Pricing page on phone (tel/tarifs/index.html): no ticket, the content of each formula opens in its row. */
export function PricingPhone({ content }: PricingPhoneProps) {
  const subscriptions = content.subscriptions.filter((s) => s.id !== "0");
  const maintenanceRef = useRef<HTMLElement>(null);
  useHashScroll(content.maintenanceId, maintenanceRef);
  return (
    <div className="desk:hidden">
      <OpeningPanel as="section" className="bg-night border-ink/10 relative mb-4.5 border-t px-4.5 pt-12 pb-13 text-white">
        <h1 className="text-fs-phone-title tracking-title m-0 font-bold">
          {content.pricingTitle.start} <em className="text-green-deep block font-bold not-italic">{content.pricingTitle.end}</em>
        </h1>
        <p className="text-fs-phone-intro text-cream mt-4">{content.pricingIntro}</p>
        <PriceAccordion
          rows={content.formulas}
          from={content.pricingFrom}
          initialOpen={content.initialFormula}
          renderBody={(row, isOn) => (
            <span className={cn("block min-h-0 overflow-hidden", isOn && "pt-3.5")}>
              {includedList(row.includedPhone)}
            </span>
          )}
        />
        <p className="text-fs-guarantee-phone mt-4.5 text-white/62">
          <strong className="font-semibold text-white">{content.guarantee.strong}</strong>
          {content.guarantee.text}
        </p>
      </OpeningPanel>

      <section className="px-4.5 pt-11 pb-12">
        <h2 className="text-fs-phone-subtitle tracking-title m-0 font-bold">
          {content.rulesTitle.start} <em className="text-green-deep block font-bold not-italic">{content.rulesTitle.end}</em>
        </h2>
        <div className="mt-6 grid gap-4.5">
          {content.rules.map((rule) => (
            <p key={rule.title} className="text-fs-rule-phone m-0">
              <strong className="text-fs-rule-title-phone block font-bold">{rule.title}</strong>
              {rule.text}
            </p>
          ))}
        </div>
      </section>

      <section ref={maintenanceRef} className="border-ink/10 border-t px-4.5 pt-11 pb-12">
        <h2 className="text-fs-phone-subtitle tracking-title m-0 font-bold">
          {content.maintenanceTitle.start}{" "}
          <em className="text-green-deep block font-bold not-italic">{content.maintenanceTitle.end}</em>
        </h2>
        <p className="text-fs-phone-intro mt-4">{content.maintenanceIntro}</p>
        <LightAccordion
          items={subscriptions.map((sub) => ({
            id: sub.id,
            head: (
              <>
                <span className="text-fs-sub-price block min-w-(--spacing-sub-price-phone) flex-none font-semibold">
                  {sub.price}
                  <small className="text-fs-sub-small-phone text-green group-data-open/row:text-night mt-1.75 block font-semibold tracking-normal">
                    {content.perMonth}
                  </small>
                </span>
                <span className="text-fs-sub-name-phone block font-semibold">
                  {sub.name}
                  <small className="text-fs-sub-text-phone mt-0.75 block font-regular">{sub.text}</small>
                </span>
              </>
            ),
            body: includedList(sub.includedPhone, "pb-4.5"),
          }))}
        />
        <p className="text-fs-year-offer-phone mt-4.5">{content.yearOffer}</p>
        <LightAccordion
          className="mt-1.5"
          items={[
            {
              id: "conditions",
              head: <span className="text-fs-question-small block font-semibold">{content.conditionsPhone.title}</span>,
              body: <p className="text-fs-answer m-0 pb-4.5">{content.conditionsPhone.text}</p>,
            },
          ]}
        />
      </section>

      <section className="border-ink/10 border-t px-4.5 pt-11 pb-12">
        <h2 className="text-fs-phone-subtitle tracking-title m-0 font-bold">
          {content.optionsTitle.start} <em className="text-green-deep block font-bold not-italic">{content.optionsTitle.end}</em>
        </h2>
        <div className="mt-6">
          {content.optionsPhone.map((option) => (
            <p
              key={option.name}
              className="text-fs-option-phone border-ink/14 m-0 grid grid-cols-[1fr_auto] items-baseline gap-4 border-t py-3.25 last:border-b" // integration-allow: price keeps its full width like the design's nowrap, and wraps only when it no longer fits (clarifications.md, FI 3rd session Q1)
            >
              {option.name}
              <b className="font-semibold">{option.price}</b>
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
