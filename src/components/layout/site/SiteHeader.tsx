import { arrow, header, logo, mainId, phoneMenu } from "@/config/content/site";

import { Header } from "./Header";

type SiteHeaderProps = {
  /** Public URL of the current page (aria-current), if it is in the menu. */
  current?: string;
  /** Pages outside the menu (404): phone header with the Menu button only. */
  annex?: boolean;
};

/** Header of every public page, with the variant of the current page. */
export function SiteHeader({ current, annex = false }: SiteHeaderProps) {
  const page = current ?? "";
  return (
    <Header
      logo={logo}
      nav={header.nav}
      quote={header.quote}
      quoteShort={header.quoteShort}
      arrow={arrow}
      skipLink={header.skipLink}
      menu={phoneMenu}
      mainId={mainId}
      current={current}
      showQuoteShort={!annex && !header.withoutQuoteShortOn.includes(page)}
      solidOnDesktop={!header.translucentOn.includes(page)}
    />
  );
}
