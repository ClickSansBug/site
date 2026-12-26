import { OpeningPanel } from "@/components/ui/OpeningPanel";
import { RotatingWord } from "@/components/ui/RotatingWord";
import type { contactContent } from "@/config/content/contact";

import type {
  ClosingPanelContent,
  RotatingWordsContent,
} from "../site/ClosingPanel";
import { SiteFooter, type SiteFooterContent } from "../site/SiteFooter";
import { LetterForm } from "./LetterForm";
import { PhoneQuoteForm } from "./PhoneQuoteForm";

type ContactPanelProps = {
  content: typeof contactContent;
  title: ClosingPanelContent;
  words: RotatingWordsContent;
  footer: SiteFooterContent;
  arrow: string;
};

/** The contact page: the whole page is the black panel, with the letter (computer) or the form (phone). */
export function ContactPanel({
  content,
  title,
  words,
  footer,
  arrow,
}: ContactPanelProps) {
  const word = (
    <RotatingWord
      words={words.words}
      screenReaderWord={words.screenReaderWord}
      intervalMs={words.intervalMs}
      swapDelayMs={words.swapDelayMs}
      className="text-green"
    />
  );
  return (
    <section id="contact" className="pt-2.5 desk:pt-0">
      <OpeningPanel
        className="group/contact mx-2.5 mb-2.5 rounded-panel bg-night px-5 pt-11.5 pb-10 text-cream desk:m-6 desk:grid desk:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] desk:grid-rows-[auto_1fr_auto] desk:items-start desk:gap-x-(--spacing-contact-gap) desk:px-page desk:pt-14 desk:pb-9" /* integration-allow: grid of the design (0.9fr / 1.1fr) */
      >
        {/* Computer */}
        <h1 className="col-start-1 row-start-1 m-0 hidden text-fs-contact-title font-semibold tracking-title-tight desk:block">
          {title.titleStart} <span className="font-medium">{word}</span>
          {title.titleComma}{" "}
          <em className="block font-regular text-green not-italic">
            {title.titleEnd}
          </em>
        </h1>
        <div className="col-start-1 row-start-2 hidden self-start desk:block">
          <p className="mt-7 text-fs-page-intro">{content.contactIntro}</p>
          <p className="mt-5.5 max-w-note text-fs-note">
            {content.privacyNote}
          </p>
        </div>
        <div className="col-start-2 row-span-2 row-start-1 hidden desk:block">
          <LetterForm content={content} arrow={arrow} />
        </div>
        {/* Phone */}
        <h1 className="m-0 text-fs-closing-title-phone font-bold tracking-title desk:hidden">
          {title.titleStart} {word}
          {title.titleComma}{" "}
          <em className="block font-bold text-green not-italic">
            {title.titleEnd}
          </em>
        </h1>
        <p className="mt-4 text-fs-closing-text-phone desk:hidden">
          {content.contactIntro}
        </p>
        <div className="desk:hidden">
          <PhoneQuoteForm content={content} arrow={arrow} />
        </div>
        {/* Thanks, once a form is sent (pages-tel.css / pages-ordi.css .f-merci ; Réponses aux questions de wiring, Q1). */}
        <p
          role="status"
          className="mt-7 hidden text-fs-thanks font-semibold group-has-[[data-sent]]/contact:block desk:col-start-2 desk:row-span-2 desk:row-start-1 desk:m-0 desk:animate-rise-thanks desk:self-center desk:text-fs-thanks-desk" // integration-allow: DOM attribute selector of the thanks message (group-has-[[data-sent]]), not a style value
        >
          {content.sentMessage.start}{" "}
          <em className="block font-regular text-green">
            {content.sentMessage.end}
          </em>
        </p>
        <SiteFooter
          content={footer}
          phoneVariant="inner"
          className="desk:mt-18"
        />
      </OpeningPanel>
    </section>
  );
}
