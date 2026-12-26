"use client";

import { useEffect, useState } from "react";

import type { legalContent } from "@/config/content/legal";

type LegalNoticeProps = { content: typeof legalContent };

const link = "font-semibold text-inherit underline decoration-green decoration-2 underline-offset-4 max-desk:wrap-anywhere";

/** Legal notice (mentions-legales/index.html): one page for both layouts, the summary follows the reading. */
export function LegalNotice({ content }: LegalNoticeProps) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        }),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    // integration-allow: DOM attribute selector, not a Tailwind class
    document.querySelectorAll("[data-legal-section]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const card = content.publisherCard;
  return (
    <div className="px-4.5 pt-10 pb-14 desk:grid desk:grid-cols-[minmax(var(--spacing-legal-summary),0.7fr)_minmax(0,2fr)] desk:gap-x-(--spacing-legal-gap) desk:px-page desk:pt-18 desk:pb-24" /* integration-allow: grid of the design (minmax(220px, .7fr) / 2fr) */>
      <div className="border-ink mb-6.5 border-b-2 pb-5.5 desk:col-span-full desk:mb-18 desk:grid desk:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] desk:items-end desk:gap-x-16 desk:pb-10" /* integration-allow: header grid of the design (1.6fr / 1fr) */>
        <h1 className="text-fs-legal-title-phone desk:text-fs-legal-title m-0 font-bold">
          {content.legalTitle.start}{" "}
          <em className="text-green-deep desk:text-green font-bold not-italic desk:font-regular desk:whitespace-nowrap">
            {content.legalTitle.end}
          </em>
        </h1>
        <p className="text-fs-phone-intro desk:text-fs-legal-intro desk:max-w-legal-intro mt-3.5 desk:mt-0 desk:pb-2">{content.legalIntro}</p>
      </div>
      <nav aria-label={content.summaryLabel} className="desk:relative">
        <ol className="m-0 mb-7.5 list-none p-0 desk:sticky desk:top-(--spacing-summary-sticky) desk:mb-0">
          {content.legalSections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={current === s.id ? "true" : undefined}
                className="text-fs-summary-phone desk:text-fs-summary text-ink desk:hover:text-green current-section:underline current-section:decoration-green current-section:decoration-2 current-section:underline-offset-6 flex gap-3 py-1.5 font-semibold no-underline transition-colors duration-200 desk:items-baseline desk:gap-3.5 desk:py-2.25"
              >
                <span className="text-green-deep desk:text-fs-summary-number desk:text-green min-w-[1.1em] desk:min-w-[1.2em]" /* integration-allow: number column of the design (1.1em / 1.2em) */>
                  {s.number}
                </span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="desk:max-w-legal-text">
        {content.legalSections.map((s, index) => (
          <section
            key={s.id}
            id={s.id}
            data-legal-section
            className={
              index === 0
                ? "border-ink/18 scroll-mt-(--spacing-legal-scroll-phone) border-t pt-6.5 pb-2 desk:scroll-mt-(--spacing-legal-scroll) desk:border-t-0 desk:pt-0 desk:pb-14"
                : "border-ink/18 scroll-mt-(--spacing-legal-scroll-phone) border-t pt-6.5 pb-2 desk:scroll-mt-(--spacing-legal-scroll) desk:pt-10 desk:pb-14"
            }
          >
            <h2 className="text-fs-legal-h2-phone desk:text-fs-legal-h2 mb-3 flex items-baseline gap-3 font-bold desk:mb-5.5 desk:gap-4.5">
              <span className="text-fs-legal-number-phone desk:text-fs-legal-number text-green-deep desk:text-green">{s.number}</span>
              {s.title}
            </h2>
            {s.blocks.map((b, k) => {
              const text = "text-fs-legal-text-phone desk:text-fs-legal-text mt-2.5 desk:mt-3.5";
              if (b.type === "subtitle")
                return (
                  <p key={k} className="text-fs-legal-subtitle-phone desk:text-fs-legal-subtitle mt-5.5 font-bold desk:mt-7.5">
                    {b.text}
                  </p>
                );
              if (b.type === "labeled")
                return (
                  <p key={k} className={text}>
                    <b className="font-bold">{b.label}</b>
                    {b.text}
                  </p>
                );
              if (b.type === "card")
                return (
                  <p key={k} className={`${text} border-green border-l-3 pl-4 desk:pl-5`}>
                    <b className="font-bold">{card.name}</b>
                    {card.lines.map((line) => (
                      <span key={line}>
                        <br />
                        {line}
                      </span>
                    ))}
                    <br />
                    <a href={card.email.href} className={link}>
                      {card.email.label}
                    </a>
                    <br />
                    <a href={card.phone.href} className={link}>
                      {card.phone.label}
                    </a>
                  </p>
                );
              return (
                <p key={k} className={text}>
                  {b.text}
                </p>
              );
            })}
          </section>
        ))}
        <p className="text-fs-legal-date-phone desk:text-fs-legal-date mt-2 font-semibold">{content.legalDate}</p>
      </div>
    </div>
  );
}
