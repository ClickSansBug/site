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
        className="block border-t border-night/22 py-2.25 text-fs-included-phone font-medium last:border-b"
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
      <OpeningPanel
        as="section"
        className="relative mb-4.5 border-t border-ink/10 bg-night px-4.5 pt-12 pb-13 text-white"
      >
        <h1 className="m-0 text-fs-phone-title font-bold tracking-title">
          {content.pricingTitle.start}{" "}
          <em className="block font-bold text-green-deep not-italic">
            {content.pricingTitle.end}
          </em>
        </h1>
        <p className="mt-4 text-fs-phone-intro text-cream">
          {content.pricingIntro}
        </p>
        <PriceAccordion
          rows={content.formulas}
          from={content.pricingFrom}
          initialOpen={content.initialFormula}
          renderBody={(row, isOn) => (
            <span
              className={cn("block min-h-0 overflow-hidden", isOn && "pt-3.5")}
            >
              {includedList(row.includedPhone)}
            </span>
          )}
        />
        <p className="mt-4.5 text-fs-guarantee-phone text-white/62">
          <strong className="font-semibold text-white">
            {content.guarantee.strong}
          </strong>
          {content.guarantee.text}
        </p>
      </OpeningPanel>

      <section className="px-4.5 pt-11 pb-12">
        <h2 className="m-0 text-fs-phone-subtitle font-bold tracking-title">
          {content.rulesTitle.start}{" "}
          <em className="block font-bold text-green-deep not-italic">
            {content.rulesTitle.end}
          </em>
        </h2>
        <div className="mt-6 grid gap-4.5">
          {content.rules.map((rule) => (
            <p key={rule.title} className="m-0 text-fs-rule-phone">
              <strong className="block text-fs-rule-title-phone font-bold">
                {rule.title}
              </strong>
              {rule.text}
            </p>
          ))}
        </div>
      </section>

      <section
        ref={maintenanceRef}
        className="border-t border-ink/10 px-4.5 pt-11 pb-12"
      >
        <h2 className="m-0 text-fs-phone-subtitle font-bold tracking-title">
          {content.maintenanceTitle.start}{" "}
          <em className="block font-bold text-green-deep not-italic">
            {content.maintenanceTitle.end}
          </em>
        </h2>
        <p className="mt-4 text-fs-phone-intro">{content.maintenanceIntro}</p>
        <LightAccordion
          items={subscriptions.map((sub) => ({
            id: sub.id,
            head: (
              <>
                <span className="block min-w-(--spacing-sub-price-phone) flex-none text-fs-sub-price font-semibold">
                  {sub.price}
                  <small className="mt-1.75 block text-fs-sub-small-phone font-semibold tracking-normal text-green group-data-open/row:text-night">
                    {content.perMonth}
                  </small>
                </span>
                <span className="block text-fs-sub-name-phone font-semibold">
                  {sub.name}
                  <small className="mt-0.75 block text-fs-sub-text-phone font-regular">
                    {sub.text}
                  </small>
                </span>
              </>
            ),
            body: includedList(sub.includedPhone, "pb-4.5"),
          }))}
        />
        <p className="mt-4.5 text-fs-year-offer-phone">{content.yearOffer}</p>
        <LightAccordion
          className="mt-1.5"
          items={[
            {
              id: "conditions",
              head: (
                <span className="block text-fs-question-small font-semibold">
                  {content.conditionsPhone.title}
                </span>
              ),
              body: (
                <p className="m-0 pb-4.5 text-fs-answer">
                  {content.conditionsPhone.text}
                </p>
              ),
            },
          ]}
        />
      </section>

      <section className="border-t border-ink/10 px-4.5 pt-11 pb-12">
        <h2 className="m-0 text-fs-phone-subtitle font-bold tracking-title">
          {content.optionsTitle.start}{" "}
          <em className="block font-bold text-green-deep not-italic">
            {content.optionsTitle.end}
          </em>
        </h2>
        <div className="mt-6">
          {content.optionsPhone.map((option) => (
            <p
              key={option.name}
              className="m-0 grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-ink/14 py-3.25 text-fs-option-phone last:border-b" // integration-allow: price keeps its full width like the design's nowrap, and wraps only when it no longer fits (clarifications.md, FI 3rd session Q1)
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
