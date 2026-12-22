import { ContactPanel } from "@/components/layout/contact/ContactPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import * as contact from "@/config/content/contact";
import { arrow, closingPanel, footerContent, mainId, rotatingWords, routes } from "@/config/content/site";

export const metadata = contact.contactMetadata;

export default function ContactPage() {
  return (
    <>
      <SiteHeader current={routes.contact} />
      <main id={mainId}>
        <ContactPanel content={contact} title={closingPanel} words={rotatingWords} footer={footerContent} arrow={arrow} />
      </main>
    </>
  );
}
