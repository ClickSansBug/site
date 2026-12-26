"use client";

import { type RefObject, useEffect, useState } from "react";

/**
 * Becomes `true` the first time the element reaches the screen (for the given
 * share of it), then stops watching: the prices' figures rise only once.
 */
export function useSeenOnce(
  ref: RefObject<Element | null>,
  threshold: number,
): boolean {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries, o) => {
        if (entries[0]?.isIntersecting) {
          setSeen(true);
          o.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return seen;
}
