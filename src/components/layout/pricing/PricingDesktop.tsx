"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { pricingContent } from "@/config/content/pricing";
import {
  changeExtraPages,
  computeEstimate,
  DEFAULT_FORMULA,
  DEFAULT_SUBSCRIPTION,
  type EstimateSelection,
  EXTRA_PAGES,
  FORMULA_IDS,
  formulaFromHash,
  type FormulaId,
  FORMULAS,
  OPTION_IDS,
  type OptionId,
  SUBSCRIPTION_IDS,
  type SubscriptionId,
} from "@/features/estimate";
import { DESKTOP_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";

import { Ticket } from "./Ticket";

type PricingContent = typeof pricingContent;

type PricingDesktopProps = {
  content: PricingContent;
  arrow: string;
  today: string;
};

const tick = (
  <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3">
    <path
      d="M2 6.5l2.6 2.5L10 3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

/** Tick of a ticked option (pages-ordi.css .op-b[aria-checked="true"] .coche). */
const checkTick = (
  <svg viewBox="0 0 12 12" aria-hidden="true" className="size-2.5">
    <path
      d="M2 6.5l2.6 2.5L10 3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    />
  </svg>
);

const isFormula = (id: string): id is FormulaId =>
  (FORMULA_IDS as readonly string[]).includes(id);
const isOption = (id: string): id is OptionId =>
  (OPTION_IDS as readonly string[]).includes(id);
const isSubscription = (id: string): id is SubscriptionId =>
  (SUBSCRIPTION_IDS as readonly string[]).includes(id);

const fill =
  "isolate before:absolute before:inset-y-0 before:-z-1 before:origin-left before:bg-green before:transition-transform before:duration-500 before:ease-in-out-sharp";

/**
 * Pricing page on computer: formulas, options and subscriptions on the left,
 * the ticket on the right (tarifs/index.html). Every choice goes through the
 * `estimate` feature (rules of the ticket), whose result is kept as the new
 * selection and printed on the ticket.
 */
export function PricingDesktop({ content, arrow, today }: PricingDesktopProps) {
  const formulasRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState<EstimateSelection>({
    formula: DEFAULT_FORMULA,
    options: [],
    extraPages: EXTRA_PAGES.initial,
    subscription: DEFAULT_SUBSCRIPTION,
  });
  // Animations of the included list and of the subscription detail play after a choice, not at arrival.
  const [touched, setTouched] = useState(false);
  const estimate = useMemo(() => computeEstimate(selection), [selection]);
  const choose = (next: EstimateSelection) => {
    setSelection(computeEstimate(next).selection);
    setTouched(true);
  };
  const toggleOption = (id: OptionId) =>
    choose({
      ...estimate.selection,
      options: estimate.selection.options.includes(id)
        ? estimate.selection.options.filter((o) => o !== id)
        : [...estimate.selection.options, id],
    });

  // Arrival from a price of the home page (/tarifs#formule-…): the formula is chosen and
  // brought on screen; ignored by the phone layout (clarifications.md › Deux mises en page).
  useEffect(() => {
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;
    const fromHash = formulaFromHash(window.location.hash);
    if (!fromHash) return;
    const frame = requestAnimationFrame(() => {
      setSelection(
        (current) =>
          computeEstimate({ ...current, formula: fromHash }).selection,
      );
      setTouched(true);
      const group = formulasRef.current;
      if (group)
        window.scrollTo(
          0,
          group.getBoundingClientRect().top +
            window.scrollY -
            content.formulaHashOffset,
        );
    });
    return () => cancelAnimationFrame(frame);
  }, [content.formulaHashOffset]);

  const formula = content.formulas.find(
    (f) => f.id === estimate.selection.formula,
  );
  const formulaPages = FORMULAS[estimate.selection.formula].pages;
  return (
    <div
      className="hidden grid-cols-[minmax(0,1fr)_var(--spacing-pricing-aside)] gap-x-(--spacing-hero-gap) pr-6 pb-6 pl-page desk:grid" // integration-allow: two columns of the design (content / ticket)
    >
      <div className="pt-16 pb-10">
        <h1 className="m-0 text-fs-page-title font-semibold">
          {content.pricingTitle.start}{" "}
          <em className="block font-semibold text-green-deep not-italic">
            {content.pricingTitle.end}
          </em>
        </h1>
        <p className="mt-5.5 max-w-page-intro text-fs-page-intro">
          {content.pricingIntro}
        </p>

        <div
          ref={formulasRef}
          role="radiogroup"
          aria-label={content.formulasLabel}
          className="mt-9 border-t-(length:--spacing-line) border-ink"
        >
          {content.formulas.map((f) => {
            const checked = f.id === estimate.selection.formula;
            return (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={checked}
                data-f={f.id}
                onClick={() => {
                  if (isFormula(f.id))
                    choose({ ...estimate.selection, formula: f.id });
                }}
                className={cn(
                  "group relative flex w-full cursor-pointer items-center gap-8 border-0 border-b border-ink/16 bg-transparent pt-5 pb-4.5 text-left text-inherit",
                  fill,
                  "before:-inset-x-(--spacing-fill-formula)",
                  checked ? "before:scale-x-100" : "before:scale-x-0",
                )}
              >
                <span
                  className={cn(
                    "block min-w-(--spacing-formula-price) flex-none text-fs-formula-price font-semibold tabular-nums",
                    !checked && "group-hover:text-green-deep",
                  )}
                >
                  <small className="text-fs-formula-from font-medium tracking-normal">
                    {content.pricingFrom}
                  </small>
                  {f.price}
                </span>
                <span className="block text-fs-formula-name font-semibold">
                  {f.name}
                  <small className="mt-1 block text-fs-formula-detail font-regular tracking-normal">
                    {f.detail}
                  </small>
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
            <span
              key={formula.id}
              className={cn(
                "block columns-2 gap-x-10",
                touched && "animate-rise-included",
              )}
            >
              {formula.included.map((item) => (
                <span
                  key={item}
                  className="relative block break-inside-avoid border-t border-ink/12 py-2.5 pl-6 text-fs-included font-medium before:absolute before:top-(--spacing-check-top) before:left-0.5 before:h-1.5 before:w-2.5 before:-rotate-45 before:border-b-2 before:border-l-2 before:border-green"
                >
                  {item}
                </span>
              ))}
            </span>
          )}
        </div>
        <p className="mt-4.5 text-fs-note-strong font-semibold">
          {content.formulaNote}
        </p>

        <h2 className="mt-18 text-fs-page-subtitle font-semibold">
          {content.optionsTitle.start}{" "}
          <em className="block font-semibold text-green-deep not-italic">
            {content.optionsTitle.end}
          </em>
        </h2>
        <div
          className="mt-7 grid grid-cols-[1fr_1fr] gap-x-10 max-wide:grid-cols-1" /* integration-allow: columns sized by their content as in the design (1fr 1fr); one column under 1440px (FI modification 2026-12-26, 3e session, Q1) */
        >
          {content.options.map((option) => {
            const id = isOption(option.id) ? option.id : null;
            const checked =
              id !== null && estimate.selection.options.includes(id);
            // Options reserved to bigger formulas: striped, without box, and their price says why (tarifs-v3.css).
            const disabled =
              id !== null && estimate.disabledOptions.includes(id);
            const price = disabled
              ? content.optionStates.reserved
              : option.counter && formulaPages === 1
                ? content.optionStates.pageOnePageFormula
                : option.price;
            return (
              <div
                key={option.id}
                data-o={option.id}
                className={cn(
                  "relative flex items-center justify-between gap-4 border-t border-ink/16 py-3.75 text-fs-option font-medium",
                  fill,
                  "before:-inset-x-(--spacing-fill-option)",
                  checked ? "before:scale-x-100" : "before:scale-x-0",
                  disabled &&
                    "cursor-not-allowed bg-(image:--disabled-stripes)",
                )}
              >
                <span className="flex flex-1 items-center">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    disabled={disabled}
                    onClick={() => {
                      if (id) toggleOption(id);
                    }}
                    className="flex cursor-pointer items-center border-0 bg-transparent p-0 text-left text-inherit after:absolute after:inset-0 disabled:cursor-not-allowed"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mr-3 grid size-4.5 flex-none place-items-center rounded-checkbox transition-colors duration-250",
                        checked ? "bg-night text-green" : "shadow-check-ring",
                        disabled && "invisible",
                      )}
                    >
                      {checked && checkTick}
                    </span>
                    {option.name}
                  </button>
                  {option.counter && (
                    <span
                      aria-label={content.extraPages.label}
                      role="group"
                      className="relative z-1 ml-3 inline-flex items-center gap-2"
                    >
                      <button
                        type="button"
                        aria-label={content.extraPages.less}
                        onClick={() =>
                          choose(changeExtraPages(estimate.selection, -1))
                        }
                        className="grid size-6 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-fs-counter text-inherit shadow-counter-ring hover:bg-night hover:text-green hover:shadow-none"
                      >
                        {content.extraPages.lessSign}
                      </button>
                      <i
                        className="min-w-[1ch] font-semibold not-italic tabular-nums" /* integration-allow: one character wide counter (design: min-width 1ch) */
                      >
                        {estimate.selection.extraPages}
                      </i>
                      <button
                        type="button"
                        aria-label={content.extraPages.more}
                        onClick={() =>
                          choose(changeExtraPages(estimate.selection, 1))
                        }
                        className="grid size-6 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-fs-counter text-inherit shadow-counter-ring hover:bg-night hover:text-green hover:shadow-none"
                      >
                        {content.extraPages.moreSign}
                      </button>
                    </span>
                  )}
                </span>
                <b className="font-semibold whitespace-nowrap">{price}</b>
              </div>
            );
          })}
        </div>
        <p className="mt-5 max-w-option-text text-fs-option-text">
          {content.optionsOutside}
        </p>

        <h2
          id={content.maintenanceId}
          className="mt-18 text-fs-page-subtitle font-semibold"
        >
          {content.maintenanceTitle.start}{" "}
          <em className="block font-semibold text-green-deep not-italic">
            {content.maintenanceTitle.end}
          </em>
        </h2>
        <p className="mt-5.5 max-w-page-intro text-fs-page-intro">
          {content.maintenanceIntro}
        </p>
        <div
          role="radiogroup"
          aria-label={content.subscriptionsLabel}
          className="mt-7 border-t-(length:--spacing-line) border-ink"
        >
          {content.subscriptions.map((sub) => {
            const id = isSubscription(sub.id) ? sub.id : null;
            const checked = id === estimate.selection.subscription;
            // 19 and 39 with the shop formula: striped, price hidden (tarifs-v3.css ; clarifications.md › C4).
            const disabled =
              id !== null && estimate.disabledSubscriptions.includes(id);
            const none = sub.id === "0";
            return (
              <button
                key={sub.id}
                type="button"
                role="radio"
                aria-checked={checked}
                data-a={sub.id}
                disabled={disabled}
                onClick={() => {
                  if (id) choose({ ...estimate.selection, subscription: id });
                }}
                className={cn(
                  "relative flex w-full cursor-pointer items-center gap-7 border-0 border-b border-ink/16 bg-transparent py-4 text-left text-inherit",
                  fill,
                  "before:-inset-x-(--spacing-fill-formula)",
                  checked ? "before:scale-x-100" : "before:scale-x-0",
                  disabled &&
                    "cursor-not-allowed bg-(image:--disabled-stripes)",
                )}
              >
                <span
                  className={cn(
                    "block min-w-(--spacing-sub-price) flex-none font-semibold",
                    none ? "text-fs-sub-none" : "text-fs-sub-price",
                    disabled && "invisible",
                  )}
                >
                  {sub.price}
                  {!none && (
                    <small className="mt-1.5 block text-fs-small-price font-semibold tracking-normal">
                      {content.perMonth}
                    </small>
                  )}
                </span>
                <span className="block flex-1 text-fs-sub-name font-semibold">
                  {sub.name}
                  <small className="mt-0.75 block text-fs-sub-text font-regular">
                    {sub.text}
                  </small>
                  {sub.more && checked && (
                    <span
                      className={cn(
                        "mt-2 block text-fs-sub-more font-regular",
                        touched && "animate-rise-more",
                      )}
                    >
                      {sub.more}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-fs-year-offer font-semibold">
          {content.yearOffer}
        </p>
        <p className="mt-5 max-w-option-text text-fs-option-text">
          {content.conditions}
        </p>

        <div className="mt-18 grid grid-cols-2 gap-x-12 gap-y-9 border-t-(length:--spacing-line) border-ink pt-6.5">
          {content.rules.map((rule) => (
            <p key={rule.title} className="m-0 text-fs-rule">
              <strong className="mb-1.5 block text-fs-rule-title font-bold">
                {rule.title}
              </strong>
              {rule.text}
            </p>
          ))}
        </div>
      </div>
      <aside aria-label={content.ticket.label} className="relative">
        <Ticket
          content={content.ticket}
          estimate={estimate}
          today={today}
          arrow={arrow}
        />
      </aside>
    </div>
  );
}
