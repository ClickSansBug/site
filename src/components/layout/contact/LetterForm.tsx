"use client";

import { useEffect, useRef, useState } from "react";

import type { contactContent } from "@/config/content/contact";

type LetterFormProps = { content: typeof contactContent; arrow: string };

type Blank = { field: string; caption: string; label: string; size: number; autoComplete: string };

/** A blank of the letter: it grows with what is typed (pages-ordi-v7.js). */
function LetterBlank({ blank, onInput }: { blank: Blank; onInput?: (value: string) => void }) {
  const [size, setSize] = useState(blank.size);
  return (
    <span className="champ">
      <input
        name={blank.field}
        type={blank.field === "email" ? "email" : blank.field === "tel" ? "tel" : "text"}
        autoComplete={blank.autoComplete}
        required={blank.field === "nom" || blank.field === "email"}
        size={size}
        aria-label={blank.label}
        onInput={(e) => {
          const value = e.currentTarget.value;
          setSize(Math.max(blank.size, [...value].length + 1));
          onInput?.(value);
        }}
      />
      <small aria-hidden="true">{blank.caption}</small>
    </span>
  );
}

/**
 * The letter of the contact page on computer (scene CSS: letter.css). Only its
 * markup and its own gestures (blanks that grow, signature, formula choice):
 * sending, validation and states are wired by `wiring`.
 */
export function LetterForm({ content, arrow }: LetterFormProps) {
  const { letter } = content;
  const [signature, setSignature] = useState("");
  const [formula, setFormula] = useState(content.defaultFormula);
  const shownAt = useRef<HTMLInputElement>(null);

  // Moment the form is displayed, for the minimum delay (backend: DISPLAYED_AT_FIELD "jeton").
  useEffect(() => {
    if (shownAt.current) shownAt.current.value = String(Date.now());
  }, []);

  return (
    <div className="ct-scene">
      {/* CONNECT: sendQuoteRequest */}
      <form className="ct-form" noValidate>
        <input type="hidden" name="formule" value={formula} readOnly />
        <input type="hidden" name="estimation" defaultValue="" />
        <input ref={shownAt} type="hidden" name="jeton" defaultValue="" />
        <div aria-hidden="true" className="hidden">
          <input name="adresse" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="lettre">
          <p className="bonjour">{letter.hello}</p>
          <p>
            {letter.nameStart} <LetterBlank blank={letter.name} onInput={setSignature} />
            {letter.businessStart} <LetterBlank blank={letter.business} />
            {letter.businessEnd}
          </p>
          <p className="choix-l">
            {letter.needStart}{" "}
            {content.formulaChoices.map((choice, index) => (
              <span key={choice.value}>
                <button type="button" aria-pressed={formula === choice.value} onClick={() => setFormula(choice.value)}>
                  {choice.letter}
                </button>
                {index === content.formulaChoices.length - 2 ? `${letter.needComma} ` : index < content.formulaChoices.length - 1 ? " " : ""}
              </span>
            ))}
            {letter.needEnd}
          </p>
          {/* CONNECT: parseStoredEstimate, toEstimationField (feature estimate) — estimate printed on arrival from the ticket */}
          <div className="devis-fixe" hidden />
          <p>{letter.projectIntro}</p>
          <textarea name="projet" aria-label={letter.projectLabel} />
          <p>
            {letter.replyStart} <LetterBlank blank={letter.email} />
            {letter.replyComma}{" "}
            <span className="ct-colle">
              {letter.callStart} <LetterBlank blank={letter.phone} />
            </span>
            {letter.callEnd}
          </p>
          <p className="signe">
            {letter.signOff} <em className="sig">{signature}</em>
          </p>
          <div className="ct-envoi">
            <button
              type="submit"
              className="text-fs-closing-button-phone bg-green text-night rounded-button group hidden cursor-pointer items-center justify-between gap-10 border-0 px-5 py-4.5 font-semibold js:flex"
            >
              {letter.send}{" "}
              <span aria-hidden="true" className="block transition-transform duration-300 ease-spring group-hover:translate-x-1.5">
                {arrow}
              </span>
            </button>
            <noscript>
              <p>
                {content.noScript.start}
                <a href={content.noScript.email.href} className="text-cream underline">
                  {content.noScript.email.label}
                </a>
                {content.noScript.end}
              </p>
            </noscript>
            <p hidden aria-live="polite" />
          </div>
        </div>
      </form>
      <div className="env" aria-hidden="true">
        <svg viewBox="0 0 300 190">
          <rect className="env-paper" x="1" y="1" width="298" height="188" rx="4" />
          <path className="env-fold" d="M1 189 150 92 299 189" />
          <path className="rabat" d="M1 1h298L150 110Z" />
          <circle className="env-seal" cx="150" cy="104" r="15" />
        </svg>
      </div>
    </div>
  );
}
