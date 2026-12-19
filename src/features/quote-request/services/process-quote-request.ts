import "server-only";

import { describeError, logError, logWarning } from "@/services/logger";

import type { QuoteRequestResult } from "../types";
import { readQuoteRequestForm } from "../utils/read-form-data";
import { validateQuoteRequest } from "../utils/validate";
import { isHoneypotFilled, isSlowEnough } from "./anti-spam";
import { sendQuoteRequestEmails } from "./send-quote-request";

const failed: QuoteRequestResult = { success: false, error: "SEND_FAILED" };

/**
 * Whole processing of a quote request, in this order: honeypot (fake
 * success), validation, minimum delay, emails. Never throws.
 */
export async function processQuoteRequest(
  formData: FormData,
  now: Date = new Date(),
): Promise<QuoteRequestResult> {
  try {
    const { input, honeypot, displayedAt } = readQuoteRequestForm(formData);

    if (isHoneypotFilled(honeypot)) {
      logWarning("quote-request: refus : piège");
      return { success: true, data: { track: false } };
    }

    const validation = validateQuoteRequest(input);
    if (!validation.ok) {
      if (validation.tampered) {
        logWarning("quote-request: refus : formulaire invalide");
        return failed;
      }
      return {
        success: false,
        error: "VALIDATION",
        fieldErrors: validation.fieldErrors,
      };
    }

    if (!isSlowEnough(displayedAt, now.getTime())) {
      logWarning("quote-request: refus : envoi trop rapide");
      return { success: false, error: "TOO_FAST" };
    }

    const sent = await sendQuoteRequestEmails(validation.data, now);
    return sent ? { success: true, data: { track: true } } : failed;
  } catch (error) {
    logError("quote-request: unexpected error", {
      reason: describeError(error),
    });
    return failed;
  }
}
