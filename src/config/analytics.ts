/**
 * Umami Cloud (architecture.md › Analytics ; clarifications.md › Umami).
 * The script address is this single constant: if the Umami dashboard gives
 * another address when the account is created, replace it here.
 */
export const UMAMI_SCRIPT_URL = "https://cloud.umami.is/script.js";
export const UMAMI_DOMAINS = "www.clicksansbug.ch";

export const ANALYTICS_EVENTS = {
  quoteSent: "devis-envoye",
  quoteClick: "clic-devis",
} as const;

/** Values of the `emplacement` property of the `clic-devis` event. */
export const QUOTE_CLICK_LOCATIONS = [
  "entete",
  "hero",
  "bloc-fin",
  "ticket",
  "comment-ca-marche",
  "faq",
] as const;

export type QuoteClickLocation = (typeof QUOTE_CLICK_LOCATIONS)[number];
