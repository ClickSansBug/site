import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { OpeningPanel } from "@/components/ui/OpeningPanel";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { RotatingWord } from "@/components/ui/RotatingWord";
import { cn } from "@/utils/cn";

import { SiteFooter, type SiteFooterContent } from "./SiteFooter";

type Link = { label: string; href: string };

export type ClosingPanelContent = {
  titleStart: string;
  titleComma: string;
  titleEnd: string;
  form: { title: string; text: string; phoneText: string; button: Link };
  direct: { title: string; email: Link; instagram: Link };
  noSurprise: { title: string; text: string };
};

export type RotatingWordsContent = {
  words: string[];
  screenReaderWord: string;
  intervalMs: number;
  swapDelayMs: number;
};

type ClosingPanelProps = {
  content: ClosingPanelContent;
  words: RotatingWordsContent;
  footer: SiteFooterContent;
  arrow: string;
  /**
   * "home": title in 700 everywhere, e-mail and Instagram under the button on phone.
   * "inner": title in 600 on computer (clarifications.md, FI 2nd session Q5).
   */
  variant: "home" | "inner";
  /** Phone version of its own: title without the rotating word, text, button (Examples, FAQ). */
  phone?: {
    title: { start: string; end: string };
    text?: string;
    button?: Link;
  };
};

/** « Le site de votre café, on en parle ? » : black closing panel with the footer (i-sec #contact). */
export function ClosingPanel({
  content,
  words,
  footer,
  arrow,
  variant,
  phone,
}: ClosingPanelProps) {
  const home = variant === "home";
  const word = (
    <RotatingWord
      words={words.words}
      screenReaderWord={words.screenReaderWord}
      intervalMs={words.intervalMs}
      swapDelayMs={words.swapDelayMs}
      drop={!home}
      className="text-green"
    />
  );
  const external = { target: "_blank", rel: "noopener" } as const;
  const phoneButtonClass =
    "text-fs-closing-button-phone bg-green text-night rounded-button group mt-7 flex items-center justify-between px-5 py-4.5 font-semibold no-underline desk:hidden";
  const phoneButtonInner = (label: string) => (
    <>
      {label}{" "}
      <span
        aria-hidden="true"
        className="block transition-transform duration-300 ease-spring group-active:translate-x-1.5"
      >
        {arrow}
      </span>
    </>
  );

  return (
    <section id="contact" className="p-0">
      <OpeningPanel className="mx-2.5 mb-2.5 rounded-panel bg-night px-5 pt-11.5 pb-10 text-cream desk:mx-6 desk:mb-6 desk:grid desk:grid-cols-3 desk:gap-x-14 desk:px-page desk:pt-22 desk:pb-9">
        {/* Computer title: « Le site de votre café, » then « on en parle ? » */}
        <h2
          className={cn(
            "col-span-full m-0 mb-16 hidden text-fs-closing-title desk:block",
            home
              ? "font-bold tracking-title"
              : "font-semibold tracking-title-tight",
          )}
        >
          <span className="block">
            {content.titleStart}{" "}
            <span className="whitespace-nowrap">
              <span className={cn(home ? "font-bold" : "font-medium")}>
                {word}
              </span>
              {content.titleComma}
            </span>
          </span>{" "}
          <em
            className={cn(
              "block text-green not-italic",
              home ? "font-bold" : "font-regular",
            )}
          >
            {content.titleEnd}
          </em>
        </h2>
        {/* Phone title */}
        <h2 className="m-0 text-fs-closing-title-phone font-bold tracking-title desk:hidden">
          {phone ? (
            <>
              {phone.title.start}{" "}
              <em className="block font-bold text-green not-italic">
                {phone.title.end}
              </em>
            </>
          ) : (
            <>
              {content.titleStart} {word}
              {content.titleComma}{" "}
              <em className="block font-bold text-green not-italic">
                {content.titleEnd}
              </em>
            </>
          )}
        </h2>
        <p className="mt-4 text-fs-closing-text-phone desk:hidden">
          {phone?.text ?? content.form.phoneText}
        </p>
        {phone?.button ? (
          <a href={phone.button.href} className={phoneButtonClass}>
            {phoneButtonInner(phone.button.label)}
          </a>
        ) : (
          // « Demander un devis » of the black panels: Umami `clic-devis`, emplacement bloc-fin (clarifications.md › Umami).
          <QuoteLink
            location="bloc-fin"
            href={content.form.button.href}
            className={phoneButtonClass}
          >
            {phoneButtonInner(content.form.button.label)}
          </QuoteLink>
        )}
        {home && (
          <>
            <a
              href={content.direct.email.href}
              className="mt-4.5 inline-block text-fs-closing-mail-phone font-semibold underline decoration-green underline-offset-4 desk:hidden"
            >
              {content.direct.email.label}
            </a>
            <a
              href={content.direct.instagram.href}
              {...external}
              className="mt-3 flex w-fit items-center gap-2 font-semibold text-cream underline decoration-green decoration-2 underline-offset-5 desk:hidden"
            >
              <InstagramIcon className="size-4.5" />
              {content.direct.instagram.label}
            </a>
          </>
        )}

        {/* Computer: three columns under the title */}
        <div className="hidden flex-col items-start gap-3.5 border-t-(length:--spacing-line) border-cream/28 pt-5.5 desk:flex">
          <p className="m-0 text-fs-closing-col-title font-bold text-cream">
            {content.form.title}
          </p>
          <p className="m-0 max-w-closing-text self-end text-fs-closing-text text-cream">
            {content.form.text}
          </p>
          <QuoteLink
            location="bloc-fin"
            href={content.form.button.href}
            className="group mt-2.5 flex items-center justify-between self-stretch rounded-button bg-green px-5 py-4.5 text-fs-closing-button font-semibold text-night no-underline transition-colors duration-300 ease-standard hover:bg-cream"
          >
            {content.form.button.label}{" "}
            <span
              aria-hidden="true"
              className="block transition-transform duration-300 ease-spring group-hover:translate-x-1.5"
            >
              {arrow}
            </span>
          </QuoteLink>
        </div>
        <div className="hidden flex-col items-start gap-3.5 border-t-(length:--spacing-line) border-cream/28 pt-5.5 desk:flex">
          <p className="m-0 text-fs-closing-col-title font-bold text-cream">
            {content.direct.title}
          </p>
          <a
            href={content.direct.email.href}
            className="flex items-center gap-2.5 text-fs-closing-link font-semibold text-cream underline decoration-green decoration-2 underline-offset-5 hover:text-green"
          >
            {content.direct.email.label}
          </a>
          <a
            href={content.direct.instagram.href}
            {...external}
            className="flex items-center gap-2.5 text-fs-closing-link font-semibold text-cream underline decoration-green decoration-2 underline-offset-5 hover:text-green"
          >
            <InstagramIcon className="size-5.5" />
            {content.direct.instagram.label}
          </a>
        </div>
        <div className="hidden flex-col items-start gap-3.5 border-t-(length:--spacing-line) border-cream/28 pt-5.5 desk:flex">
          <p className="m-0 text-fs-closing-col-title font-bold text-cream">
            {content.noSurprise.title}
          </p>
          <p className="m-0 max-w-closing-text self-end text-fs-closing-text text-cream">
            {content.noSurprise.text}
          </p>
        </div>

        <SiteFooter content={footer} phoneVariant={home ? "home" : "inner"} />
      </OpeningPanel>
    </section>
  );
}
