"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import { TextWithLink } from "@/components/ui/TextWithLink";
import type { contactContent } from "@/config/content/contact";
import {
  GENERAL_MESSAGES,
  type QuoteRequestFieldErrors,
  VISIBLE_FIELDS,
  type VisibleField,
} from "@/features/quote-request";
import { useQuoteRequest } from "@/hooks/use-quote-request";
import { cn } from "@/utils/cn";

type PhoneQuoteFormProps = { content: typeof contactContent; arrow: string };

const isVisibleField = (name: string): name is VisibleField =>
  (VISIBLE_FIELDS as readonly string[]).includes(name);

/**
 * The quote form of the contact page on phone (tel/contact/index.html), wired
 * to `sendQuoteRequest`: a message under each field in error, general messages
 * just above the send button, « Envoi en cours… » while sending, then the
 * thanks message replaces the form (clarifications.md › Demande de devis ;
 * Réponses aux questions de wiring, Q2 and Q3).
 */
export function PhoneQuoteForm({ content, arrow }: PhoneQuoteFormProps) {
  const { phoneForm } = content;
  const formRef = useRef<HTMLFormElement>(null);
  const idPrefix = useId();
  const [formula, setFormula] = useState(content.defaultFormula);
  const shownAt = useRef<HTMLInputElement>(null);

  // Focus on the first field in error, in the order of the screen.
  const pickFocus = useCallback(
    (fieldErrors: QuoteRequestFieldErrors) =>
      [...phoneForm.fields.map((f) => f.field), phoneForm.project.field]
        .filter(isVisibleField)
        .find((name) => fieldErrors[name]) ?? null,
    [phoneForm],
  );
  const quote = useQuoteRequest(formRef, pickFocus);

  // Moment the form is displayed, for the minimum delay (backend: DISPLAYED_AT_FIELD "jeton").
  useEffect(() => {
    if (shownAt.current) shownAt.current.value = String(Date.now());
  }, []);

  const field =
    "border-cream/60 text-fs-input focus:border-green text-cream block border-0 border-b-(length:--spacing-line) bg-transparent px-0 pt-2 pb-2.5 outline-none focus:border-b-(length:--spacing-input-focus)";

  /** Message under a field in error, gone as soon as the field is changed. */
  const errorOf = (name: string) => {
    if (!isVisibleField(name) || quote.isEdited(name)) return null;
    const message = quote.fieldErrors[name]?.[0];
    return message ? { id: `${idPrefix}-${name}`, message } : null;
  };
  const fieldProps = (name: string) => {
    const error = errorOf(name);
    return {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error?.id,
      onInput: () => {
        if (isVisibleField(name)) quote.onFieldInput(name);
      },
    };
  };
  const fieldMessage = (name: string) => {
    const error = errorOf(name);
    // Read through aria-describedby; hidden from the label's name.
    return error ? (
      <span
        id={error.id}
        aria-hidden="true"
        className="block text-fs-note font-regular"
      >
        {error.message}
      </span>
    ) : null;
  };

  return (
    <>
      <form
        ref={formRef}
        noValidate
        onSubmit={quote.onSubmit}
        aria-busy={quote.isPending || undefined}
        hidden={quote.sent}
        data-sent={quote.sent || undefined}
      >
        <input type="hidden" name="formule" value={formula} readOnly />
        <input type="hidden" name="estimation" defaultValue="" />
        {/* No defaultValue: on a hidden input React would reset the value set on mount at every render (wiring E1, FI modification 2026-12-26). */}
        <input ref={shownAt} type="hidden" name="jeton" />
        <div aria-hidden="true" className="hidden">
          <input name="adresse" tabIndex={-1} autoComplete="off" />
        </div>
        <fieldset className="mt-7 border-0 p-0">
          <legend className="float-left w-full pb-3 text-fs-legend font-semibold">
            {phoneForm.choiceLegend}
          </legend>
          {content.formulaChoices.map((choice, index) => {
            const pressed = formula === choice.value;
            return (
              <button
                key={choice.value}
                type="button"
                aria-pressed={pressed}
                onClick={() => setFormula(choice.value)}
                className={cn(
                  "relative isolate flex w-full cursor-pointer justify-between border-0 border-b border-cream/16 bg-transparent py-3.75 text-left text-fs-choice font-semibold transition-colors duration-300 before:absolute before:-inset-x-5 before:inset-y-0 before:-z-1 before:origin-left before:bg-green before:transition-transform before:duration-450 before:ease-in-out-sharp",
                  index === 0 && "clear-both border-t",
                  pressed
                    ? "text-night before:scale-x-100"
                    : "text-cream before:scale-x-0",
                )}
              >
                {choice.phone}
                <span className="block">{choice.phonePrice}</span>
              </button>
            );
          })}
        </fieldset>
        <div className="mt-7 grid gap-5">
          {phoneForm.fields.map((f) => (
            <label
              key={f.field}
              className="grid gap-1.5 text-fs-label font-semibold"
            >
              {f.label}
              {f.hint && (
                <small className="block text-fs-hint-small font-regular">
                  {f.hint}
                </small>
              )}
              <input
                name={f.field}
                type={f.type}
                autoComplete={f.autoComplete}
                required={f.required}
                className={field}
                {...fieldProps(f.field)}
              />
              {fieldMessage(f.field)}
            </label>
          ))}
          <label className="grid gap-1.5 text-fs-label font-semibold">
            {phoneForm.project.label}
            <small className="block text-fs-hint-small font-regular">
              {phoneForm.project.hint}
            </small>
            <textarea
              name={phoneForm.project.field}
              rows={phoneForm.project.rows}
              className={cn(field, "resize-y")}
              {...fieldProps(phoneForm.project.field)}
            />
            {fieldMessage(phoneForm.project.field)}
          </label>
        </div>
        <p
          role="alert"
          hidden={!quote.general}
          className="mt-7 text-fs-note font-regular"
        >
          {quote.general && (
            <TextWithLink
              text={GENERAL_MESSAGES[quote.general]}
              link={content.noScript.email}
              linkClassName="text-cream underline"
            />
          )}
        </p>
        <button
          type="submit"
          disabled={quote.isPending}
          className="group mt-7 hidden w-full cursor-pointer items-center justify-between rounded-button border-0 bg-green px-5 py-4.5 text-fs-send-phone font-semibold text-night disabled:cursor-default js:flex"
        >
          {quote.isPending ? (
            content.sending
          ) : (
            <>
              {phoneForm.send}{" "}
              <span
                aria-hidden="true"
                className="block transition-transform duration-300 ease-spring group-active:translate-x-1.5"
              >
                {arrow}
              </span>
            </>
          )}
        </button>
        <noscript>
          <p className="mt-7 text-fs-closing-text-phone">
            {content.noScript.start}
            <a
              href={content.noScript.email.href}
              className="text-cream underline"
            >
              {content.noScript.email.label}
            </a>
            {content.noScript.end}
          </p>
        </noscript>
        <p className="mt-3.5 text-fs-note-phone">{content.privacyNote}</p>
      </form>
    </>
  );
}
