"use client";

import { useEffect } from "react";

const centerOn = (id: string): boolean => {
  const target = document.getElementById(id);
  if (!target?.offsetParent) return false;
  target.scrollIntoView({ block: "center" });
  return true;
};

/**
 * Brings the element named by `#hash` to the vertical center of the screen
 * instead of the top: at arrival on `#id`, and for in-page links to one of `ids`
 * (clarifications.md, FI modification 2026-12-26, request 5).
 */
export function useCenterOnHash(ids: readonly string[]): void {
  useEffect(() => {
    const arrival = window.location.hash.slice(1);
    let frame = 0;
    if (ids.includes(arrival)) frame = requestAnimationFrame(() => centerOn(arrival));

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href^='#']"); // integration-allow: DOM attribute selector, not a Tailwind class
      const id = link?.getAttribute("href")?.slice(1);
      if (!id || !ids.includes(id)) return;
      if (!centerOn(id)) return;
      event.preventDefault();
      history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
    };
  }, [ids]);
}
