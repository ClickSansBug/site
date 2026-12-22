import { OpeningPanel } from "@/components/ui/OpeningPanel";

import { SiteFooter, type SiteFooterContent } from "./SiteFooter";

/** The footer alone in its black panel, without the contact block (legal notice: an-pied). */
export function FooterPanel({ footer }: { footer: SiteFooterContent }) {
  return (
    <section className="p-0">
      <OpeningPanel className="bg-night text-cream rounded-panel mx-2.5 mb-2.5 px-5 pt-2 pb-10 desk:mx-6 desk:mb-6 desk:px-page desk:pb-9">
        <SiteFooter content={footer} phoneVariant="annex" className="desk:mt-0" />
      </OpeningPanel>
    </section>
  );
}
