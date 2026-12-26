import { HowItWorksDesktop } from "@/components/layout/how-it-works/HowItWorksDesktop";
import { HowItWorksPhone } from "@/components/layout/how-it-works/HowItWorksPhone";
import { ClosingPanel } from "@/components/layout/site/ClosingPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import { howItWorksContent, howItWorksMetadata } from "@/config/content/how-it-works";
import { arrow, closingPanel, footerContent, mainId, rotatingWords, routes } from "@/config/content/site";

export const metadata = howItWorksMetadata;

export default function HowItWorksPage() {
  return (
    <>
      <SiteHeader current={routes.howItWorks} />
      <main id={mainId}>
        <HowItWorksDesktop content={howItWorksContent} arrow={arrow} />
        <HowItWorksPhone content={howItWorksContent} arrow={arrow} />
      </main>
      <ClosingPanel content={closingPanel} words={rotatingWords} footer={footerContent} arrow={arrow} variant="inner" />
    </>
  );
}
