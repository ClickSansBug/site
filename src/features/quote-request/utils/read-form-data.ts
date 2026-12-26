import { DISPLAYED_AT_FIELD, HONEYPOT_FIELD } from "../constants";
import type { QuoteRequestInput } from "../schemas/quote-request";

const text = (formData: FormData, name: string): string => {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
};

/** Reads the visible and hidden fields checked by the schema; a missing field becomes "". */
export function readQuoteRequestInput(formData: FormData): QuoteRequestInput {
  return {
    nom: text(formData, "nom"),
    ent: text(formData, "ent"),
    formule: text(formData, "formule"),
    projet: text(formData, "projet"),
    email: text(formData, "email"),
    tel: text(formData, "tel"),
    estimation: text(formData, "estimation"),
  };
}

/** Reads the quote request fields, anti-spam fields included; a missing field becomes "". */
export function readQuoteRequestForm(formData: FormData): {
  input: QuoteRequestInput;
  honeypot: string;
  displayedAt: string;
} {
  return {
    input: readQuoteRequestInput(formData),
    honeypot: text(formData, HONEYPOT_FIELD),
    displayedAt: text(formData, DISPLAYED_AT_FIELD),
  };
}
