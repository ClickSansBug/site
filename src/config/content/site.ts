// Content shared by every page: header, phone menu, closing panel, footer.
// Texts of design.zip, word for word, with the spelling "Clicksansbug"
// (architecture.md › Graphie du nom) and the URLs without trailing slash
// (clarifications.md › Adresses).

export const siteUrl = "https://www.clicksansbug.ch";

export const contactEmail = "info@clicksansbug.ch";
export const instagramUrl = "https://www.instagram.com/clicksansbug/";

export type NavLink = { label: string; href: string };

export const routes = {
  home: "/",
  pricing: "/tarifs",
  examples: "/exemples",
  howItWorks: "/comment-ca-marche",
  faq: "/questions-frequentes",
  contact: "/contact",
  legal: "/mentions-legales",
} as const;

const pricingLink: NavLink = { label: "Tarifs", href: routes.pricing };
const examplesLink: NavLink = { label: "Exemples", href: routes.examples };
const howItWorksLink: NavLink = { label: "Comment ça marche", href: routes.howItWorks };
const faqLink: NavLink = { label: "Questions fréquentes", href: routes.faq };
/** Header only (computer menu and phone menu): "FAQ" (clarifications.md, FI modification 2026-12-26, request 6). */
const faqHeaderLink: NavLink = { label: "FAQ", href: routes.faq };
const contactLink: NavLink = { label: "Contact", href: routes.contact };

/** The logo text: CLICK, SANS (accent), BUG. */
export const logo = {
  parts: ["CLICK", "SANS", "BUG"] as const,
  href: routes.home,
};

export const arrow = "→";

export const header = {
  nav: [pricingLink, examplesLink, howItWorksLink, faqHeaderLink],
  quote: { label: "Demander un devis", href: routes.contact },
  quoteShort: { label: "Devis", href: routes.contact },
  skipLink: "Aller au contenu",
  /** Pages whose header is translucent on computer too (home page). */
  translucentOn: [routes.home] as string[],
  /** Pages without the "Devis" link on phone (only the Menu button). */
  withoutQuoteShortOn: [routes.legal] as string[],
};

export const phoneMenu = {
  open: "Menu",
  close: "Fermer",
  label: "Menu",
  links: [pricingLink, examplesLink, howItWorksLink, faqHeaderLink, contactLink],
  team: "Adrien et Ralph, canton de Vaud",
  email: { label: contactEmail, href: `mailto:${contactEmail}` },
};

/** Words of the rotating title, in the design order (y2.js), and the word read by screen readers. */
export const rotatingWords = {
  words: ["café", "cabinet", "atelier", "salon", "entreprise"],
  screenReaderWord: "entreprise",
  intervalMs: 2600,
  swapDelayMs: 260,
};

export const closingPanel = {
  titleStart: "Le site de votre",
  titleComma: ",",
  titleEnd: "on en parle ?",
  form: {
    title: "Par le formulaire",
    text: "Décrivez votre projet en quelques lignes, nous vous recontactons pour en parler.",
    phoneText: "Décrivez votre projet, nous vous recontactons pour en parler.",
    button: { label: "Demander un devis", href: routes.contact },
  },
  direct: {
    title: "Ou écrivez-nous directement",
    email: { label: contactEmail, href: `mailto:${contactEmail}` },
    instagram: { label: "clicksansbug", href: instagramUrl },
  },
  noSurprise: {
    title: "Pas de surprise",
    text: "Le prix du devis est le prix final. Et le délai de mise en ligne est annoncé avant de commencer.",
  },
};

/** Target of « Aller au contenu » on every page; distinct from the design anchors such as #contenu (FI modification 2026-12-26, 3e session, Q2). */
export const mainId = "contenu-principal";

export const footer = {
  nav: [pricingLink, examplesLink, howItWorksLink, faqLink, contactLink],
  team: "Adrien et Ralph, canton de Vaud",
  instagram: { label: "clicksansbug", href: instagramUrl, ariaLabel: "Clicksansbug sur Instagram" },
  legal: { label: "Mentions légales", href: routes.legal },
};

/** Footer content in the shape expected by the footer component. */
export const footerContent = {
  logoParts: logo.parts,
  nav: footer.nav,
  team: footer.team,
  email: { label: contactEmail, href: `mailto:${contactEmail}` },
  instagram: footer.instagram,
  legal: footer.legal,
};
