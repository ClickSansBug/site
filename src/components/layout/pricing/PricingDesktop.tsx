import type { pricingContent } from "@/config/content/pricing";
import { cn } from "@/utils/cn";

import { Ticket } from "./Ticket";

type PricingContent = typeof pricingContent;

type PricingDesktopProps = { content: PricingContent; arrow: string; today: string };

const tick = (
  <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3">
    <path d="M2 6.5l2.6 2.5L10 3.5" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const fill =
  "isolate before:absolute before:inset-y-0 before:-z-1 before:origin-left before:bg-green before:transition-transform before:duration-500 before:ease-in-out-sharp";

/**
 * Pricing page on computer: formulas, options and subscriptions on the left,
 * the ticket on the right (tarifs/index.html). The selection and the ticket
 * are computed by the `estimate` feature, wired by `wiring`: this component
 * shows the state at arrival.
 */
export function PricingDesktop({ content, arrow, today }: PricingDesktopProps) {
  const formula = content.formulas.find((f) => f.id === content.initialFormula);
  return (
    <div
      className="hidden grid-cols-[minmax(0,1fr)_var(--spacing-pricing-aside)] gap-x-(--spacing-hero-gap) pr-6 pb-6 pl-page desk:grid" // integration-allow: two columns of the design (content / ticket)
    >
      <div className="pt-16 pb-10">
        <h1 className="text-fs-page-title m-0 font-semibold">
          {content.pricingTitle.start} <em className="text-green-deep block font-semibold not-italic">{content.pricingTitle.end}</em>
        </h1>
        <p className="text-fs-page-intro max-w-page-intro mt-5.5">{content.pricingIntro}</p>

        {/* CONNECT: computeEstimate (feature estimate) — formula choice, sets the ticket and the included list */}
        <div role="radiogroup" aria-label={content.formulasLabel} className="border-ink mt-9 border-t-(length:--spacing-line)">
          {content.formulas.map((f) => {
            const checked = f.id === content.initialFormula;
            return (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={checked}
                data-f={f.id}
                className={cn(
                  "group border-ink/16 relative flex w-full cursor-pointer items-center gap-8 border-0 border-b bg-transparent pt-5 pb-4.5 text-left text-inherit",
                  fill,
                  "before:-inset-x-(--spacing-fill-formula)",
                  checked ? "before:scale-x-100" : "before:scale-x-0",
                )}
              >
                <span
                  className={cn(
                    "text-fs-formula-price block min-w-(--spacing-formula-price) flex-none font-semibold tabular-nums",
                    !checked && "group-hover:text-green-deep",
                  )}
                >
                  <small className="text-fs-formula-from font-medium tracking-normal">{content.pricingFrom}</small>
                  {f.price}
                </span>
                <span className="text-fs-formula-name block font-semibold">
                  {f.name}
                  <small className="text-fs-formula-detail mt-1 block font-regular tracking-normal">{f.detail}</small>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-0 grid size-6.5 place-items-center rounded-full transition duration-300",
                    checked ? "bg-night text-green" : "shadow-formula-ring",
                  )}
                >
                  {checked && tick}
                </span>
              </button>
            );
          })}
        </div>
        <div className="relative mt-6.5">
          {formula && (
            <span className="block columns-2 gap-x-10">
              {formula.included.map((item) => (
                <span
                  key={item}
                  className="text-fs-included border-ink/12 before:border-green relative block break-inside-avoid border-t py-2.5 pl-6 font-medium before:absolute before:top-(--spacing-check-top) before:left-0.5 before:h-1.5 before:w-2.5 before:-rotate-45 before:border-b-2 before:border-l-2"
                >
                  {item}
                </span>
              ))}
            </span>
          )}
        </div>
        <p className="text-fs-note-strong mt-4.5 font-semibold">{content.formulaNote}</p>

        <h2 className="text-fs-page-subtitle mt-18 font-semibold">
          {content.optionsTitle.start} <em className="text-green-deep block font-semibold not-italic">{content.optionsTitle.end}</em>
        </h2>
        {/* CONNECT: computeEstimate, changeExtraPages (feature estimate) — options and extra pages counter */}
        <div className="mt-7 grid grid-cols-[1fr_1fr] gap-x-10" /* integration-allow: columns sized by their content as in the design (1fr 1fr) */>
          {content.options.map((option) => (
            <div
              key={option.id}
              data-o={option.id}
              className={cn(
                "text-fs-option border-ink/16 relative flex items-center justify-between gap-4 border-t py-3.75 font-medium",
                fill,
                "before:-inset-x-(--spacing-fill-option) before:scale-x-0",
              )}
            >
              <span className="flex flex-1 items-center">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={false}
                  className="flex cursor-pointer items-center border-0 bg-transparent p-0 text-left text-inherit after:absolute after:inset-0"
                >
                  <span aria-hidden="true" className="shadow-check-ring mr-3 block size-4.5 flex-none rounded-checkbox" />
                  {option.name}
                </button>
                {option.counter && (
                  <span aria-label={content.extraPages.label} role="group" className="relative z-1 ml-3 inline-flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={content.extraPages.less}
                      className="text-fs-counter hover:bg-night hover:text-green grid size-6 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-inherit shadow-counter-ring hover:shadow-none"
                    >
                      {content.extraPages.lessSign}
                    </button>
                    <i className="min-w-[1ch] font-semibold not-italic tabular-nums" /* integration-allow: one character wide counter (design: min-width 1ch) */>
                      {content.extraPages.initial}
                    </i>
                    <button
                      type="button"
                      aria-label={content.extraPages.more}
                      className="text-fs-counter hover:bg-night hover:text-green grid size-6 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-inherit shadow-counter-ring hover:shadow-none"
                    >
                      {content.extraPages.moreSign}
                    </button>
                  </span>
                )}
              </span>
              <b className="font-semibold whitespace-nowrap">{option.price}</b>
            </div>
          ))}
        </div>
        <p className="text-fs-option-text max-w-option-text mt-5">{content.optionsOutside}</p>

        <h2 id={content.maintenanceId} className="text-fs-page-subtitle mt-18 font-semibold">
          {content.maintenanceTitle.start}{" "}
          <em className="text-green-deep block font-semibold not-italic">{content.maintenanceTitle.end}</em>
        </h2>
        <p className="text-fs-page-intro max-w-page-intro mt-5.5">{content.maintenanceIntro}</p>
        {/* CONNECT: computeEstimate (feature estimate) — subscription choice */}
        <div role="radiogroup" aria-label={content.subscriptionsLabel} className="border-ink mt-7 border-t-(length:--spacing-line)">
          {content.subscriptions.map((sub) => {
            const checked = sub.id === content.initialSubscription;
            const none = sub.id === "0";
            return (
              <button
                key={sub.id}
                type="button"
                role="radio"
                aria-checked={checked}
                data-a={sub.id}
                className={cn(
                  "border-ink/16 relative flex w-full cursor-pointer items-center gap-7 border-0 border-b bg-transparent py-4 text-left text-inherit",
                  fill,
                  "before:-inset-x-(--spacing-fill-formula)",
                  checked ? "before:scale-x-100" : "before:scale-x-0",
                )}
              >
                <span
                  className={cn(
                    "block min-w-(--spacing-sub-price) flex-none font-semibold",
                    none ? "text-fs-sub-none" : "text-fs-sub-price",
                  )}
                >
                  {sub.price}
                  {!none && <small className="text-fs-small-price mt-1.5 block font-semibold tracking-normal">{content.perMonth}</small>}
                </span>
                <span className="text-fs-sub-name block flex-1 font-semibold">
                  {sub.name}
                  <small className="text-fs-sub-text mt-0.75 block font-regular">{sub.text}</small>
                  {sub.more && checked && <span className="text-fs-sub-more mt-2 block font-regular">{sub.more}</span>}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-fs-year-offer mt-4 font-semibold">{content.yearOffer}</p>
        <p className="text-fs-option-text max-w-option-text mt-5">{content.conditions}</p>

        <div className="border-ink mt-18 grid grid-cols-2 gap-x-12 gap-y-9 border-t-(length:--spacing-line) pt-6.5">
          {content.rules.map((rule) => (
            <p key={rule.title} className="text-fs-rule m-0">
              <strong className="text-fs-rule-title mb-1.5 block font-bold">{rule.title}</strong>
              {rule.text}
            </p>
          ))}
        </div>
      </div>
      <aside aria-label={content.ticket.label} className="relative">
        <Ticket content={content.ticket} today={today} arrow={arrow} />
      </aside>
    </div>
  );
}
