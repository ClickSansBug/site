import { routes, siteUrl } from "./site";

/** Pages of sitemap.xml: the address of each page only (clarifications.md › SEO). */
export const sitemapPaths = [
  routes.home,
  routes.pricing,
  routes.examples,
  routes.howItWorks,
  routes.faq,
  routes.contact,
  routes.legal,
];

/** robots.txt: in production everything is allowed except the demos; elsewhere everything is forbidden. */
export const robotsRules = {
  productionContext: "production",
  disallowInProduction: "/demos/",
  sitemap: `${siteUrl}/sitemap.xml`,
};

export { siteUrl };
