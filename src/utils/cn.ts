import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The design's own text tokens (text-<role>) are font sizes, not colours:
// tailwind-merge must not drop one of them when a text colour is also set.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: [(value: string) => value.startsWith("fs-")] }],
      "font-weight": [{ font: ["regular", "medium", "semibold", "bold", "black"] }],
      "font-family": [{ font: ["sans", "mono", (value: string) => value.startsWith("demo-")] }],
    },
  },
});

/** Joins class names and resolves Tailwind conflicts (architecture.md › Utilitaires). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
