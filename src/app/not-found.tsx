import { NotFoundPanel } from "@/components/layout/site/NotFoundPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import { notFound, notFoundMetadata } from "@/config/content/not-found";
import { arrow, footerContent, mainId } from "@/config/content/site";

export const metadata = notFoundMetadata;

export default function NotFound() {
  return (
    <>
      <SiteHeader annex />
      <main id={mainId}>
        <NotFoundPanel content={notFound} footer={footerContent} arrow={arrow} />
      </main>
    </>
  );
}
