"use client";

import { useEffect, useRef, useState } from "react";

import type { contactContent } from "@/config/content/contact";
import { cn } from "@/utils/cn";

type PhoneQuoteFormProps = { content: typeof contactContent; arrow: string };

/**
 * The quote form of the contact page on phone (tel/contact/index.html). Markup
 * and formula choice only: sending, validation and states are wired by `wiring`.
 */
export function PhoneQuoteForm({ content, arrow }: PhoneQuoteFormProps) {
  const { phoneForm } = content;
  const [formula, setFormula] = useState(content.defaultFormula);
  const shownAt = useRef<HTMLInputElement>(null);

  // Moment the form is displayed, for the minimum delay (backend: DISPLAYED_AT_FIELD "jeton").
  useEffect(() => {
    if (shownAt.current) shownAt.current.value = String(Date.now());
  }, []);

  const field =
    "border-cream/60 text-fs-input focus:border-green text-cream block border-0 border-b-(length:--spacing-line) bg-transparent px-0 pt-2 pb-2.5 outline-none focus:border-b-(length:--spacing-input-focus)";

  return (
    <>
      {/* CONNECT: sendQuoteRequest */}
      <form noValidate>
        <input type="hidden" name="formule" value={formula} readOnly />
        <input type="hidden" name="estimation" defaultValue="" />
        <input ref={shownAt} type="hidden" name="jeton" defaultValue="" />
        <div aria-hidden="true" className="hidden">
          <input name="adresse" tabIndex={-1} autoComplete="off" />
        </div>
        <fieldset className="mt-7 border-0 p-0">
          <legend className="text-fs-legend float-left w-full pb-3 font-semibold">{phoneForm.choiceLegend}</legend>
          {content.formulaChoices.map((choice, index) => {
            const pressed = formula === choice.value;
            return (
              <button
                key={choice.value}
                type="button"
                aria-pressed={pressed}
                onClick={() => setFormula(choice.value)}
                className={cn(
                  "text-fs-choice border-cream/16 before:bg-green relative isolate flex w-full cursor-pointer justify-between border-0 border-b bg-transparent py-3.75 text-left font-semibold transition-colors duration-300 before:absolute before:inset-y-0 before:-inset-x-5 before:-z-1 before:origin-left before:transition-transform before:duration-450 before:ease-in-out-sharp",
                  index === 0 && "clear-both border-t",
                  pressed ? "text-night before:scale-x-100" : "text-cream before:scale-x-0",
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
            <label key={f.field} className="text-fs-label grid gap-1.5 font-semibold">
              {f.label}
              {f.hint && <small className="text-fs-hint-small block font-regular">{f.hint}</small>}
              <input name={f.field} type={f.type} autoComplete={f.autoComplete} required={f.required} className={field} />
            </label>
          ))}
          <label className="text-fs-label grid gap-1.5 font-semibold">
            {phoneForm.project.label}
            <small className="text-fs-hint-small block font-regular">{phoneForm.project.hint}</small>
            <textarea name={phoneForm.project.field} rows={phoneForm.project.rows} className={cn(field, "resize-y")} />
          </label>
        </div>
        <p hidden aria-live="polite" />
        <button
          type="submit"
          className="text-fs-send-phone bg-green text-night rounded-button group mt-7 hidden w-full cursor-pointer items-center justify-between border-0 px-5 py-4.5 font-semibold js:flex"
        >
          {phoneForm.send}{" "}
          <span aria-hidden="true" className="block transition-transform duration-300 ease-spring group-active:translate-x-1.5">
            {arrow}
          </span>
        </button>
        <noscript>
          <p className="text-fs-closing-text-phone mt-7">
            {content.noScript.start}
            <a href={content.noScript.email.href} className="text-cream underline">
              {content.noScript.email.label}
            </a>
            {content.noScript.end}
          </p>
        </noscript>
        <p className="text-fs-note-phone mt-3.5">{content.privacyNote}</p>
      </form>
    </>
  );
}
