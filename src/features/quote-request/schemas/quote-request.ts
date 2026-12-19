import { z } from "zod";

import {
  DEFAULT_FORMULA_VALUE,
  FIELD_MESSAGES as M,
  FORMULA_VALUES,
  LIMITS,
} from "../constants";

/** A link is any text containing http://, https:// or www. (any case). */
const LINK_PATTERN = /https?:\/\/|www\./i;
const hasNoLink = (value: string) => !LINK_PATTERN.test(value);

/**
 * Single schema of the quote request, shared by the browser and the server.
 * Every value is trimmed; a field holding only spaces counts as empty.
 * Optional fields left empty stay "".
 */
export const quoteRequestSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(1, { error: M.nomRequired, abort: true })
    .max(LIMITS.nom, { error: M.nomTooLong })
    .refine(hasNoLink, { error: M.nomLink }),
  ent: z
    .string()
    .trim()
    .max(LIMITS.ent, { error: M.entTooLong })
    .refine(hasNoLink, { error: M.entLink }),
  formule: z
    .string()
    .trim()
    .transform((value) => value || DEFAULT_FORMULA_VALUE)
    .pipe(z.enum(FORMULA_VALUES)),
  projet: z.string().trim().max(LIMITS.projet, { error: M.projetTooLong }),
  email: z
    .string()
    .trim()
    .min(1, { error: M.emailRequired, abort: true })
    .max(LIMITS.email, { error: M.emailInvalid, abort: true })
    .pipe(z.email({ error: M.emailInvalid })),
  tel: z
    .string()
    .trim()
    .regex(/^[0-9 +.]*$/, { error: M.telInvalid })
    .max(LIMITS.tel, { error: M.telTooLong }),
  estimation: z.string().trim().max(LIMITS.estimation),
});

/** Raw values as read from the form (every field a string). */
export type QuoteRequestInput = z.input<typeof quoteRequestSchema>;
/** Cleaned values. */
export type QuoteRequestData = z.output<typeof quoteRequestSchema>;
