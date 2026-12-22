import { z } from "zod";

/**
 * Environment variables, validated once when the server starts and during
 * `next build` (imported by next.config.ts): every missing or invalid variable
 * is reported in a single error and the build fails.
 * `SKIP_ENV_VALIDATION=1` skips the check; it is reserved for the pipeline's
 * control builds made without secrets and is never set in production.
 *
 * Import this file from server code only: it reads secrets.
 */
const envSchema = z.object({
  RESEND_API_KEY: z.string().trim().min(1, "missing"),
  // Filled only in Netlify's "production" context: without it, no Umami script.
  NEXT_PUBLIC_UMAMI_WEBSITE_ID: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : undefined)),
  // Set automatically by Netlify at build time ("production" only in the
  // production context); absent locally. Never filled in by hand.
  CONTEXT: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : undefined)),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const source = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    NEXT_PUBLIC_UMAMI_WEBSITE_ID: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
    CONTEXT: process.env.CONTEXT,
  };

  if (process.env.SKIP_ENV_VALIDATION === "1") {
    return {
      RESEND_API_KEY: source.RESEND_API_KEY ?? "",
      NEXT_PUBLIC_UMAMI_WEBSITE_ID:
        source.NEXT_PUBLIC_UMAMI_WEBSITE_ID || undefined,
      CONTEXT: source.CONTEXT?.trim() || undefined,
    };
  }

  const result = envSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(
      `Invalid environment variables (see .env.example):\n${problems}`,
    );
  }
  return result.data;
}

export const env = loadEnv();
