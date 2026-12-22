"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { homeExamples } from "@/config/content/home";
import { DESKTOP_QUERY, REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";

type ExamplesShowcaseProps = {
  content: typeof homeExamples;
  arrow: string;
  /** Screenshots of each project: computer and phone (public/images/examples). */
  shots: Record<string, { desktop: string; phone: string }>;
};

const windowDots = (
  <span className="flex gap-1.5" aria-hidden="true">
    <i className="bg-ink/16 group-hover/window:bg-dot-red block size-2.25 rounded-full transition-colors duration-200" />
    <i className="bg-ink/16 group-hover/window:bg-dot-yellow block size-2.25 rounded-full transition-colors duration-200" />
    <i className="bg-ink/16 group-hover/window:bg-dot-green block size-2.25 rounded-full transition-colors duration-200" />
  </span>
);

/**
 * « Ce qu'on sait faire. » Computer: a showcase (computer window + phone) that
 * follows the hovered project and turns by itself every 3.8 s; phone: four
 * small browser windows (exemples-ajouts.js).
 */
export function ExamplesShowcase({ content, arrow, shots }: ExamplesShowcaseProps) {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const hover = useRef(false);
  const visible = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        visible.current = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const calm = window.matchMedia(REDUCED_MOTION_QUERY);
    const timer = window.setInterval(() => {
      if (hover.current || !visible.current || !desktop.matches || calm.matches || document.hidden) return;
      setCurrent((index) => (index + 1) % content.projects.length);
    }, content.rotationMs);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [content.projects.length, content.rotationMs]);

  return (
    <section
      ref={sectionRef}
      id="realisations"
      aria-labelledby="realisations-titre"
      className="border-ink/10 text-ink border-t pt-13 pb-14 desk:px-page desk:pt-18 desk:pb-16"
    >
      <div className="px-4.5 narrow:px-6 desk:px-0">
        <div className="max-w-examples-head">
          <p className="text-fs-eyebrow text-brand-deep desk:text-green-deep m-0 font-semibold">{content.eyebrow}</p>
          <h2
            id="realisations-titre"
            className="text-fs-examples-title desk:text-fs-section-title tracking-title mt-3 font-bold desk:leading-(--text-fs-examples-title--line-height)"
          >
            {content.titleStart} <em className="text-green-deep font-bold not-italic">{content.titleEnd}</em>
          </h2>
          <p className="hidden">{content.phoneLede}</p>
        </div>

        {/* Computer: showcase + list */}
        <div
          className="mt-10 hidden items-start gap-14 desk:grid desk:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" // integration-allow: showcase grid of the design (1.25fr / 1fr)
          onPointerEnter={() => {
            hover.current = true;
          }}
          onPointerLeave={() => {
            hover.current = false;
          }}
        >
          <div aria-hidden="true" className="sticky top-(--spacing-showcase-sticky) aspect-showcase">
            {content.projects.map((project, index) => {
              const on = index === current;
              const shot = shots[project.id];
              return (
                <div
                  key={project.id}
                  className={cn("absolute inset-0 transition-opacity duration-450 ease-standard", on ? "opacity-100" : "opacity-0")}
                >
                  <div className="group/window bg-card rounded-window shadow-showcase-window absolute top-0 left-0 w-[86%] overflow-hidden" /* integration-allow: window width of the design (86 %) */>
                    <span className="border-ink/10 flex h-6.5 items-center border-b px-2.5">{windowDots}</span>
                    {shot && (
                      <Image src={shot.desktop} alt="" width={1200} height={750} unoptimized className="block h-auto w-full" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "bg-device rounded-showcase-phone shadow-showcase-phone absolute right-0 bottom-0 w-[21%] p-1.25 transition-transform duration-600 ease-out-soft", // integration-allow: phone width of the design (21 %)
                      !on && "translate-y-2.5",
                    )}
                  >
                    {shot && (
                      <Image
                        src={shot.phone}
                        alt=""
                        width={585}
                        height={1266}
                        unoptimized
                        className="rounded-showcase-screen block h-auto w-full"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <ol className="border-ink/10 m-0 list-none border-t p-0">
            {content.projects.map((project, index) => {
              const on = index === current;
              return (
                <li
                  key={project.id}
                  className="border-ink/10 border-b"
                  onPointerEnter={() => setCurrent(index)}
                  onFocus={() => {
                    hover.current = true;
                    setCurrent(index);
                  }}
                  onBlur={() => {
                    hover.current = false;
                  }}
                >
                  <a
                    href={`${content.examplesHref}#${project.id}`}
                    className={cn(
                      "text-ink grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 py-5.5 pr-3 no-underline transition-all duration-300 ease-standard hover:bg-card hover:pl-3.5 focus-visible:bg-card focus-visible:pl-3.5", // integration-allow: list grid of the design (1fr auto)
                      on ? "bg-card pl-3.5" : "pl-1",
                    )}
                  >
                    <span className="text-fs-project-name col-start-1 row-start-1 block font-semibold">{project.name}</span>
                    <span className="text-fs-project-tag text-green-deep col-start-2 row-start-1 block self-center font-semibold">
                      {project.tag}
                    </span>
                    <span className="text-fs-project-what col-span-2 block">{project.what}</span>
                    <span
                      className={cn(
                        "text-fs-project-idea col-span-2 block overflow-hidden transition-all duration-400 ease-standard",
                        on ? "mt-1.5 max-h-[6em] opacity-100" : "max-h-0 opacity-0", // integration-allow: open height of the idea (6em)
                      )}
                    >
                      {project.idea}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Phone: four small browser windows, names for screen readers only */}
        <div className="mt-6.5 grid grid-cols-2 gap-3 desk:hidden">
          {content.projects.map((project, index) => {
            const shot = shots[project.id];
            return (
              <a key={project.id} href={`${content.examplesHref}#${project.id}`} className="group text-ink block no-underline">
                <span className="bg-card rounded-thumb shadow-thumb-window block overflow-hidden transition-transform duration-300 group-active:scale-97">
                  <span className="border-ink/10 flex h-3 items-center gap-0.75 border-b px-1.5" aria-hidden="true">
                    <i className="bg-ink/20 block size-1 rounded-full" />
                    <i className="bg-ink/20 block size-1 rounded-full" />
                    <i className="bg-ink/20 block size-1 rounded-full" />
                  </span>
                  {shot && (
                    <Image
                      src={shot.desktop}
                      alt={project.alt}
                      width={1200}
                      height={750}
                      unoptimized
                      className={cn(
                        "block h-auto w-full",
                        index === 0 && "aspect-1200/750 origin-[50%_8%] scale-118 object-cover object-top", // integration-allow: Terral capture enlarged from the top (design: scale 1.18, origin 50% 8%)
                      )}
                    />
                  )}
                </span>
                <span className="sr-only">{project.name}</span>
              </a>
            );
          })}
        </div>

        <p className="mt-6.5 desk:mt-9">
          <a
            href={content.examplesHref}
            className="group text-fs-link text-ink decoration-green font-semibold underline decoration-2 underline-offset-6"
          >
            {content.tryLive}{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-250 group-hover:translate-x-1">
              {arrow}
            </span>
          </a>
        </p>
      </div>
    </section>
  );
}
