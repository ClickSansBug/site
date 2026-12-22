import type { MetadataRoute } from "next";

import { sitemapPaths, siteUrl } from "@/config/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths.map((path) => ({ url: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}` }));
}
