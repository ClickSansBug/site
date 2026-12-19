/**
 * Common return shape of every Server Action (architecture.md › Server Actions).
 * `error` is a code taken from a closed list declared by each feature.
 */
export type ActionResult<TData, TError extends string = string> =
  | { success: true; data: TData }
  | {
      success: false;
      error: TError;
      fieldErrors?: Record<string, string[]>;
    };
