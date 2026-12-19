import {
  FIELD_MESSAGES,
  VISIBLE_FIELDS,
  type VisibleField,
} from "../constants";
import type { QuoteRequestFieldErrors } from "../types";

/**
 * Desktop "letter" layout shows a single message: the first field in error in
 * the order nom, ent, projet, email, tel; when both nom and email are missing,
 * the combined message. `field` is where the focus goes.
 * (clarifications.md › Affichage des erreurs)
 */
export function getLetterError(
  fieldErrors: QuoteRequestFieldErrors,
): { field: VisibleField; message: string } | null {
  const first = (field: VisibleField) => fieldErrors[field]?.[0];
  if (
    first("nom") === FIELD_MESSAGES.nomRequired &&
    first("email") === FIELD_MESSAGES.emailRequired
  ) {
    return { field: "nom", message: FIELD_MESSAGES.nomAndEmailMissing };
  }
  for (const field of VISIBLE_FIELDS) {
    const message = first(field);
    if (message) return { field, message };
  }
  return null;
}
