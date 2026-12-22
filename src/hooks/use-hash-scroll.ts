"use client";

import { useEffect } from "react";

/**
 * Scrolls to `target` when the page is opened on `#hash` and the element that
 * carries the id is not displayed (the other layout): one id per page, two layouts.
 */
export function useHashScroll(hash: string, target: React.RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (window.location.hash !== `#${hash}`) return;
    const holder = document.getElementById(hash);
    if (holder?.offsetParent) return;
    const frame = requestAnimationFrame(() => target.current?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, target]);
}
