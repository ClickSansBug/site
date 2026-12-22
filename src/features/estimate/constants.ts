/**
 * Business rules of the pricing ticket (architecture.md › Règles du ticket ;
 * clarifications.md › C4 ; design pages-ordi-v7.js). Prices are in francs.
 */

export const FORMULA_IDS = ["trouve", "presenter", "vendre"] as const;
export type FormulaId = (typeof FORMULA_IDS)[number];

export type Formula = {
  id: FormulaId;
  /** Name printed on the ticket. */
  name: string;
  /** Short description printed on the ticket (« Vous présenter, cinq pages »). */
  scope: "une page" | "cinq pages" | "une boutique";
  price: number;
  pages: number;
};

export const FORMULAS: Record<FormulaId, Formula> = {
  trouve: {
    id: "trouve",
    name: "Exister en ligne",
    scope: "une page",
    price: 500,
    pages: 1,
  },
  presenter: {
    id: "presenter",
    name: "Vous présenter",
    scope: "cinq pages",
    price: 1500,
    pages: 5,
  },
  vendre: {
    id: "vendre",
    name: "Vendre en ligne",
    scope: "une boutique",
    price: 3500,
    pages: 5,
  },
};

/** Every formula price is a starting price ("dès"). */
export const FORMULA_PRICE_IS_FROM = true;

/** Formula selected when the Pricing page opens (design). */
export const DEFAULT_FORMULA: FormulaId = "presenter";

/** The shop formula: 19 and 39 subscriptions are not available with it. */
export const SHOP_FORMULA: FormulaId = "vendre";

export const OPTION_IDS = [
  "page",
  "redac",
  "blog",
  "langue",
  "lettre",
  "resa",
  "membre",
] as const;
export type OptionId = (typeof OPTION_IDS)[number];

export type Option = {
  id: OptionId;
  /** Name printed on the ticket (page and writing options get a computed name). */
  name: string;
  price: number;
  /** Starting price ("dès"). */
  from: boolean;
  /** Only available from a formula at this price or more. */
  minFormulaPrice?: number;
};

export const OPTIONS: Record<OptionId, Option> = {
  page: { id: "page", name: "Page supplémentaire", price: 250, from: false },
  redac: { id: "redac", name: "Rédaction des textes", price: 100, from: false },
  blog: {
    id: "blog",
    name: "Blog",
    price: 350,
    from: false,
    minFormulaPrice: 1500,
  },
  langue: {
    id: "langue",
    name: "Langue supplémentaire, hors traduction",
    price: 250,
    from: false,
  },
  lettre: {
    id: "lettre",
    name: "Lettre d'information",
    price: 250,
    from: false,
    minFormulaPrice: 1500,
  },
  resa: { id: "resa", name: "Réservation en ligne", price: 700, from: true },
  membre: { id: "membre", name: "Espace membre", price: 900, from: true },
};

/** Extra pages: 250 each; on five-page formulas, every lot of 3 costs 690. */
export const EXTRA_PAGES = {
  unitPrice: 250,
  lotSize: 3,
  lotPrice: 690,
  min: 1,
  max: 9,
  maxOnOnePageFormula: 2,
  /** Counter value when the page opens (design). */
  initial: 1,
} as const;

export const SUBSCRIPTION_IDS = ["0", "19", "39", "79"] as const;
export type SubscriptionId = (typeof SUBSCRIPTION_IDS)[number];

export type Subscription = {
  id: SubscriptionId;
  name: string;
  monthlyPrice: number;
};

export const SUBSCRIPTIONS: Record<SubscriptionId, Subscription> = {
  "0": { id: "0", name: "Aucun abonnement", monthlyPrice: 0 },
  "19": { id: "19", name: "Mise en ligne et sauvegardes", monthlyPrice: 19 },
  "39": {
    id: "39",
    name: "Avec deux modifications par mois",
    monthlyPrice: 39,
  },
  "79": { id: "79", name: "Pour les boutiques", monthlyPrice: 79 },
};

export const DEFAULT_SUBSCRIPTION: SubscriptionId = "0";
/** Subscriptions not available with the shop formula, and their replacement. */
export const SHOP_UNAVAILABLE_SUBSCRIPTIONS: readonly SubscriptionId[] = [
  "19",
  "39",
];
export const SHOP_SUBSCRIPTION: SubscriptionId = "79";

/** Deposit at order: 30 %, balance at delivery: 70 %. */
export const DEPOSIT_RATE = 0.3;

/** Hand-over from Pricing to Contact (architecture.md › Données et état). */
export const ESTIMATE_STORAGE_KEY = "csb-devis";
export const FROM_TICKET_PARAM = { name: "depuis", value: "ticket" } as const;
export const FORMULA_HASH_PREFIX = "#formule-";
