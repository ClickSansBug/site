import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { siteMetadata } from "@/config/content/site-metadata";
import { fontVariables } from "@/styles/fonts";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs: the send buttons of the quote form show only then. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
