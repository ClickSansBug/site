"use server";

import { processQuoteRequest } from "../services/process-quote-request";
import type { QuoteRequestState } from "../types";

/**
 * Quote request form (both layouts of the Contact page). Public action,
 * protected by the honeypot, the 3-second delay and the link refusal.
 * Signature for `useActionState`.
 */
export async function sendQuoteRequest(
  _prevState: QuoteRequestState,
  formData: FormData,
): Promise<QuoteRequestState> {
  return processQuoteRequest(formData);
}
