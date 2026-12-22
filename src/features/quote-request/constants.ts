/**
 * Quote request form "devis" (architecture.md › Formulaires ;
 * clarifications.md › Demande de devis).
 */

/**
 * Allowed `formule` values sent by the form (clarifications.md › Réponses aux
 * questions de backend-builder, Q1, option C).
 */
export const FORMULA_VALUES = [
  "une-page",
  "cinq-pages",
  "une-boutique",
  "je-ne-sais-pas",
] as const;
export type QuoteFormula = (typeof FORMULA_VALUES)[number];
export const DEFAULT_FORMULA_VALUE: QuoteFormula = "je-ne-sais-pas";

/** Text shown for each value in the notification (« Formule : … »). */
export const FORMULA_LABELS: Record<QuoteFormula, string> = {
  "une-page": "une page",
  "cinq-pages": "cinq pages",
  "une-boutique": "une boutique",
  "je-ne-sais-pas": "je ne sais pas encore",
};

export const LIMITS = {
  nom: 100,
  ent: 150,
  projet: 5000,
  email: 254,
  tel: 30,
  estimation: 3000,
} as const;

/** Names of the visible fields, in the order used to pick the first error. */
export const VISIBLE_FIELDS = ["nom", "ent", "projet", "email", "tel"] as const;
export type VisibleField = (typeof VISIBLE_FIELDS)[number];

/** Technical fields, absent from the design's visible form. */
export const HONEYPOT_FIELD = "adresse";
export const DISPLAYED_AT_FIELD = "jeton";

/** Minimum delay between the page display and the submission. */
export const MIN_SUBMIT_DELAY_MS = 3000;

/** Field messages, word for word from clarifications.md. */
export const FIELD_MESSAGES = {
  nomAndEmailMissing:
    "Il manque votre nom et votre email pour pouvoir vous répondre.",
  nomRequired: "Il manque votre nom pour pouvoir vous répondre.",
  nomTooLong: "Votre nom est trop long : 100 caractères au plus.",
  nomLink: "Retirez le lien de votre nom, merci.",
  entTooLong: "Ce nom est trop long : 150 caractères au plus.",
  entLink: "Retirez le lien du nom de votre entreprise, merci.",
  emailRequired: "Il manque votre email pour pouvoir vous répondre.",
  emailInvalid: "Cet email ne semble pas complet. Vérifiez-le, merci.",
  telInvalid:
    "Indiquez seulement des chiffres, des espaces, un + ou des points.",
  telTooLong: "Ce numéro est trop long : 30 caractères au plus.",
  projetTooLong: "Votre message est trop long : 5 000 caractères au plus.",
} as const;

/** Error codes returned by `sendQuoteRequest`. */
export const QUOTE_REQUEST_ERRORS = [
  "VALIDATION",
  "TOO_FAST",
  "SEND_FAILED",
] as const;
export type QuoteRequestError = (typeof QUOTE_REQUEST_ERRORS)[number];

/**
 * General messages, word for word from clarifications.md. In SEND_FAILED,
 * "info@clicksansbug.ch" is shown as a mailto: link.
 */
export const GENERAL_MESSAGES: Record<
  Exclude<QuoteRequestError, "VALIDATION">,
  string
> = {
  TOO_FAST:
    "Votre message est parti un peu vite. Attendez quelques secondes, puis renvoyez-le, merci.",
  SEND_FAILED:
    "Votre message n'est pas parti. Écrivez-nous directement à info@clicksansbug.ch, merci.",
};

/** Email subjects (clarifications.md › Emails). */
export const NOTIFICATION_SUBJECT_PREFIX = "Demande de devis : ";
export const ACKNOWLEDGEMENT_SUBJECT = "Votre demande est bien arrivée";
export const NOT_GIVEN = "non indiqué";
