import { Bricolage_Grotesque, Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";

// Site fonts: the woff2 files of design.zip (latin subset, as loaded by the
// design), self-hosted with next/font/local (architecture.md › Polices).
export const schibsted = localFont({
  src: [
    { path: "../../public/fonts/schibsted-grotesk-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/schibsted-grotesk-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/schibsted-grotesk-latin-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/schibsted-grotesk-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-schibsted",
  display: "swap",
  adjustFontFallback: false,
});

export const jetbrainsMono = localFont({
  src: [
    { path: "../../public/fonts/jetbrains-mono-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/jetbrains-mono-latin-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
  adjustFontFallback: false,
});

// Fonts of the animated screen at the top of the home page (hero-fonts/ of the design).
export const heroCormorant = localFont({
  src: [
    { path: "../../public/fonts/hero-cormorant.woff2", weight: "300 700", style: "normal" },
    { path: "../../public/fonts/hero-cormorant-italique.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-hero-cormorant",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const heroJost = localFont({
  src: "../../public/fonts/hero-jost.woff2",
  weight: "100 900",
  variable: "--font-hero-jost",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const heroAnton = localFont({
  src: "../../public/fonts/hero-anton.woff2",
  weight: "400",
  variable: "--font-hero-anton",
  display: "swap",
  adjustFontFallback: false,
});

export const heroArchivo = localFont({
  src: "../../public/fonts/hero-archivo.woff2",
  weight: "100 900",
  variable: "--font-hero-archivo",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

// Names of the demos on the Examples page: next/font/google, downloaded at
// build time and served by the site (architecture.md, clarifications.md).
export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-cormorant-garamond",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-instrument-sans",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const bricolageGrotesque = Bricolage_Grotesque({
  // Variable font (opsz 12 to 96): the design asks for the opsz 96 / 800 instance,
  // set with font-variation-settings where it is used.
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = [
  schibsted.variable,
  jetbrainsMono.variable,
  heroCormorant.variable,
  heroJost.variable,
  heroAnton.variable,
  heroArchivo.variable,
  cormorantGaramond.variable,
  instrumentSans.variable,
  bricolageGrotesque.variable,
].join(" ");
