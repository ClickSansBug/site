import { LegalNotice } from "@/components/layout/legal/LegalNotice";
import { FooterPanel } from "@/components/layout/site/FooterPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import * as legal from "@/config/content/legal";
import { footerContent, mainId, routes } from "@/config/content/site";

export const metadata = legal.legalMetadata;

export default function LegalNoticePage() {
  return (
    <>
      <SiteHeader current={routes.legal} />
      <main id={mainId}>
        <LegalNotice content={legal} />
      </main>
      <FooterPanel footer={footerContent} />
    </>
  );
}
