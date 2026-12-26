"use client";

import {
  type FormEvent,
  type RefObject,
  startTransition,
  useActionState,
  useEffect,
  useState,
} from "react";

import { ESTIMATE_STORAGE_KEY } from "@/features/estimate";
import {
  type QuoteRequestFieldErrors,
  type QuoteRequestInput,
  type QuoteRequestState,
  sendQuoteRequest,
  validateQuoteRequest,
  type VisibleField,
} from "@/features/quote-request";
import { trackQuoteSent } from "@/services/analytics";

/** General errors shown at the errors spot (doc/backend-report.md › sendQuoteRequest). */
export type QuoteGeneralError = "TOO_FAST" | "SEND_FAILED";

type QuoteErrors = {
  fieldErrors: QuoteRequestFieldErrors;
  general: QuoteGeneralError | null;
};

const NO_ERRORS: QuoteErrors = { fieldErrors: {}, general: null };

/** Picks the field that receives the focus when the form has field errors. */
export type FocusPicker = (
  fieldErrors: QuoteRequestFieldErrors,
) => VisibleField | null;

const text = (formData: FormData, name: string): string => {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
};

function readInput(formData: FormData): QuoteRequestInput {
  return {
    nom: text(formData, "nom"),
    ent: text(formData, "ent"),
    formule: text(formData, "formule"),
    projet: text(formData, "projet"),
    email: text(formData, "email"),
    tel: text(formData, "tel"),
    estimation: text(formData, "estimation"),
  };
}

function errorsOf(state: QuoteRequestState): QuoteErrors {
  if (!state || state.success) return NO_ERRORS;
  if (state.error === "VALIDATION")
    return { fieldErrors: state.fieldErrors ?? {}, general: null };
  return { fieldErrors: {}, general: state.error };
}

/**
 * Sends the quote request, then, on success, forgets the ticket's estimate
 * (clarifications.md › Succès) and sends the Umami event for a real success only.
 */
async function send(
  previous: QuoteRequestState,
  formData: FormData,
): Promise<QuoteRequestState> {
  const result = await sendQuoteRequest(previous, formData);
  if (result?.success) {
    try {
      window.sessionStorage.removeItem(ESTIMATE_STORAGE_KEY);
    } catch {
      // Storage unavailable: nothing was kept.
    }
    if (result.data.track) trackQuoteSent();
  }
  return result;
}

function focusField(
  form: HTMLFormElement | null,
  field: VisibleField | null,
): void {
  if (!form || !field) return;
  const element = form.elements.namedItem(field);
  if (element instanceof HTMLElement) element.focus();
}

/**
 * The quote form wiring shared by the letter (computer) and the phone form:
 * check on send only with the shared schema, then `sendQuoteRequest`
 * (useActionState, architecture.md › Formulaires côté client). The values stay
 * in the form after an error; a field's message goes away as soon as the field
 * is changed (clarifications.md › Validation).
 */
export function useQuoteRequest(
  formRef: RefObject<HTMLFormElement | null>,
  pickFocus: FocusPicker,
) {
  const [state, dispatch, isPending] = useActionState(send, null);
  // `local`: errors found in the browser; otherwise the server's answer, once it differs from `seen`.
  const [view, setView] = useState<{
    local: QuoteErrors | null;
    seen: QuoteRequestState;
  }>({ local: null, seen: null });
  const [edited, setEdited] = useState<VisibleField[]>([]);

  const errors =
    view.local ?? (state === view.seen ? NO_ERRORS : errorsOf(state));

  // A field error coming back from the server also moves the focus.
  useEffect(() => {
    if (state && !state.success && state.error === "VALIDATION")
      focusField(formRef.current, pickFocus(state.fieldErrors ?? {}));
  }, [state, formRef, pickFocus]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;
    const formData = new FormData(event.currentTarget);
    const result = validateQuoteRequest(readInput(formData));
    setEdited([]);
    if (!result.ok) {
      const local: QuoteErrors = result.tampered
        ? { fieldErrors: {}, general: "SEND_FAILED" }
        : { fieldErrors: result.fieldErrors, general: null };
      setView({ local, seen: state });
      focusField(event.currentTarget, pickFocus(local.fieldErrors));
      return;
    }
    setView({ local: null, seen: state });
    startTransition(() => dispatch(formData));
  };

  const onFieldInput = (field: VisibleField) => {
    if (errors.fieldErrors[field] && !edited.includes(field))
      setEdited([...edited, field]);
  };

  return {
    onSubmit,
    onFieldInput,
    isPending,
    sent: state?.success === true,
    /** Field errors of the last send, changed fields included (see `isEdited`). */
    fieldErrors: errors.fieldErrors,
    isEdited: (field: VisibleField) => edited.includes(field),
    general: errors.general,
  };
}
