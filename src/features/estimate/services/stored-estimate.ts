import { formatPrice } from "@/utils/format-price";

import { FORMULA_HASH_PREFIX, FORMULA_IDS, type FormulaId } from "../constants";
import { storedEstimateSchema } from "../schemas/stored-estimate";
import type { Estimate, StoredEstimate } from "../types";

/** Builds what the ticket keeps in sessionStorage (`csb-devis`), design format. */
export function toStoredEstimate(estimate: Estimate): StoredEstimate {
  return {
    f: estimate.selection.formula,
    lignes: estimate.lines.map(
      (line) =>
        `${line.label} : ${line.from ? "dès " : ""}${formatPrice(line.amount)} francs`,
    ),
    total: `${estimate.from ? "dès " : ""}${formatPrice(estimate.total)} francs`,
    abo: estimate.subscription
      ? `${estimate.subscription.name}, ${estimate.subscription.monthlyPrice} francs par mois`
      : "",
  };
}

/**
 * Reads the raw sessionStorage value. Returns null when it is missing or does
 * not have the expected shape (nothing is then shown nor sent).
 */
export function parseStoredEstimate(raw: string | null): StoredEstimate | null {
  if (!raw) return null;
  try {
    const result = storedEstimateSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

/**
 * Value of the quote request's hidden `estimation` field
 * (clarifications.md › Estimation du ticket).
 */
export function toEstimationField(stored: StoredEstimate): string {
  const lines = [...stored.lignes, `Total estimé : ${stored.total}`];
  if (stored.abo) lines.push(`Abonnement : ${stored.abo}`);
  return lines.join("\n");
}

/** Formula id from a "#formule-…" hash, or null. */
export function formulaFromHash(hash: string): FormulaId | null {
  if (!hash.startsWith(FORMULA_HASH_PREFIX)) return null;
  const id = hash.slice(FORMULA_HASH_PREFIX.length);
  return (FORMULA_IDS as readonly string[]).includes(id)
    ? (id as FormulaId)
    : null;
}
