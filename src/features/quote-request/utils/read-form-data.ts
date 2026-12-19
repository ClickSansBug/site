import { DISPLAYED_AT_FIELD, HONEYPOT_FIELD } from "../constants";
import type { QuoteRequestInput } from "../schemas/quote-request";

const text = (formData: FormData, name: string): string => {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
};

/** Reads the quote request fields; a missing field becomes "". */
export function readQuoteRequestForm(formData: FormData): {
  input: QuoteRequestInput;
  honeypot: string;
  displayedAt: string;
} {
  return {
    input: {
      nom: text(formData, "nom"),
      ent: text(formData, "ent"),
      formule: text(formData, "formule"),
      projet: text(formData, "projet"),
      email: text(formData, "email"),
      tel: text(formData, "tel"),
      estimation: text(formData, "estimation"),
    },
    honeypot: text(formData, HONEYPOT_FIELD),
    displayedAt: text(formData, DISPLAYED_AT_FIELD),
  };
}
