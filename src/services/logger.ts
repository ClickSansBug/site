import "server-only";

/**
 * Server logs (Netlify function logs). Never pass personal data: only an
 * event name and technical details (error name, status code…).
 */
type LogDetails = Record<string, string | number | boolean | undefined>;

export function logWarning(event: string, details?: LogDetails): void {
  console.warn(JSON.stringify({ level: "warn", event, ...details }));
}

export function logError(event: string, details?: LogDetails): void {
  console.error(JSON.stringify({ level: "error", event, ...details }));
}

/** Technical description of an unknown error, without its message. */
export function describeError(error: unknown): string {
  return error instanceof Error ? error.name : typeof error;
}
