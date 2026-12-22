import type { Metadata } from "next";

import { routes } from "./site";

// 404 page: text of design.zip (404.html). Title of clarifications.md › SEO, page not indexed.

export const notFoundMetadata: Metadata = {
  title: { absolute: "Page introuvable · Clicksansbug" },
  robots: { index: false, follow: true },
};

export const notFound = {
  number: "404",
  title: { start: "Un bug,", end: "chez nous\u00a0?" },
  text: "Cette page n'existe pas, ou plus. Le lien est peut-être ancien, ou une lettre s'est glissée de travers dans l'adresse.",
  home: { label: "Revenir à l'accueil", href: routes.home },
  elsewhere: "Ou allez directement à ",
  links: [
    { label: "Tarifs", href: routes.pricing },
    { label: "Exemples", href: routes.examples },
    { label: "Comment ça marche", href: routes.howItWorks },
    { label: "Questions fréquentes", href: routes.faq },
    { label: "Contact", href: routes.contact },
  ],
  separator: ", ",
  lastSeparator: " ou ",
  end: ".",
};
