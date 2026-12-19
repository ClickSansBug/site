import { z } from "zod";

import { FORMULA_IDS } from "../constants";

/** Shape of the `csb-devis` sessionStorage entry (written by the ticket). */
export const storedEstimateSchema = z.object({
  f: z.enum(FORMULA_IDS),
  lignes: z.array(z.string()),
  total: z.string(),
  abo: z.string(),
});
