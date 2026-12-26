"use client";

import { useEffect, useRef, useState } from "react";

import { QuoteLink } from "@/components/ui/QuoteLink";
import type { ticket as ticketContent } from "@/config/content/pricing";
import {
  type Estimate,
  ESTIMATE_STORAGE_KEY,
  formatTicketAmount,
  toStoredEstimate,
} from "@/features/estimate";
import { REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";
import { formatLongDate } from "@/utils/format-date";
import { formatPrice } from "@/utils/format-price";

type TicketProps = {
  content: typeof ticketContent;
  estimate: Estimate;
  today: string;
  arrow: string;
};

type PrintedLine = { key: string; label: string; amount: string };

/**
 * Lines of the ticket, each with the key the design uses to know whether it is
 * new (it is then printed with « neuf »): formula, options, payments, subscription.
 */
function printLines(content: typeof ticketContent, estimate: Estimate) {
  const { selection } = estimate;
  const lines: PrintedLine[] = estimate.lines.map((line) => ({
    key:
      line.key === "formula"
        ? `f${line.label}`
        : `${line.key}${selection.extraPages}${estimate.pages}${line.label}`,
    label: line.label,
    amount: formatTicketAmount(line.amount, line.from),
  }));
  const payments: PrintedLine[] = estimate.from
    ? [
        {
          key: `p0${content.payments.deposit}`,
          label: content.payments.deposit,
          amount: content.payments.balanceFrom,
        },
      ]
    : [
        {
          key: `p1${estimate.total}`,
          label: content.payments.deposit,
          amount: formatTicketAmount(estimate.deposit, false),
        },
        {
          key: `p2${estimate.total}`,
          label: content.payments.balance,
          amount: formatTicketAmount(estimate.balance, false),
        },
      ];
  const subscription: PrintedLine[] = estimate.subscription
    ? [
        {
          key: `a${estimate.subscription.id}`,
          label: `${content.subscription.prefix}${estimate.subscription.name.toLowerCase()}`,
          amount: `${estimate.subscription.monthlyPrice}${content.subscription.suffix}`,
        },
        { key: "an", label: content.subscription.yearOffer, amount: "" },
      ]
    : [];
  return { lines, payments, subscription };
}

const keysOf = (printed: ReturnType<typeof printLines>) =>
  new Set(
    [...printed.lines, ...printed.payments, ...printed.subscription].map(
      (line) => line.key,
    ),
  );

/**
 * The ticket printed live on the pricing page (scene CSS: styles/scenes/ticket.css),
 * from the estimate computed by the `estimate` feature: new lines are printed
 * (« neuf »), the sheet moves on a notch, the total counts up to its new amount,
 * and the estimate is kept for the contact page (sessionStorage `csb-devis`).
 */
export function Ticket({ content, estimate, today, arrow }: TicketProps) {
  const maskRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  const [date, setDate] = useState(today);
  const [shownTotal, setShownTotal] = useState(estimate.total);
  // The estimate printed before this one: its lines are not new.
  const [printed, setPrinted] = useState<{
    current: Estimate;
    previous: Estimate | null;
  }>({ current: estimate, previous: null });
  if (printed.current !== estimate)
    setPrinted({ current: estimate, previous: printed.current });

  const sheet = printLines(content, estimate);
  const before = printed.previous
    ? keysOf(printLines(content, printed.previous))
    : new Set<string>();
  const lineClass = (line: PrintedLine) =>
    cn("tk-l", !before.has(line.key) && "neuf");

  // The date of the day, in the visitor's browser (the page is static).
  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      setDate(formatLongDate(new Date())),
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  // A gradient at the bottom while there is still some of the sheet to read.
  useEffect(() => {
    const mask = maskRef.current;
    if (!mask) return;
    const update = () =>
      setMore(mask.scrollHeight - mask.scrollTop - mask.clientHeight > 4);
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

  // Each new estimate: kept for the contact page, the sheet moves on a notch, the total counts.
  const firstPrint = useRef(true);
  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        ESTIMATE_STORAGE_KEY,
        JSON.stringify(toStoredEstimate(estimate)),
      );
    } catch {
      // Storage unavailable: the contact page simply shows no estimate.
    }
    if (firstPrint.current) {
      firstPrint.current = false;
      return;
    }
    const sheetElement = sheetRef.current;
    if (sheetElement) {
      sheetElement.classList.remove("imprime");
      void sheetElement.offsetWidth;
      sheetElement.classList.add("imprime");
    }
  }, [estimate]);

  const countFrom = useRef(estimate.total);
  useEffect(() => {
    const from = countFrom.current;
    const to = estimate.total;
    countFrom.current = to;
    if (from === to) return;
    const calm = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = calm ? 1 : Math.min(1, (now - start) / content.countMs);
      setShownTotal(
        Math.round(from + (to - from) * (1 - Math.pow(1 - progress, 3))),
      );
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [estimate.total, content.countMs]);

  const [start, accent, end] = content.logoParts;
  return (
    <div className="tk-zone" data-surface="dark">
      <p className="tk-tete">{content.head}</p>
      <div className={cn("tk-cadre", more && "reste")}>
        <div ref={maskRef} className="tk-mask">
          <div ref={sheetRef} className="tk imprime" aria-live="polite">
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
            {sheet.lines.map((line) => (
              <div key={line.key} className={lineClass(line)}>
                <span>{line.label}</span>
                <span>{line.amount}</span>
              </div>
            ))}
            <hr />
            <div className="tk-total">
              <span>{content.total.label}</span>
              <b>
                {estimate.from && <small>{content.total.from}</small>}
                <span className="tk-n">{formatPrice(shownTotal)}</span>
                {content.total.suffix}
              </b>
            </div>
            {sheet.payments.map((line) => (
              <div key={line.key} className={lineClass(line)}>
                <span>{line.label}</span>
                <span>{line.amount}</span>
              </div>
            ))}
            {sheet.subscription.length > 0 && <hr />}
            {sheet.subscription.map((line) => (
              <div key={line.key} className={lineClass(line)}>
                <span>{line.label}</span>
                <span>{line.amount}</span>
              </div>
            ))}
            <div className="tk-bulletin">
              <p className="tb-t">{content.receipt.title}</p>
              <div className="tb-l">
                <span>{content.receipt.label}</span>
                <b>{formatTicketAmount(estimate.deposit, estimate.from)}</b>
              </div>
              <p className="tb-p">{content.receipt.note}</p>
            </div>
            <hr />
            <p className="tk-petit">{content.smallPrint}</p>
          </div>
        </div>
      </div>
      {/* Umami `clic-devis`, emplacement ticket (clarifications.md › Umami). */}
      <QuoteLink location="ticket" className="tk-go" href={content.cta.href}>
        {content.cta.label} <span aria-hidden="true">{arrow}</span>
      </QuoteLink>
      <p className="tk-note">{content.note}</p>
    </div>
  );
}
