import type { ActionResult } from "@/types/action-result";

import type { QuoteRequestError, VisibleField } from "../constants";
import type { QuoteRequestData } from "../schemas/quote-request";

export type {
  QuoteRequestData,
  QuoteRequestInput,
} from "../schemas/quote-request";

/**
 * `track` is true for a real success only: send the Umami `devis-envoye`
 * event only then (false after the honeypot's fake success).
 */
export type QuoteRequestSuccess = { track: boolean };

export type QuoteRequestResult = ActionResult<
  QuoteRequestSuccess,
  QuoteRequestError
>;

/** State of `useActionState`: null before the first submission. */
export type QuoteRequestState = QuoteRequestResult | null;

/** Messages per visible field (first message = the one to show). */
export type QuoteRequestFieldErrors = Partial<Record<VisibleField, string[]>>;

export type QuoteRequestValidation =
  | { ok: true; data: QuoteRequestData }
  /** `tampered`: formule or estimation invalid → general failure, no field message. */
  | { ok: false; tampered: true }
  | { ok: false; tampered: false; fieldErrors: QuoteRequestFieldErrors };
