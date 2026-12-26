"use client";

import { useEffect, useRef, useState } from "react";

import { QuoteLink } from "@/components/ui/QuoteLink";
import type { howItWorksContent } from "@/config/content/how-it-works";
import { cn } from "@/utils/cn";

type HowItWorksPhoneProps = {
  content: typeof howItWorksContent;
  arrow: string;
};

/**
 * « Comment ça marche » on phone: each step lights up when it reaches the
 * middle of the screen, the green line follows the reading (scene CSS: track.css).
 */
export function HowItWorksPhone({ content, arrow }: HowItWorksPhoneProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const [seen, setSeen] = useState<boolean[]>(() =>
    content.steps.map(() => false),
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = [...list.querySelectorAll<HTMLLIElement>(".prt-st")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = items.indexOf(e.target as HTMLLIElement);
          setSeen((s) => s.map((v, k) => (k === i ? true : v)));
        }),
      { rootMargin: "0px 0px -40% 0px" },
    );
    items.forEach((it) => io.observe(it));
    const follow = () => {
      const r = list.getBoundingClientRect();
      const y = window.innerHeight * 0.6 - r.top - 10;
      list.style.setProperty(
        "--p",
        `${Math.max(0, Math.min(r.height - 20, y))}px`,
      );
    };
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    follow();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, []);

  const { liveWindow } = content;
  return (
    <section className="px-4.5 pt-11 pb-12 desk:hidden">
      <h1 className="m-0 text-fs-phone-title font-bold tracking-title">
        {content.howItWorksTitle.start}{" "}
        <em className="block font-bold text-green-deep not-italic">
          {content.howItWorksTitle.end}
        </em>
      </h1>
      <p className="mt-4 text-fs-phone-intro">{content.howItWorksIntro}</p>
      <div className="prt" data-surface="dark">
        <ol ref={listRef} className="prt-l">
          {content.steps.map((step, index) => (
            <li key={step.number} className={cn("prt-st", seen[index] && "vu")}>
              <i className="pt" />
              <span className="prt-nb-m" aria-hidden="true">
                <span className="prt-nb">{step.number}</span>
              </span>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
              {index === 2 &&
                content.paths.map((path) => (
                  <p key={path.label} className="prt-op">
                    <small>{path.label}</small>
                    {path.text}
                  </p>
                ))}
              {index === content.steps.length - 1 && (
                <div className="prt-fen" aria-hidden="true">
                  <div className="prt-fen-bar">
                    <i />
                    <i />
                    <i />
                    <span>
                      {liveWindow.prefix}
                      <b>{liveWindow.word}</b>
                      {liveWindow.suffix}
                    </span>
                  </div>
                  <div className="prt-fen-c">
                    <i />
                    {liveWindow.live}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ol>
        {/* Umami `clic-devis` (clarifications.md › Umami). */}
        <QuoteLink
          location="comment-ca-marche"
          href={content.phoneQuote.href}
          className="group mt-6.5 flex items-center justify-between rounded-button bg-green px-5 py-4.5 text-fs-closing-button-phone font-semibold text-night no-underline"
        >
          {content.phoneQuote.label}{" "}
          <span
            aria-hidden="true"
            className="block transition-transform duration-300 ease-spring group-active:translate-x-1.5"
          >
            {arrow}
          </span>
        </QuoteLink>
      </div>
    </section>
  );
}
