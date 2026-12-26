"use client";

import Image from "next/image";
import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";

import type { examplesContent } from "@/config/content/examples";
import { cn } from "@/utils/cn";

import { DemoFrame } from "./DemoFrame";

type ExamplesPhoneProps = { content: typeof examplesContent };

/**
 * Examples page on phone (tel/exemples/index.html): one tab per site, the real
 * site loads in the phone. Arrow keys / Home / End move between tabs
 * (clarifications.md › Accessibilité).
 */
export function ExamplesPhone({ content }: ExamplesPhoneProps) {
  const { projects } = content;
  const [current, setCurrent] = useState(projects[0]?.id ?? "");
  const [atEnd, setAtEnd] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Arrival on #aubier, #allez-hop… selects that site.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (projects.some((p) => p.id === id)) {
      const frame = requestAnimationFrame(() => setCurrent(id));
      return () => cancelAnimationFrame(frame);
    }
  }, [projects]);

  // The arrow on the right says there are more tabs, until the end is reached.
  const updateEnd = useCallback(() => {
    const o = tabsRef.current;
    if (o) setAtEnd(o.scrollLeft + o.clientWidth >= o.scrollWidth - 4);
  }, []);
  useEffect(() => {
    const o = tabsRef.current;
    if (!o) return;
    updateEnd();
    o.addEventListener("scroll", updateEnd, { passive: true });
    window.addEventListener("resize", updateEnd);
    return () => {
      o.removeEventListener("scroll", updateEnd);
      window.removeEventListener("resize", updateEnd);
    };
  }, [updateEnd]);

  const select = (id: string, focus = false) => {
    setCurrent(id);
    window.history.replaceState(null, "", `#${id}`);
    const button = tabsRef.current?.querySelector<HTMLButtonElement>(`[data-id="${id}"]`);
    button?.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
    if (focus) button?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = projects.findIndex((p) => p.id === current);
    const last = projects.length - 1;
    const next =
      event.key === "ArrowRight" ? (index + 1) % projects.length
      : event.key === "ArrowLeft" ? (index - 1 + projects.length) % projects.length
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    select(projects[next]!.id, true);
  };

  const project = projects.find((p) => p.id === current) ?? projects[0];

  return (
    <section className="px-4.5 pt-11 pb-12 desk:hidden">
      <h1 className="text-fs-phone-title tracking-title m-0 font-bold">
        {content.examplesTitle.start} <em className="text-green-deep block font-bold not-italic">{content.examplesTitle.end}</em>
      </h1>
      <div className="relative mt-6.5">
        <div
          ref={tabsRef}
          role="tablist"
          className="-mx-4.5 flex gap-5.5 overflow-x-auto px-4.5 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" // integration-allow: hidden scrollbar of the tabs (design: scrollbar-width none)
        >
          {projects.map((p) => {
            const selected = p.id === current;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                data-id={p.id}
                aria-selected={selected}
                aria-controls={`fiche-${p.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(p.id)}
                onKeyDown={onKeyDown}
                className={cn(
                  "text-fs-tab text-ink flex-none cursor-pointer border-0 border-b-2 bg-transparent px-0 pt-0 pb-1.5 whitespace-nowrap",
                  p.tabFontClass,
                  selected ? "border-green" : "border-transparent",
                )}
              >
                {p.name}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label={content.tabsMore}
          onClick={() => tabsRef.current?.scrollBy({ left: 160, behavior: "smooth" })}
          className={cn(
            "text-fs-tabs-more text-green-deep from-paper/0 to-paper absolute top-0 -right-4.5 bottom-0.5 flex w-21 cursor-pointer items-center justify-end border-0 bg-linear-to-r to-55% pr-4.5 pb-1.5 font-semibold transition-opacity duration-300",
            atEnd && "pointer-events-none opacity-0",
          )}
        >
          <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" className="tabs-nudge">
            <path d="M1 7h15M10 1.5 16 7l-6 5.5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>
      {projects.map((p) => (
        <div key={p.id} id={`fiche-${p.id}`} role="tabpanel" hidden={p.id !== current} className="mt-5.5">
          <p className="text-fs-status-phone text-green-deep m-0 font-semibold">{p.status}</p>
          <p className="text-fs-rule-phone mt-2">{p.text}</p>
          <p className="text-fs-rule-phone mt-2">{p.more}</p>
          <dl className="text-fs-fact-phone border-ink/12 mt-4 grid grid-cols-[auto_auto_auto] justify-start gap-x-6.5 gap-y-1.5 border-t pt-3" /* integration-allow: three facts side by side (design: auto auto auto) */>
            <div className="grid items-center gap-1.25 narrow:grid-cols-[70px_1fr]" /* integration-allow: label column of the design above 640 px (70px 1fr) */>
              <dt className="text-ink font-semibold">{content.factLabels.font}</dt>
              <dd className="text-ink m-0 flex min-h-5.5 items-center gap-1.75">
                <b aria-hidden="true" className={cn("text-fs-fact-aa-phone block", p.aaClass)}>
                  {content.fontSample}
                </b>
                {p.fonts}
              </dd>
            </div>
            <div className="grid items-center gap-1.25 narrow:grid-cols-[70px_1fr]" /* integration-allow: label column of the design above 640 px (70px 1fr) */>
              <dt className="text-ink font-semibold">{content.factLabels.colours}</dt>
              <dd className="text-ink m-0 flex min-h-5.5 items-center gap-0">
                {p.swatches.map((swatch) => (
                  <i key={swatch} className={cn("shadow-swatch block size-4.5 first:rounded-l-swatch last:rounded-r-swatch", swatch)} />
                ))}
              </dd>
            </div>
            <div className="grid items-center gap-1.25 narrow:grid-cols-[70px_1fr]" /* integration-allow: label column of the design above 640 px (70px 1fr) */>
              <dt className="text-ink font-semibold">{content.factLabels.weightPhone}</dt>
              <dd className="text-ink m-0 flex min-h-5.5 items-center gap-1.75">{p.weight}</dd>
            </div>
          </dl>
        </div>
      ))}
      {project && (
        <div className="border-night rounded-device shadow-phone-frame relative mx-auto mt-6 h-120.75 w-65 overflow-hidden border-9 bg-white">
          <Image
            src={project.phoneShot}
            alt=""
            width={585}
            height={1266}
            unoptimized
            loading="eager"
            className="absolute inset-0 block size-full object-cover object-top"
          />
          <DemoFrame
            key={project.id}
            src={project.demo}
            title={content.phoneFrameLoading}
            width={390}
            height={750}
            layout="phone"
            className="absolute inset-0 bg-transparent"
          />
        </div>
      )}
    </section>
  );
}
