"use client";

import { type ReactNode, useCallback, useRef } from "react";

import { useScrollEffect } from "@/hooks/use-scroll-effect";
import { cn } from "@/utils/cn";

type OpeningPanelProps = {
  children: ReactNode;
  className?: string;
  /** Initial value of --k before the first measure (the design's .offres start at 0). */
  as?: "div" | "section";
  id?: string;
};

/**
 * Black panel that opens when it enters the screen and closes when it leaves
 * (pages-tel.js / accueil-telephone-v2.js): --k drives the clip of the sides.
 */
export function OpeningPanel({ children, className, as: Tag = "div", id }: OpeningPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const update = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const height = window.innerHeight;
    const kIn = Math.min(1, Math.max(0, (height - rect.top) / (height * 0.55)));
    const kOut = Math.min(1, Math.max(0, rect.bottom / (height * 0.5)));
    element.style.setProperty("--k", Math.min(kIn, kOut).toFixed(3));
  }, []);
  useScrollEffect(update);
  return (
    <Tag ref={ref} id={id} data-surface="dark" className={cn("clip-opening", className)}>
      {children}
    </Tag>
  );
}
