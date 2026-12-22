// Sharing image, one for the whole site (clarifications.md › SEO, layout
// validated in « Réponses aux questions de frontend-integrator », Q3).
// next/og only knows inline styles: the colours repeat the design tokens.

export const ogImage = {
  alt: "Clicksansbug : on construit le site de votre entreprise, dès 500 francs.",
  logo: ["CLICK", "SANS", "BUG"] as const,
  titleStart: "On construit le site",
  titleEnd: "de votre entreprise.",
  subtitle: "Dès 500 francs, en ligne en 2 à 3 semaines.",
  colors: { background: "#141C17", text: "#f4f3ee", accent: "#5F9C6A" },
  fontFamily: "Schibsted Grotesk",
  /** Margins 80, logo 700 / 30 px, title 700 / 88 px line-height 1, subtitle 400 / 34 px, 32 px under the title. */
  metrics: { margin: 80, logoSize: 30, titleSize: 88, subtitleSize: 34, subtitleGap: 32 },
};
