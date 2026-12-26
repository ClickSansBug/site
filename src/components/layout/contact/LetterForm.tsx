"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { TextWithLink } from "@/components/ui/TextWithLink";
import type { contactContent } from "@/config/content/contact";
import {
  ESTIMATE_STORAGE_KEY,
  FORMULA_HASH_PREFIX,
  FROM_TICKET_PARAM,
  parseStoredEstimate,
  toEstimationField,
} from "@/features/estimate";
import {
  FIELD_MESSAGES,
  GENERAL_MESSAGES,
  getLetterError,
  type QuoteRequestFieldErrors,
  type VisibleField,
} from "@/features/quote-request";
import { REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";
import { useQuoteRequest } from "@/hooks/use-quote-request";
import { cn } from "@/utils/cn";

type LetterFormProps = { content: typeof contactContent; arrow: string };

type Blank = {
  field: string;
  caption: string;
  label: string;
  size: number;
  autoComplete: string;
};

type BlankState = { invalid: boolean; describedBy?: string };

/** A blank of the letter: it grows with what is typed (pages-ordi-v7.js). */
function LetterBlank({
  blank,
  state,
  onInput,
}: {
  blank: Blank;
  state: BlankState;
  onInput: (value: string) => void;
}) {
  const [size, setSize] = useState(blank.size);
  return (
    <span className="champ">
      <input
        name={blank.field}
        type={
          blank.field === "email"
            ? "email"
            : blank.field === "tel"
              ? "tel"
              : "text"
        }
        autoComplete={blank.autoComplete}
        required={blank.field === "nom" || blank.field === "email"}
        size={size}
        aria-label={blank.label}
        aria-invalid={state.invalid || undefined}
        aria-describedby={state.describedBy}
        onInput={(e) => {
          const value = e.currentTarget.value;
          setSize(Math.max(blank.size, [...value].length + 1));
          onInput(value);
        }}
      />
      <small aria-hidden="true">{blank.caption}</small>
    </span>
  );
}

const noSubscription = () => () => {};

/** The estimate kept by the pricing ticket, only on arrival with ?depuis=ticket (design). */
function readTicketEstimate(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get(FROM_TICKET_PARAM.name) !== FROM_TICKET_PARAM.value)
      return null;
    return window.sessionStorage.getItem(ESTIMATE_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * The letter of the contact page on computer (scene CSS: letter.css), wired to
 * `sendQuoteRequest`: one message under the button, focus on the first field in
 * error, « Envoi en cours… » while sending, then the letter folds and leaves
 * and the thanks message shows (clarifications.md › Demande de devis).
 */
export function LetterForm({ content, arrow }: LetterFormProps) {
  const { letter } = content;
  const formRef = useRef<HTMLFormElement>(null);
  const messageId = useId();
  const [signature, setSignature] = useState("");
  const [chosenFormula, setChosenFormula] = useState<string | null>(null);
  const [folded, setFolded] = useState(false);
  const shownAt = useRef<HTMLInputElement>(null);

  const pickFocus = useCallback(
    (fieldErrors: QuoteRequestFieldErrors) =>
      getLetterError(fieldErrors)?.field ?? null,
    [],
  );
  const quote = useQuoteRequest(formRef, pickFocus);

  const rawEstimate = useSyncExternalStore(
    noSubscription,
    readTicketEstimate,
    () => null,
  );
  const estimate = useMemo(
    () => parseStoredEstimate(rawEstimate),
    [rawEstimate],
  );
  const formula =
    chosenFormula ??
    (estimate ? content.ticketFormulaChoice[estimate.f] : undefined) ??
    content.defaultFormula;

  // Moment the form is displayed, for the minimum delay (backend: DISPLAYED_AT_FIELD "jeton").
  useEffect(() => {
    if (shownAt.current) shownAt.current.value = String(Date.now());
  }, []);

  // Sent: the letter folds into the envelope (class « part »), then the thanks message shows.
  useEffect(() => {
    if (!quote.sent) return;
    const delay = window.matchMedia(REDUCED_MOTION_QUERY).matches
      ? 0
      : content.sentDelayMs;
    const timer = window.setTimeout(() => setFolded(true), delay);
    return () => window.clearTimeout(timer);
  }, [quote.sent, content.sentDelayMs]);

  // One message for the letter: the first field in error; it goes away when that field is changed.
  const letterError = getLetterError(quote.fieldErrors);
  const letterErrorShown =
    letterError &&
    !quote.isEdited(letterError.field) &&
    !(
      letterError.message === FIELD_MESSAGES.nomAndEmailMissing &&
      quote.isEdited("email")
    );
  const message = quote.general
    ? GENERAL_MESSAGES[quote.general]
    : letterErrorShown
      ? letterError.message
      : null;

  const blankState = (field: string): BlankState => {
    const visible = field as VisibleField;
    const invalid =
      Boolean(quote.fieldErrors[visible]) && !quote.isEdited(visible);
    return { invalid, describedBy: invalid && message ? messageId : undefined };
  };
  const onBlankInput = (field: string) => () =>
    quote.onFieldInput(field as VisibleField);

  return (
    <div
      className={cn("ct-scene", quote.sent && "part", folded && "invisible")}
      data-sent={folded || undefined}
    >
      <form
        ref={formRef}
        className="ct-form"
        noValidate
        onSubmit={quote.onSubmit}
        aria-busy={quote.isPending || undefined}
      >
        <input type="hidden" name="formule" value={formula} readOnly />
        <input
          type="hidden"
          name="estimation"
          value={estimate ? toEstimationField(estimate) : ""}
          readOnly
        />
        {/* No defaultValue: on a hidden input React would reset the value set on mount at every render (wiring E1, FI modification 2026-12-26). */}
        <input ref={shownAt} type="hidden" name="jeton" />
        <div aria-hidden="true" className="hidden">
          <input name="adresse" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="lettre">
          <p className="bonjour">{letter.hello}</p>
          <p>
            {letter.nameStart}{" "}
            <LetterBlank
              blank={letter.name}
              state={blankState(letter.name.field)}
              onInput={(value) => {
                setSignature(value);
                quote.onFieldInput("nom");
              }}
            />
            {letter.businessStart}{" "}
            <LetterBlank
              blank={letter.business}
              state={blankState(letter.business.field)}
              onInput={onBlankInput(letter.business.field)}
            />
            {letter.businessEnd}
          </p>
          <p className="choix-l">
            {letter.needStart}{" "}
            {content.formulaChoices.map((choice, index) => (
              <span key={choice.value}>
                <button
                  type="button"
                  aria-pressed={formula === choice.value}
                  onClick={() => setChosenFormula(choice.value)}
                >
                  {choice.letter}
                </button>
                {index === content.formulaChoices.length - 2
                  ? `${letter.needComma} `
                  : index < content.formulaChoices.length - 1
                    ? " "
                    : ""}
              </span>
            ))}
            {letter.needEnd}
          </p>
          {/* The estimate arrives printed from the pricing ticket; it cannot be changed here (pages-ordi-v7.js). */}
          <div className="devis-fixe" hidden={!estimate}>
            {estimate && (
              <>
                <p className="df-t">{content.estimateCoupon.title}</p>
                {estimate.lignes.map((line) => {
                  const at = line.lastIndexOf(" : ");
                  return (
                    <p key={line}>
                      <span>{line.slice(0, at)}</span>
                      <b>{line.slice(at + 3)}</b>
                    </p>
                  );
                })}
                <p className="df-total">
                  <span>{content.estimateCoupon.total}</span>
                  <b>{estimate.total}</b>
                </p>
                {estimate.abo && (
                  <p>
                    <span>{content.estimateCoupon.subscription}</span>
                    <b>{estimate.abo.split(", ").pop()}</b>
                  </p>
                )}
                <a
                  className="df-changer"
                  href={`${content.estimateCoupon.changeHref}${FORMULA_HASH_PREFIX}${estimate.f}`}
                >
                  {content.estimateCoupon.change}
                </a>
              </>
            )}
          </div>
          <p>{letter.projectIntro}</p>
          <textarea
            name="projet"
            aria-label={letter.projectLabel}
            aria-invalid={blankState("projet").invalid || undefined}
            aria-describedby={blankState("projet").describedBy}
            onInput={onBlankInput("projet")}
          />
          <p>
            {letter.replyStart}{" "}
            <LetterBlank
              blank={letter.email}
              state={blankState(letter.email.field)}
              onInput={onBlankInput(letter.email.field)}
            />
            {letter.replyComma}{" "}
            <span className="ct-colle">
              {letter.callStart}{" "}
              <LetterBlank
                blank={letter.phone}
                state={blankState(letter.phone.field)}
                onInput={onBlankInput(letter.phone.field)}
              />
            </span>
            {letter.callEnd}
          </p>
          <p className="signe">
            {letter.signOff} <em className="sig">{signature}</em>
          </p>
          <div className="ct-envoi">
            <button
              type="submit"
              disabled={quote.isPending}
              className="group hidden cursor-pointer items-center justify-between gap-10 rounded-button border-0 bg-green px-5 py-4.5 text-fs-closing-button-phone font-semibold text-night disabled:cursor-default js:flex"
            >
              {quote.isPending ? (
                content.sending
              ) : (
                <>
                  {letter.send}{" "}
                  <span
                    aria-hidden="true"
                    className="block transition-transform duration-300 ease-spring group-hover:translate-x-1.5"
                  >
                    {arrow}
                  </span>
                </>
              )}
            </button>
            <noscript>
              <p>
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
            <p id={messageId} role="alert" hidden={!message}>
              {message && (
                <TextWithLink
                  text={message}
                  link={content.noScript.email}
                  linkClassName="text-cream underline"
                />
              )}
            </p>
          </div>
        </div>
      </form>
      <div className="env" aria-hidden="true">
        <svg viewBox="0 0 300 190">
          <rect
            className="env-paper"
            x="1"
            y="1"
            width="298"
            height="188"
            rx="4"
          />
          <path className="env-fold" d="M1 189 150 92 299 189" />
          <path className="rabat" d="M1 1h298L150 110Z" />
          <circle className="env-seal" cx="150" cy="104" r="15" />
        </svg>
      </div>
    </div>
  );
}
