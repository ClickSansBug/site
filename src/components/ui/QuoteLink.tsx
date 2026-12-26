"use client";

import type { ComponentPropsWithoutRef } from "react";

import type { QuoteClickLocation } from "@/config/analytics";
import { trackQuoteClick } from "@/services/analytics";

type QuoteLinkProps = ComponentPropsWithoutRef<"a"> & { href: string; location: QuoteClickLocation };

/**
 * A « Demander un devis » link: a plain link that also sends the Umami
 * `clic-devis` event with its `emplacement` (clarifications.md › Umami).
 */
export function QuoteLink({ location, href, children, onClick, ...props }: QuoteLinkProps) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        trackQuoteClick(location);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
