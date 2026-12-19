import type {
  FormulaId,
  OptionId,
  Subscription,
  SubscriptionId,
} from "../constants";

/** What the visitor chose on the ticket. */
export type EstimateSelection = {
  formula: FormulaId;
  /** Ticked options. */
  options: OptionId[];
  /** Value of the extra pages counter (kept even when the option is not ticked). */
  extraPages: number;
  subscription: SubscriptionId;
};

export type EstimateLine = {
  /** "formula" or the option id. */
  key: "formula" | OptionId;
  label: string;
  amount: number;
  /** Starting price ("dès"). */
  from: boolean;
};

export type Estimate = {
  /** The selection after the rules were applied: store it as the new state. */
  selection: EstimateSelection;
  /** Formula line first, then the ticked options in the design order. */
  lines: EstimateLine[];
  total: number;
  /** True as soon as one line is a starting price. */
  from: boolean;
  /** 30 % at order (rounded) and 70 % at delivery. */
  deposit: number;
  balance: number;
  /** Total number of pages (formula + extra pages if ticked). */
  pages: number;
  /** Options that cannot be ticked with this formula. */
  disabledOptions: OptionId[];
  /** Subscriptions that cannot be chosen with this formula. */
  disabledSubscriptions: SubscriptionId[];
  /** Null when "Aucun abonnement" is chosen. */
  subscription: Subscription | null;
};

/** Estimate kept in sessionStorage (`csb-devis`), same shape as the design. */
export type StoredEstimate = {
  /** Formula id, used for the "Changer l'estimation" link. */
  f: FormulaId;
  /** "{label} : {amount} francs", one per line. */
  lignes: string[];
  /** "dès 1'750 francs". */
  total: string;
  /** "{subscription name}, {price} francs par mois", or "" without subscription. */
  abo: string;
};
