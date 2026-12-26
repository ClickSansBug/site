import { FaqDesktop } from "@/components/layout/faq/FaqDesktop";
import { FaqPhone } from "@/components/layout/faq/FaqPhone";
import { ClosingPanel } from "@/components/layout/site/ClosingPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import { StructuredData } from "@/components/ui/StructuredData";
import { faqContent, faqMetadata } from "@/config/content/faq";
import { arrow, closingPanel, footerContent, mainId, rotatingWords, routes } from "@/config/content/site";

export const metadata = faqMetadata;

export default function FaqPage() {
  return (
    <>
      <SiteHeader current={routes.faq} />
      <main id={mainId}>
        <FaqDesktop content={faqContent} arrow={arrow} />
        <FaqPhone content={faqContent} />
      </main>
      <ClosingPanel
        content={closingPanel}
        words={rotatingWords}
        footer={footerContent}
        arrow={arrow}
        variant="inner"
        phone={faqContent.faqPhoneClosing}
      />
      <StructuredData data={faqContent.faqStructuredData} />
    </>
  );
}
