import { ExamplesDesktop } from "@/components/layout/examples/ExamplesDesktop";
import { ExamplesPhone } from "@/components/layout/examples/ExamplesPhone";
import { ClosingPanel } from "@/components/layout/site/ClosingPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import * as examples from "@/config/content/examples";
import { arrow, closingPanel, footerContent, mainId, rotatingWords, routes } from "@/config/content/site";

export const metadata = examples.examplesMetadata;

export default function ExamplesPage() {
  return (
    <>
      <SiteHeader current={routes.examples} />
      <main id={mainId}>
        <ExamplesDesktop content={examples} />
        <ExamplesPhone content={examples} />
      </main>
      <ClosingPanel
        content={closingPanel}
        words={rotatingWords}
        footer={footerContent}
        arrow={arrow}
        variant="inner"
        phone={{ title: examples.examplesPhoneClosing }}
      />
    </>
  );
}
