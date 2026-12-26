// Validates the environment variables when the config is loaded (dev and
// build): the build fails if one is missing (architecture.md › Validation).
import "./src/config/env";

import type { NextConfig } from "next";

// Security headers (architecture.md › Monitoring et sécurité). No strict CSP.
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // SAMEORIGIN keeps the demos (same domain) usable in iframes.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  // Demos in public/demos/ use relative paths and must be served at /demos/{id}/
  // (with a trailing slash). Trailing slashes are therefore handled manually below.
  skipTrailingSlashRedirect: true,
  // Without these two options, `next dev` writes AGENTS.md at the project root,
  // which the project structure forbids (project-init structure.md, rule 9).
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Former site addresses (301).
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/tarifs.html", destination: "/tarifs", statusCode: 301 },
      {
        source: "/processus",
        destination: "/comment-ca-marche",
        statusCode: 301,
      },
      {
        source: "/processus.html",
        destination: "/comment-ca-marche",
        statusCode: 301,
      },
      {
        source: "/faq.html",
        destination: "/questions-frequentes",
        statusCode: 301,
      },
      { source: "/contact.html", destination: "/contact", statusCode: 301 },
      {
        source: "/mentions-legales.html",
        destination: "/mentions-legales",
        statusCode: 301,
      },
      { source: "/tel", destination: "/", statusCode: 301 },
      { source: "/tel/:path+", destination: "/:path+", statusCode: 301 },
      // English route folders → French public URLs.
      { source: "/pricing", destination: "/tarifs", permanent: true },
      { source: "/examples", destination: "/exemples", permanent: true },
      {
        source: "/how-it-works",
        destination: "/comment-ca-marche",
        permanent: true,
      },
      {
        source: "/legal-notice",
        destination: "/mentions-legales",
        permanent: true,
      },
      // Also a former site address (301).
      { source: "/faq", destination: "/questions-frequentes", statusCode: 301 },
      // Demos: always with a trailing slash. The lookahead stops the rule
      // from also matching "/demos/{id}/", which would loop.
      {
        source: "/demos/:id([^/.]+(?!/))",
        destination: "/demos/:id/",
        permanent: true,
      },
      // Everywhere else: no trailing slash.
      {
        source: "/:path((?!demos/).+)/",
        destination: "/:path",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/tarifs", destination: "/pricing" },
      { source: "/exemples", destination: "/examples" },
      { source: "/comment-ca-marche", destination: "/how-it-works" },
      { source: "/questions-frequentes", destination: "/faq" },
      { source: "/mentions-legales", destination: "/legal-notice" },
      { source: "/demos/:id/", destination: "/demos/:id/index.html" },
      {
        source: "/demos/terral/mentions-legales",
        destination: "/demos/terral/mentions-legales.html",
      },
    ];
  },
};

export default nextConfig;
