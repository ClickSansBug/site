import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { OpeningPanel } from "@/components/ui/OpeningPanel";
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
  phone?: { title: { start: string; end: string }; text?: string; button?: Link };
};

/** « Le site de votre café, on en parle ? » : black closing panel with the footer (i-sec #contact). */
export function ClosingPanel({ content, words, footer, arrow, variant, phone }: ClosingPanelProps) {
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

  return (
    <section id="contact" className="p-0">
      <OpeningPanel className="bg-night text-cream rounded-panel mx-2.5 mb-2.5 px-5 pt-11.5 pb-10 desk:mx-6 desk:mb-6 desk:grid desk:grid-cols-3 desk:gap-x-14 desk:px-page desk:pt-22 desk:pb-9">
        {/* Computer title: « Le site de votre café, » then « on en parle ? » */}
        <h2
          className={cn(
            "text-fs-closing-title col-span-full m-0 mb-16 hidden desk:block",
            home ? "tracking-title font-bold" : "tracking-title-tight font-semibold",
          )}
        >
          <span className="block">
            {content.titleStart}{" "}
            <span className="whitespace-nowrap">
              <span className={cn(home ? "font-bold" : "font-medium")}>{word}</span>
              {content.titleComma}
            </span>
          </span>{" "}
          <em className={cn("text-green block not-italic", home ? "font-bold" : "font-regular")}>{content.titleEnd}</em>
        </h2>
        {/* Phone title */}
        <h2 className="text-fs-closing-title-phone tracking-title m-0 font-bold desk:hidden">
          {phone ? (
            <>
              {phone.title.start} <em className="text-green block font-bold not-italic">{phone.title.end}</em>
            </>
          ) : (
            <>
              {content.titleStart} {word}
              {content.titleComma}{" "}
              <em className="text-green block font-bold not-italic">{content.titleEnd}</em>
            </>
          )}
        </h2>
        <p className="text-fs-closing-text-phone mt-4 desk:hidden">{phone?.text ?? content.form.phoneText}</p>
        <a
          href={(phone?.button ?? content.form.button).href}
          className="text-fs-closing-button-phone bg-green text-night rounded-button group mt-7 flex items-center justify-between px-5 py-4.5 font-semibold no-underline desk:hidden"
        >
          {(phone?.button ?? content.form.button).label}{" "}
          <span aria-hidden="true" className="block transition-transform duration-300 ease-spring group-active:translate-x-1.5">
            {arrow}
          </span>
        </a>
        {home && (
          <>
            <a
              href={content.direct.email.href}
              className="text-fs-closing-mail-phone decoration-green mt-4.5 inline-block font-semibold underline underline-offset-4 desk:hidden"
            >
              {content.direct.email.label}
            </a>
            <a
              href={content.direct.instagram.href}
              {...external}
              className="text-cream decoration-green mt-3 flex w-fit items-center gap-2 font-semibold underline decoration-2 underline-offset-5 desk:hidden"
            >
              <InstagramIcon className="size-4.5" />
              {content.direct.instagram.label}
            </a>
          </>
        )}

        {/* Computer: three columns under the title */}
        <div className="border-t-(length:--spacing-line) border-cream/28 hidden flex-col items-start gap-3.5 pt-5.5 desk:flex">
          <p className="text-fs-closing-col-title text-cream m-0 font-bold">{content.form.title}</p>
          <p className="text-fs-closing-text text-cream m-0 max-w-closing-text self-end">{content.form.text}</p>
          <a
            href={content.form.button.href}
            className="text-fs-closing-button bg-green text-night rounded-button group hover:bg-cream mt-2.5 flex items-center justify-between self-stretch px-5 py-4.5 font-semibold no-underline transition-colors duration-300 ease-standard"
          >
            {content.form.button.label}{" "}
            <span aria-hidden="true" className="block transition-transform duration-300 ease-spring group-hover:translate-x-1.5">
              {arrow}
            </span>
          </a>
        </div>
        <div className="border-t-(length:--spacing-line) border-cream/28 hidden flex-col items-start gap-3.5 pt-5.5 desk:flex">
          <p className="text-fs-closing-col-title text-cream m-0 font-bold">{content.direct.title}</p>
          <a
            href={content.direct.email.href}
            className="text-fs-closing-link text-cream hover:text-green decoration-green flex items-center gap-2.5 font-semibold underline decoration-2 underline-offset-5"
          >
            {content.direct.email.label}
          </a>
          <a
            href={content.direct.instagram.href}
            {...external}
            className="text-fs-closing-link text-cream hover:text-green decoration-green flex items-center gap-2.5 font-semibold underline decoration-2 underline-offset-5"
          >
            <InstagramIcon className="size-5.5" />
            {content.direct.instagram.label}
          </a>
        </div>
        <div className="border-t-(length:--spacing-line) border-cream/28 hidden flex-col items-start gap-3.5 pt-5.5 desk:flex">
          <p className="text-fs-closing-col-title text-cream m-0 font-bold">{content.noSurprise.title}</p>
          <p className="text-fs-closing-text text-cream m-0 max-w-closing-text self-end">{content.noSurprise.text}</p>
        </div>

        <SiteFooter content={footer} phoneVariant={home ? "home" : "inner"} />
      </OpeningPanel>
    </section>
  );
}
