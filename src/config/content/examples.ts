import type { Metadata } from "next";

import { routes } from "./site";
import { pageMetadata } from "./site-metadata";

// Examples page: texts of design.zip (exemples/index.html and tel/exemples/index.html),
// with the title and the Terral wording of clarifications.md (« Écarts de texte »).

const title = "Exemples de sites internet réalisés · Clicksansbug";
const description =
  "Un site réalisé pour un cabinet de bien-être et trois concepts imaginés par nous, à essayer en direct. Création de sites internet à Lausanne et dans le canton de Vaud.";

export const examplesMetadata: Metadata = pageMetadata(title, description, routes.examples);

export const examplesTitle = { start: "Ce qu'on sait", end: "faire." };
export const examplesIntro =
  "Un site réalisé pour un client et trois imaginés par nous. Chacun est parti d'une page blanche.";
export const namesLabel = "Aller à un exemple";
export const tabsMore = "Voir les autres sites";
export const scrollHint = "Faites défiler dans les deux écrans : ce sont les sites eux-mêmes, pas des images.";
export const fontSample = "Aa";
export const factLabels = { font: "Police", colours: "Couleurs", weight: "Poids sur téléphone", weightPhone: "Poids" };

/**
 * The four sites. `fontClass` is the typeface of the site's name, `swatches`
 * its three colours (tokens), `demo` the address of the demo served by the site.
 */
export const projects = [
  {
    id: "terral",
    aaClass: "font-demo-cormorant font-medium",
    name: "Terral",
    trade: "Cabinet de bien-être",
    status: "Site réalisé pour un client.",
    client: true,
    text: "Un site d'une seule page pour un cabinet de bien-être, pensé d'abord pour le téléphone.",
    more: "Des tons de terre et une typographie fine, pour que le calme du cabinet se ressente dès le premier écran.",
    fonts: "Cormorant et Jost",
    fontClass: "font-demo-cormorant font-medium",
    tabFontClass: "font-demo-cormorant font-medium text-fs-tab-terral",
    swatches: ["bg-terral-1", "bg-terral-2", "bg-terral-3"],
    weight: "1,2 Mo",
    demo: "/demos/terral/",
    desktopFrameTitle: "Le site Terral sur un ordinateur",
    phoneFrameTitle: "Le site Terral sur un téléphone",
    phoneShot: "/images/examples/terral-tel.webp",
  },
  {
    id: "aubier",
    aaClass: "font-demo-instrument font-semibold",
    name: "Aubier architectes",
    trade: "Bureau d'architectes",
    status: "Projet conceptuel imaginé par Clicksansbug.",
    client: false,
    text: "Le site d'un bureau d'architectes, avec quarante projets rangés comme dans un tiroir à plans.",
    more: "On a repris les codes d'une planche d'architecte, axes, cotes et traits à la règle, parce que c'est leur langue.",
    fonts: "Instrument Sans",
    fontClass: "font-demo-instrument font-semibold tracking-demo-instrument",
    tabFontClass: "font-demo-instrument font-semibold tracking-demo-instrument",
    swatches: ["bg-aubier-1", "bg-aubier-2", "bg-aubier-3"],
    weight: "730 Ko",
    demo: "/demos/aubier/",
    desktopFrameTitle: "Le site Aubier architectes sur un ordinateur",
    phoneFrameTitle: "Le site Aubier architectes sur un téléphone",
    phoneShot: "/images/examples/aubier-tel.webp",
  },
  {
    id: "allez-hop",
    aaClass: "font-demo-anton font-bold uppercase",
    name: "Allez Hop\u00a0!",
    trade: "Café à tartines",
    status: "Projet conceptuel imaginé par Clicksansbug.",
    client: false,
    text: "Un café à tartines avec deux adresses, et des horaires qui disent en direct s'il est ouvert.",
    more: "Du jaune, du rouge et des mots géants, comme une affiche de rue.",
    fonts: "Anton et Archivo",
    fontClass: "font-demo-anton font-regular uppercase",
    tabFontClass: "font-demo-anton font-regular uppercase",
    swatches: ["bg-allez-hop-1", "bg-allez-hop-2", "bg-allez-hop-3"],
    weight: "340 Ko",
    demo: "/demos/allez-hop/",
    desktopFrameTitle: "Le site Allez Hop\u00a0! sur un ordinateur",
    phoneFrameTitle: "Le site Allez Hop\u00a0! sur un téléphone",
    phoneShot: "/images/examples/allez-hop-tel.webp",
  },
  {
    id: "insouciance",
    aaClass: "font-demo-bricolage font-black tracking-demo-bricolage opsz-96",
    name: "Insouciance",
    trade: "Glacier",
    status: "Projet conceptuel imaginé par Clicksansbug.",
    client: false,
    text: "Un glacier sur le quai, avec sa carte et son triporteur qu'on réserve pour les fêtes.",
    more: "Une carte imprimée dessinée au trait et des tons cerise et pistache, gourmands sans faire bonbon.",
    fonts: "Bricolage et Fraunces",
    fontClass: "font-demo-bricolage font-black tracking-demo-bricolage opsz-96",
    tabFontClass: "font-demo-bricolage font-black tracking-demo-bricolage opsz-96",
    swatches: ["bg-insouciance-1", "bg-insouciance-2", "bg-insouciance-3"],
    weight: "820 Ko",
    demo: "/demos/insouciance/",
    desktopFrameTitle: "Le site Insouciance sur un ordinateur",
    phoneFrameTitle: "Le site Insouciance sur un téléphone",
    phoneShot: "/images/examples/insouciance-tel.webp",
  },
];

/** Phone page: the closing panel has its own title (tel/exemples/index.html). */
export const examplesPhoneClosing = { start: "Le prochain,", end: "c'est le vôtre." };

/** Captions of the phone frame while the demo loads. */
export const phoneFrameLoading = "Le site en direct";

/** All the content of the page as one plain object, passed to its (client) components. */
export const examplesContent = {
  examplesTitle,
  examplesIntro,
  namesLabel,
  tabsMore,
  scrollHint,
  fontSample,
  factLabels,
  projects,
  examplesPhoneClosing,
  phoneFrameLoading,
};
