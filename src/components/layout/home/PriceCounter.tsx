"use client";

import { useEffect, useRef } from "react";

import { REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";

type PriceCounterProps = { value: string; to: number; durationMs: number; delayMs: number; className?: string };

/** The price counts from 0 up to 500 at opening (inline script of the design). */
export function PriceCounter({ value, to, durationMs, delayMs, className }: PriceCounterProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    let frame = 0;
    el.textContent = "0";
    const timer = window.setTimeout(() => {
      let t0: number | null = null;
      const step = (t: number) => {
        t0 ??= t;
        const p = 1 - Math.pow(1 - Math.min(1, (t - t0) / durationMs), 3);
        el.textContent = String(Math.round(to * p));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, to, durationMs, delayMs]);
  return (
    <i ref={ref} className={className}>
      {value}
    </i>
  );
}
