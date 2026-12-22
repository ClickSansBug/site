"use client";

import { useEffect, useRef, useState } from "react";

import { REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";

type RotatingWordProps = {
  words: string[];
  /** Word read by screen readers instead of the moving one (clarifications.md › Accessibilité). */
  screenReaderWord: string;
  intervalMs: number;
  swapDelayMs: number;
  className?: string;
};

/**
 * The trade that changes in the titles (café, cabinet, atelier…), every 2.6 s
 * (y2.js). Frozen on the first word with reduced motion (clarifications.md,
 * FI 2nd session Q1); paused while the tab is hidden or the element is not displayed.
 */
export function RotatingWord({ words, screenReaderWord, intervalMs, swapDelayMs, className }: RotatingWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [on, setOn] = useState(true);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    let swap = 0;
    const timer = window.setInterval(() => {
      if (document.hidden || !ref.current?.offsetParent) return;
      // The letters drop, then the next word rises letter by letter.
      setOn(false);
      swap = window.setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setOn(true);
      }, swapDelayMs);
    }, intervalMs);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, [intervalMs, swapDelayMs, words.length]);

  const word = words[index] ?? "";
  return (
    <>
      <span ref={ref} data-rotating-word aria-hidden="true" className={cn("inline-block", on && "rotating-word-on", className)}>
        {[...word].map((letter, i) => (
          <span
            key={`${index}-${i}`}
            className="rotating-letter"
            ref={(element) => element?.style.setProperty("--letter-index", String(i))}
          >
            {letter}
          </span>
        ))}
      </span>
      <span className="sr-only">{screenReaderWord}</span>
    </>
  );
}
