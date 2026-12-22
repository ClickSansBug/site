"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Bust } from "@/components/ui/Bust";
import type { homeDuo } from "@/config/content/home";
import { useScrollEffect } from "@/hooks/use-scroll-effect";
import { cn } from "@/utils/cn";

type DuoProps = { content: typeof homeDuo; arrow: string };

/**
 * « Deux personnes, deux entrepreneurs. » The two busts nod one after the other
 * when they reach the screen, and their heads turn towards each other while
 * scrolling (h.js).
 */
export function Duo({ content, arrow }: DuoProps) {
  const duoRef = useRef<HTMLDivElement>(null);
  const [nodding, setNodding] = useState<boolean[]>([false, false]);

  useEffect(() => {
    const duo = duoRef.current;
    if (!duo) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries, o) => {
        if (!entries[0]?.isIntersecting) return;
        o.disconnect();
        [0, 1].forEach((i) =>
          timers.push(window.setTimeout(() => setNodding((n) => n.map((v, k) => (k === i ? true : v))), 300 + i * 650)),
        );
      },
      { threshold: 0.5 },
    );
    observer.observe(duo);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const turnHeads = useCallback(() => {
    const duo = duoRef.current;
    if (!duo) return;
    const r = duo.getBoundingClientRect();
    const h = window.innerHeight;
    const k = Math.max(-1, Math.min(1, (h / 2 - (r.top + r.height / 2)) / (h / 2)));
    const heads = duo.querySelectorAll<SVGGElement>(".b-tete");
    if (heads[0]) heads[0].style.transform = `rotate(${8 * k}deg)`;
    if (heads[1]) heads[1].style.transform = `rotate(${-8 * k}deg)`;
  }, []);
  useScrollEffect(turnHeads);

  return (
    <section
      className="border-ink/10 border-t px-4.5 pt-11 pb-12 desk:grid desk:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] desk:grid-rows-[auto_auto_auto_1fr] desk:gap-x-18 desk:px-page desk:py-20" // integration-allow: grid of the design (1fr / 1.1fr, rows auto auto auto 1fr)
    >
      <h2 className="text-fs-title-phone desk:text-fs-section-title tracking-title m-0 font-bold desk:col-start-1">
        {content.titleStart} <em className="text-green-deep font-bold not-italic desk:block">{content.titleEnd}</em>
      </h2>
      <div
        ref={duoRef}
        className="h-suivent mx-auto mt-5.5 grid w-(--spacing-duo-phone) grid-cols-2 gap-0 desk:col-start-2 desk:row-span-4 desk:row-start-1 desk:mt-0 desk:mr-0 desk:ml-auto desk:w-full desk:max-w-duo desk:self-end"
      >
        {content.people.map((person, i) => (
          <figure key={person.name} className={cn("m-0", nodding[i] && "hoche")}>
            <div className="border-ink border-b-(length:--spacing-line)">
              <Bust who={person.bust} />
            </div>
            <figcaption className="text-fs-person-phone desk:text-fs-person mt-2 text-center font-semibold">{person.name}</figcaption>
          </figure>
        ))}
      </div>
      <h3 className="text-fs-after-title-phone desk:text-fs-after-title mt-8.5 font-semibold desk:col-start-1 desk:mt-14 desk:border-t-(length:--spacing-line) desk:border-ink desk:pt-7">
        {content.afterTitle}
      </h3>
      <p className="text-fs-body-phone desk:text-fs-body text-ink mt-3.5 desk:col-start-1 desk:max-w-body">{content.afterText}</p>
      <a
        href={content.subscription.href}
        className="group text-fs-arrow-link-phone desk:text-fs-arrow-link border-green text-ink mt-5.5 inline-flex items-baseline gap-2.5 border-b-2 pb-1 font-semibold no-underline desk:col-start-1 desk:flex desk:self-start desk:justify-self-start"
      >
        {content.subscription.label}{" "}
        <span aria-hidden="true" className="text-green block transition-transform duration-300 ease-spring desk:group-hover:translate-x-1.5">
          {arrow}
        </span>
      </a>
    </section>
  );
}
