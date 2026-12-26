import { PricingDesktop } from "@/components/layout/pricing/PricingDesktop";
import { PricingPhone } from "@/components/layout/pricing/PricingPhone";
import { ClosingPanel } from "@/components/layout/site/ClosingPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import { pricingContent, pricingMetadata } from "@/config/content/pricing";
import { arrow, closingPanel, footerContent, mainId, rotatingWords, routes } from "@/config/content/site";
import { formatLongDate } from "@/utils/format-date";

export const metadata = pricingMetadata;

export default function PricingPage() {
  return (
    <>
      <SiteHeader current={routes.pricing} />
      <main id={mainId}>
        <PricingDesktop content={pricingContent} arrow={arrow} today={formatLongDate(new Date())} />
        <PricingPhone content={pricingContent} />
      </main>
      <ClosingPanel content={closingPanel} words={rotatingWords} footer={footerContent} arrow={arrow} variant="inner" />
    </>
  );
}
