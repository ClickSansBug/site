"use client";

import { useEffect, useRef, useState } from "react";

import { DESKTOP_QUERY, useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";

type DemoFrameProps = {
  src: string;
  title: string;
  /** Real width of the site in the frame (1440 or 390 px). */
  width: number;
  /** Real height of the frame content. */
  height: number;
  /** "desktop": only on the computer layout (the hidden layout loads no iframe). */
  layout: "desktop" | "phone";
  className?: string;
};

/**
 * A demo site shown at its real width, then scaled down to fit its frame
 * (inline script of exemples/index.html: --k = frame width / real width).
 */
export function DemoFrame({ src, title, width, height, layout, className }: DemoFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const [ready, setReady] = useState(false);
  const shown = layout === "desktop" ? desktop : !desktop;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) =>
      entries.forEach((e) => el.style.setProperty("--k", String(e.contentRect.width / width))),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-white", className)}>
      {shown && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          onLoad={() => setReady(true)}
          data-width={width}
          data-height={height}
          className={cn(
            "demo-frame absolute top-0 left-0 border-0",
            layout === "phone" && "transition-opacity duration-400",
            layout === "phone" && !ready && "opacity-0",
          )}
        />
      )}
    </div>
  );
}
