"use client";

import { useEffect, useRef } from "react";

/**
 * The two anti-spam fields of the quote forms (doc/backend-report.md ›
 * sendQuoteRequest): « jeton », the moment the form is displayed, for the
 * minimum delay (DISPLAYED_AT_FIELD), and the « adresse » trap (HONEYPOT_FIELD).
 */
export function AntiSpamFields() {
  const shownAt = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shownAt.current) shownAt.current.value = String(Date.now());
  }, []);

  return (
    <>
      {/* No defaultValue: on a hidden input React would reset the value set on mount at every render (wiring E1, FI modification 2026-12-26). */}
      <input ref={shownAt} type="hidden" name="jeton" />
      <div aria-hidden="true" className="hidden">
        <input name="adresse" tabIndex={-1} autoComplete="off" />
      </div>
    </>
  );
}
