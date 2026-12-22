import type { Metadata } from "next";

import { ogImage } from "./og";
import { siteUrl } from "./site";

const sharedOpenGraph = { type: "website", locale: "fr_CH", siteName: "Clicksansbug" } as const;

/** Defaults shared by every page (clarifications.md › SEO). */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: sharedOpenGraph,
};

/**
 * Title, description, canonical and Open Graph of a page, with the sharing image
 * generated in code (src/app/opengraph-image.tsx), the same for the whole site.
 */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: ogImage.alt }],
    },
  };
}
