"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";

type RotatingWordProps = {
  words: string[];
  /** Word read by screen readers instead of the moving one (clarifications.md › Accessibilité). */
  screenReaderWord: string;
  intervalMs: number;
  swapDelayMs: number;
  /**
   * false: the old letters do not drop; the new word replaces them and rises, at the same
   * moment as the word of the hero (bottom panel of the home page, accueil-telephone-v2.js).
   */
  drop?: boolean;
  className?: string;
};

/**
 * The trade that changes in the titles (café, cabinet, atelier…), every 2.6 s
 * (y2.js). Frozen on the first word with reduced motion (clarifications.md,
 * FI 2nd session Q1); paused while the tab is hidden or the element is not displayed.
 */
export function RotatingWord({ words, screenReaderWord, intervalMs, swapDelayMs, drop = true, className }: RotatingWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [on, setOn] = useState(true);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    let swap = 0;
    const timer = window.setInterval(() => {
      if (document.hidden || !ref.current?.offsetParent) return;
      // The letters drop (y2.js), then the next word rises letter by letter.
      if (drop) setOn(false);
      // The next word is put in without « on »; the effect below adds it.
      swap = window.setTimeout(() => {
        setOn(false);
        setIndex((i) => (i + 1) % words.length);
      }, swapDelayMs);
    }, intervalMs);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, [drop, intervalMs, swapDelayMs, words.length]);

  // As in y2.js: the new letters are laid out at rest (`void mot.offsetWidth`), then « on »
  // is added, so each letter rises in turn instead of appearing at once.
  // Runs only when the word changes, never when the letters drop (on → false).
  const shownIndex = useRef(index);
  useLayoutEffect(() => {
    if (shownIndex.current === index || !ref.current) return;
    shownIndex.current = index;
    void ref.current.offsetWidth;
    setOn(true);
  }, [index]);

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
