const arrowNudge = {
  hover: "block transition-transform duration-300 ease-spring group-hover:translate-x-1.5",
  active: "block transition-transform duration-300 ease-spring group-active:translate-x-1.5",
};

type QuoteSendButtonProps = {
  label: string;
  /** « Envoi en cours… », shown instead of the label while sending. */
  sending: string;
  arrow: string;
  isPending: boolean;
  className: string;
  /** The arrow moves on hover (computer) or on touch (phone). */
  nudge: keyof typeof arrowNudge;
};

/** Send button of the quote forms, disabled while the request is sent. */
export function QuoteSendButton({ label, sending, arrow, isPending, className, nudge }: QuoteSendButtonProps) {
  return (
    <button type="submit" disabled={isPending} className={className}>
      {isPending ? (
        sending
      ) : (
        <>
          {label}{" "}
          <span aria-hidden="true" className={arrowNudge[nudge]}>
            {arrow}
          </span>
        </>
      )}
    </button>
  );
}
