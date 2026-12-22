import { OpeningPanel } from "@/components/ui/OpeningPanel";
import type { notFound } from "@/config/content/not-found";

import { SiteFooter, type SiteFooterContent } from "./SiteFooter";

type NotFoundPanelProps = { content: typeof notFound; footer: SiteFooterContent; arrow: string };

/** « Un bug, chez nous ? »: one black panel, a large outlined 404 behind (404.html). */
export function NotFoundPanel({ content, footer, arrow }: NotFoundPanelProps) {
  return (
    <section className="p-0">
      <OpeningPanel className="bg-night text-cream rounded-panel relative mx-2.5 mb-2.5 overflow-hidden px-5 pt-11.5 pb-10 desk:mx-6 desk:mb-6 desk:min-h-(--spacing-nf-height) desk:px-page desk:pt-24 desk:pb-9">
        <p
          aria-hidden="true"
          className="text-fs-nf-number-phone desk:text-fs-nf-number text-outline pointer-events-none m-0 mb-1.5 font-bold [--outline-width:var(--outline-width-phone)] desk:absolute desk:top-1/2 desk:right-(--spacing-nf-number-right) desk:mb-0 desk:translate-y-(--spacing-nf-number-shift) desk:[--outline-width:var(--outline-width-desk)]" /* integration-allow: outline width of the design, per layout (tokens) */
        >
          {content.number}
        </p>
        <h1 className="text-fs-nf-title-phone desk:text-fs-nf-title tracking-title-tight relative m-0 font-semibold desk:max-w-nf-title">
          {content.title.start} <em className="text-green block font-regular not-italic">{content.title.end}</em>
        </h1>
        <p className="text-fs-nf-text-phone desk:text-fs-nf-text desk:max-w-legal-intro text-cream relative mt-4.5 desk:mt-8">{content.text}</p>
        <a
          href={content.home.href}
          className="text-fs-closing-button-phone desk:text-fs-nf-button bg-green text-night rounded-button group relative mt-6.5 flex items-center justify-between px-5 py-4.5 font-semibold no-underline transition-colors duration-300 desk:mt-10 desk:inline-flex desk:gap-10 desk:hover:bg-cream"
        >
          {content.home.label}{" "}
          <span aria-hidden="true" className="block transition-transform duration-300 ease-spring desk:group-hover:translate-x-1.5">
            {arrow}
          </span>
        </a>
        <p className="text-fs-nf-links-phone desk:text-fs-nf-links desk:max-w-nf-links text-cream relative mt-5 desk:mt-7">
          {content.elsewhere}
          {content.links.map((link, index) => (
            <span key={link.href}>
              <a
                href={link.href}
                className="text-cream decoration-green desk:hover:text-green font-semibold underline decoration-2 underline-offset-5"
              >
                {link.label}
              </a>
              {index < content.links.length - 2 ? content.separator : index === content.links.length - 2 ? content.lastSeparator : content.end}
            </span>
          ))}
        </p>
        <SiteFooter content={footer} phoneVariant="annex" className="relative mt-12 desk:mt-30" />
      </OpeningPanel>
    </section>
  );
}
