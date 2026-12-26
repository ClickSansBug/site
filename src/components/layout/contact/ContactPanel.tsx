import { OpeningPanel } from "@/components/ui/OpeningPanel";
import { RotatingWord } from "@/components/ui/RotatingWord";
import type { contactContent } from "@/config/content/contact";

import type { ClosingPanelContent, RotatingWordsContent } from "../site/ClosingPanel";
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
export function ContactPanel({ content, title, words, footer, arrow }: ContactPanelProps) {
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
      <OpeningPanel className="bg-night text-cream rounded-panel mx-2.5 mb-2.5 px-5 pt-11.5 pb-10 desk:m-6 desk:grid desk:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] desk:grid-rows-[auto_1fr_auto] desk:items-start desk:gap-x-(--spacing-contact-gap) desk:px-page desk:pt-14 desk:pb-9" /* integration-allow: grid of the design (0.9fr / 1.1fr) */>
        {/* Computer */}
        <h1 className="text-fs-contact-title tracking-title-tight col-start-1 row-start-1 m-0 hidden font-semibold desk:block">
          {title.titleStart} <span className="font-medium">{word}</span>
          {title.titleComma} <em className="text-green block font-regular not-italic">{title.titleEnd}</em>
        </h1>
        <div className="col-start-1 row-start-2 hidden self-start desk:block">
          <p className="text-fs-page-intro mt-7">{content.contactIntro}</p>
          <p className="text-fs-note max-w-note mt-5.5">{content.privacyNote}</p>
        </div>
        <div className="col-start-2 row-span-2 row-start-1 hidden desk:block">
          <LetterForm content={content} arrow={arrow} />
        </div>
        {/* Phone */}
        <h1 className="text-fs-closing-title-phone tracking-title m-0 font-bold desk:hidden">
          {title.titleStart} {word}
          {title.titleComma} <em className="text-green block font-bold not-italic">{title.titleEnd}</em>
        </h1>
        <p className="text-fs-closing-text-phone mt-4 desk:hidden">{content.contactIntro}</p>
        <div className="desk:hidden">
          <PhoneQuoteForm content={content} arrow={arrow} />
        </div>
        <p hidden className="text-fs-thanks">
          {content.sentMessage.start} <em>{content.sentMessage.end}</em>
        </p>
        <SiteFooter content={footer} phoneVariant="inner" className="desk:mt-18" />
      </OpeningPanel>
    </section>
  );
}
