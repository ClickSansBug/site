"use client";

import { useEffect } from "react";

/**
 * Runs `update` now, on every scroll and on every resize (passive listeners),
 * like the scroll handlers of the design.
 */
export function useScrollEffect(update: () => void, enabled = true): void {
  useEffect(() => {
    if (!enabled) return;
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update, enabled]);
}
