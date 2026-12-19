import { z } from "zod";

import { VISIBLE_FIELDS, type VisibleField } from "../constants";
import {
  type QuoteRequestInput,
  quoteRequestSchema,
} from "../schemas/quote-request";
import type { QuoteRequestFieldErrors, QuoteRequestValidation } from "../types";

const isVisibleField = (key: string): key is VisibleField =>
  (VISIBLE_FIELDS as readonly string[]).includes(key);

/**
 * Validates the quote request with the shared schema. Used by the server
 * action and, before sending, by the form in the browser.
 */
export function validateQuoteRequest(
  input: QuoteRequestInput,
): QuoteRequestValidation {
  const result = quoteRequestSchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };

  const flattened = z.flattenError(result.error).fieldErrors;
  const fieldErrors: QuoteRequestFieldErrors = {};
  for (const [key, messages] of Object.entries(flattened)) {
    if (!isVisibleField(key)) return { ok: false, tampered: true };
    if (Array.isArray(messages) && messages.length > 0)
      fieldErrors[key] = messages;
  }
  return { ok: false, tampered: false, fieldErrors };
}
