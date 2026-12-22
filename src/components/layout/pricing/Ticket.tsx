"use client";

import { useEffect, useRef, useState } from "react";

import type { ticket as ticketContent } from "@/config/content/pricing";
import { cn } from "@/utils/cn";
import { formatLongDate } from "@/utils/format-date";

type TicketProps = { content: typeof ticketContent; today: string; arrow: string };

/**
 * The ticket printed live on the pricing page (scene CSS: styles/scenes/ticket.css).
 * Its lines are computed by the `estimate` feature: the state at arrival is shown here.
 */
export function Ticket({ content, today, arrow }: TicketProps) {
  const maskRef = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  const [date, setDate] = useState(today);

  // The date of the day, in the visitor's browser (the page is static).
  useEffect(() => {
    const frame = requestAnimationFrame(() => setDate(formatLongDate(new Date())));
    return () => cancelAnimationFrame(frame);
  }, []);

  // A gradient at the bottom while there is still some of the sheet to read.
  useEffect(() => {
    const mask = maskRef.current;
    if (!mask) return;
    const update = () => setMore(mask.scrollHeight - mask.scrollTop - mask.clientHeight > 4);
    update();
    mask.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new MutationObserver(update);
    observer.observe(mask, { childList: true, subtree: true });
    return () => {
      mask.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  const [start, accent, end] = content.logoParts;
  return (
    <div className="tk-zone" data-surface="dark">
      <p className="tk-tete">{content.head}</p>
      <div className={cn("tk-cadre", more && "reste")}>
        <div ref={maskRef} className="tk-mask">
          {/* CONNECT: computeEstimate, formatTicketAmount, toStoredEstimate (feature estimate) — lines, total and receipt of the ticket */}
          <div className="tk imprime" aria-live="polite">
            <p className="tk-logo">
              {start}
              <b>{accent}</b>
              {end}
            </p>
            <p className="tk-titre">{content.title}</p>
            <p className="tk-date">
              {content.datePrefix}
              {date}
            </p>
            <hr />
            {content.lines.map((line) => (
              <div key={line.label} className="tk-l neuf">
                <span>{line.label}</span>
                <span>{line.amount}</span>
              </div>
            ))}
            <hr />
            <div className="tk-total">
              <span>{content.total.label}</span>
              <b>
                <small>{content.total.from}</small>
                <span className="tk-n">{content.total.amount}</span>
                {content.total.suffix}
              </b>
            </div>
            {content.payments.map((line) => (
              <div key={line.label} className="tk-l neuf">
                <span>{line.label}</span>
                <span>{line.amount}</span>
              </div>
            ))}
            <div className="tk-bulletin">
              <p className="tb-t">{content.receipt.title}</p>
              <div className="tb-l">
                <span>{content.receipt.label}</span>
                <b>{content.receipt.amount}</b>
              </div>
              <p className="tb-p">{content.receipt.note}</p>
            </div>
            <hr />
            <p className="tk-petit">{content.smallPrint}</p>
          </div>
        </div>
      </div>
      <a className="tk-go" href={content.cta.href}>
        {content.cta.label} <span aria-hidden="true">{arrow}</span>
      </a>
      <p className="tk-note">{content.note}</p>
    </div>
  );
}
