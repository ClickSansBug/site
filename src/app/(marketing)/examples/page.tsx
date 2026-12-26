import { ExamplesDesktop } from "@/components/layout/examples/ExamplesDesktop";
import { ExamplesPhone } from "@/components/layout/examples/ExamplesPhone";
import { ClosingPanel } from "@/components/layout/site/ClosingPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import { examplesContent, examplesMetadata } from "@/config/content/examples";
import { arrow, closingPanel, footerContent, mainId, rotatingWords, routes } from "@/config/content/site";

export const metadata = examplesMetadata;

export default function ExamplesPage() {
  return (
    <>
      <SiteHeader current={routes.examples} />
      <main id={mainId}>
        <ExamplesDesktop content={examplesContent} />
        <ExamplesPhone content={examplesContent} />
      </main>
      <ClosingPanel
        content={closingPanel}
        words={rotatingWords}
        footer={footerContent}
        arrow={arrow}
        variant="inner"
        phone={{ title: examplesContent.examplesPhoneClosing }}
      />
    </>
  );
}
