import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { UMAMI_DOMAINS, UMAMI_SCRIPT_URL } from "@/config/analytics";
import { siteMetadata } from "@/config/content/site-metadata";
import { env } from "@/config/env";
import { fontVariables } from "@/styles/fonts";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs: the send buttons of the quote form show only then. */}
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js")',
          }}
        />
        {/* Umami Cloud, without cookie: only when the website id is set (Netlify production). */}
        {env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <script
            defer
            src={UMAMI_SCRIPT_URL}
            data-website-id={env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            data-domains={UMAMI_DOMAINS}
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
