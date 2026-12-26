import type { Metadata } from "next";

import { routes } from "./site";
import { pageMetadata } from "./site-metadata";

// « Comment ça marche » page: texts of design.zip (comment-ca-marche/index.html
// and tel/comment-ca-marche/index.html).

const title = "Création de votre site, étape par étape · Clicksansbug";
const description =
  "Du premier message à la mise en ligne : six étapes, rien de technique à gérer. Clicksansbug.";

export const howItWorksMetadata: Metadata = pageMetadata(title, description, routes.howItWorks);

export const howItWorksTitle = { start: "Comment", end: "ça marche." };
export const howItWorksIntro = "Du premier échange à la mise en ligne, vous n'avez rien de technique à faire.";

/** The six steps; `x` is the position of each step on the computer track (pages-ordi.js). */
export const steps = [
  { number: "1", x: 90, title: "Nous faisons connaissance.", text: "Vous nous écrivez, puis nous vous appelons." },
  {
    number: "2",
    x: 540,
    title: "Nous étudions votre projet.",
    text: "Nous parlons de ce que vous voulez montrer, de ce dont vous avez besoin et des options utiles.",
  },
  { number: "3", x: 990, title: "Vous choisissez une direction.", text: "Deux chemins possibles, qui mènent au même endroit." },
  {
    number: "4",
    x: 1680,
    title: "Vous signez.",
    text: "Le contrat et le devis à prix fixe. Vous versez 30 % d'acompte et nous commençons.",
  },
  {
    number: "5",
    x: 2130,
    title: "Nous construisons votre site.",
    text: "Nous finalisons le design avec vous, puis nous développons le site. Vous suivez l'avancement sur un lien de prévisualisation. Le délai commence à la réception de vos textes et de vos photos.",
  },
  {
    number: "6",
    x: 2580,
    title: "Votre site est en ligne.",
    text: "Vous réglez les 70 % restants à la livraison. Nous vous montrons comment le site fonctionne, et les retouches sont offertes pendant 10 jours.",
  },
];

/** The two paths of step 3, and their position on the computer track. */
export const pathsX = 1350;
export const paths = [
  { label: "Premier chemin", text: "Nous vous proposons deux ou trois maquettes." },
  { label: "Deuxième chemin", text: "Ou vous avez déjà un design en tête, et nous travaillons sur cette base." },
];

/** The small window of step 6 (decorative, hidden from screen readers). */
export const liveWindow = { prefix: "votre-", word: "cafe", suffix: ".ch", live: "En ligne" };

export const trackProgress = {
  step: "Étape {n} sur 6",
  scroll: "Faites défiler",
  quote: { label: "Demander un devis", href: routes.contact },
};

export const phoneQuote = { label: "Demander un devis", href: routes.contact };

/** All the content of the page as one plain object, passed to its (client) components. */
export const howItWorksContent = {
  howItWorksTitle,
  howItWorksIntro,
  steps,
  pathsX,
  paths,
  liveWindow,
  trackProgress,
  phoneQuote,
};
