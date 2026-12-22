"use client";

import { useSyncExternalStore } from "react";

/** Whether a media query matches; `false` during server rendering. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Computer layout of the design: 1024 px and wider. */
export const DESKTOP_QUERY = "(min-width: 1024px)";
/** Phone layout of the design: up to 1023 px. */
export const PHONE_QUERY = "(max-width: 1023px)";
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
