import type { MetadataRoute } from "next";

import { robotsRules } from "@/config/content/seo";
import { env } from "@/config/env";

// Netlify sets CONTEXT at build time: "production" only in production
// (clarifications.md, FI Q5; backend-report.md › Variables d'environnement).
export default function robots(): MetadataRoute.Robots {
  if (env.CONTEXT === robotsRules.productionContext) {
    return {
      rules: { userAgent: "*", allow: "/", disallow: robotsRules.disallowInProduction },
      sitemap: robotsRules.sitemap,
    };
  }
  return { rules: { userAgent: "*", disallow: "/" } };
}
