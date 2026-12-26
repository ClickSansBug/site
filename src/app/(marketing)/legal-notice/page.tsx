import { LegalNotice } from "@/components/layout/legal/LegalNotice";
import { FooterPanel } from "@/components/layout/site/FooterPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import { legalContent, legalMetadata } from "@/config/content/legal";
import { footerContent, mainId, routes } from "@/config/content/site";

export const metadata = legalMetadata;

export default function LegalNoticePage() {
  return (
    <>
      <SiteHeader current={routes.legal} />
      <main id={mainId}>
        <LegalNotice content={legalContent} />
      </main>
      <FooterPanel footer={footerContent} />
    </>
  );
}
