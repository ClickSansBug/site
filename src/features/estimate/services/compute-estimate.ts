import { formatPrice } from "@/utils/format-price";

import {
  DEPOSIT_RATE,
  EXTRA_PAGES,
  FORMULA_PRICE_IS_FROM,
  FORMULAS,
  OPTION_IDS,
  type OptionId,
  OPTIONS,
  SHOP_FORMULA,
  SHOP_SUBSCRIPTION,
  SHOP_UNAVAILABLE_SUBSCRIPTIONS,
  type SubscriptionId,
  SUBSCRIPTIONS,
} from "../constants";
import type { Estimate, EstimateLine, EstimateSelection } from "../types";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function disabledOptionsFor(formulaPrice: number): OptionId[] {
  return OPTION_IDS.filter((id) => {
    const min = OPTIONS[id].minFormulaPrice;
    return min !== undefined && formulaPrice < min;
  });
}

function disabledSubscriptionsFor(
  formula: EstimateSelection["formula"],
): SubscriptionId[] {
  return formula === SHOP_FORMULA ? [...SHOP_UNAVAILABLE_SUBSCRIPTIONS] : [];
}

/**
 * Applies the ticket rules to a selection, as the design does after every
 * click: the extra pages counter is limited by the formula, options reserved
 * to bigger formulas are unticked, and a 19 or 39 subscription becomes 79 with
 * the shop formula ("Aucun abonnement" stays possible, clarifications.md › C4).
 * Leaving the shop formula does not change the subscription.
 */
export function normalizeSelection(
  selection: EstimateSelection,
): EstimateSelection {
  const formula = FORMULAS[selection.formula];
  const maxExtra =
    formula.pages > 1 ? EXTRA_PAGES.max : EXTRA_PAGES.maxOnOnePageFormula;
  const extraPages = clamp(
    Math.trunc(selection.extraPages) || EXTRA_PAGES.min,
    EXTRA_PAGES.min,
    maxExtra,
  );
  const disabled = disabledOptionsFor(formula.price);
  const options = OPTION_IDS.filter(
    (id) => selection.options.includes(id) && !disabled.includes(id),
  );
  const subscription = disabledSubscriptionsFor(selection.formula).includes(
    selection.subscription,
  )
    ? SHOP_SUBSCRIPTION
    : selection.subscription;
  return { formula: selection.formula, options, extraPages, subscription };
}

/**
 * Changes the extra pages counter by `delta` (the − and + buttons): the
 * counter stays between 1 and 9, then within the formula limit, and the
 * option is ticked (design behaviour).
 */
export function changeExtraPages(
  selection: EstimateSelection,
  delta: number,
): EstimateSelection {
  const extraPages = clamp(
    selection.extraPages + delta,
    EXTRA_PAGES.min,
    EXTRA_PAGES.max,
  );
  const options: OptionId[] = selection.options.includes("page")
    ? selection.options
    : [...selection.options, "page"];
  return normalizeSelection({ ...selection, extraPages, options });
}

/** Price of `count` extra pages for a formula of `formulaPages` pages. */
export function extraPagesPrice(count: number, formulaPages: number): number {
  const lots = formulaPages > 1 ? Math.floor(count / EXTRA_PAGES.lotSize) : 0;
  return (
    lots * EXTRA_PAGES.lotPrice +
    (count - lots * EXTRA_PAGES.lotSize) * EXTRA_PAGES.unitPrice
  );
}

/** Computes the whole ticket from a selection (normalized first). */
export function computeEstimate(input: EstimateSelection): Estimate {
  const selection = normalizeSelection(input);
  const formula = FORMULAS[selection.formula];
  const pageTicked = selection.options.includes("page");
  const pages = formula.pages + (pageTicked ? selection.extraPages : 0);

  const lines: EstimateLine[] = [
    {
      key: "formula",
      label: `${formula.name}, ${formula.scope}`,
      amount: formula.price,
      from: FORMULA_PRICE_IS_FROM,
    },
  ];

  for (const id of selection.options) {
    const option = OPTIONS[id];
    let label = option.name;
    let amount = option.price;
    if (id === "page") {
      amount = extraPagesPrice(selection.extraPages, formula.pages);
      label =
        selection.extraPages > 1
          ? `${selection.extraPages} pages supplémentaires`
          : "Une page supplémentaire";
    }
    if (id === "redac") {
      amount = option.price * pages;
      label = `Rédaction des textes, ${pages} page${pages > 1 ? "s" : ""}`;
    }
    lines.push({ key: id, label, amount, from: option.from });
  }

  const total = lines.reduce((sum, line) => sum + line.amount, 0);
  const deposit = Math.round(total * DEPOSIT_RATE);
  const subscription =
    selection.subscription === "0"
      ? null
      : SUBSCRIPTIONS[selection.subscription];

  return {
    selection,
    lines,
    total,
    from: lines.some((line) => line.from),
    deposit,
    balance: total - deposit,
    pages,
    disabledOptions: disabledOptionsFor(formula.price),
    disabledSubscriptions: disabledSubscriptionsFor(selection.formula),
    subscription,
  };
}

/** Amount as printed on the ticket: "dès 1'500.–" or "250.–". */
export function formatTicketAmount(amount: number, from: boolean): string {
  return `${from ? "dès " : ""}${formatPrice(amount)}.–`;
}
