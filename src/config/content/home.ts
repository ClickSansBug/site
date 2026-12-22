import type { Metadata } from "next";

import type { HeroEngineContent } from "@/components/layout/home/hero-engine";

import { contactEmail, instagramUrl, routes, siteUrl } from "./site";
import { pageMetadata } from "./site-metadata";

// Home page: texts of design.zip (index.html and tel/index.html), word for word.
// Title and description: clarifications.md › SEO.

const title = "Création de site internet à Lausanne et Vaud · Clicksansbug";
const description =
  "Création de sites internet pour commerces et indépendants à Lausanne et dans le canton de Vaud. Dès 500 CHF, en ligne en 2 à 3 semaines, maintenance en option.";

export const homeMetadata: Metadata = pageMetadata(title, description, routes.home);

/** Structured data `ProfessionalService` (clarifications.md › SEO). */
export const homeStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Clicksansbug",
  url: siteUrl,
  email: contactEmail,
  sameAs: [instagramUrl],
  logo: `${siteUrl}/apple-icon.png`,
  description,
  address: { "@type": "PostalAddress", addressRegion: "Vaud", addressCountry: "CH" },
  areaServed: ["Lausanne", "Morges", "Renens", "Pully", "Vevey", "Montreux", "Nyon", "Yverdon-les-Bains", "Genève"].map(
    (name) => ({ "@type": "City", name }),
  ),
};

export const homeHero = {
  titleStart: "On construit le site",
  titleLine2Start: "de votre",
  titleEnd: ".",
  promise: {
    fromStart: "Dès ",
    price: "500",
    fromEnd: " francs",
    separator: ", ",
    delayStart: "en ligne en ",
    delay: "2 à 3",
    delayEnd: " semaines",
    end: ".",
  },
  rest: " Vous n'avez rien de technique à faire.",
  cta: { label: "Demander un devis", href: routes.contact },
  priceCount: { to: 500, durationMs: 1200, delayMs: 500 },
};

/** The fictitious sites built by the animated screen (hero-anim-v6.js). */
export const heroScene: HeroEngineContent = {
  publish: "Mettre en ligne",
  published: "En ligne",
  addressPrefix: "votre-",
  addressSuffix: ".ch",
  darkTextTint: "#5F9C6A",
  sites: [
    {
      name: "Café du Lac",
      url: "cafe",
      font: "f-cormorant",
      otherFont: "f-anton",
      tints: ["#5F9C6A", "#7a4f2e", "#b5532f"],
      line: "Ouvert du mardi au dimanche",
      text: "Un café de quartier au bord du lac, torréfié sur place.",
      action: "Réserver une table",
      tabs: ["La carte", "Le lieu", "Contact"],
      block: {
        title: "Horaires",
        rows: [
          ["Mardi au vendredi", "7 h à 18 h"],
          ["Samedi", "8 h à 18 h"],
          ["Dimanche", "8 h à 14 h"],
        ],
        address: "Quai du Lac 4, Vevey",
      },
      notification: ["Nouvelle réservation", "Table pour 4, samedi à 12 h 30"],
    },
    {
      name: "Cabinet Morel",
      url: "cabinet",
      font: "f-jost",
      otherFont: "f-cormorant",
      tints: ["#2f5170", "#4f7f5a", "#4a3f6b"],
      line: "Sur rendez-vous, à Lausanne",
      text: "Ostéopathie et massages, pour adultes et enfants.",
      action: "Prendre rendez-vous",
      tabs: ["Les soins", "Tarifs", "Contact"],
      block: {
        title: "Consultations",
        rows: [
          ["Lundi au jeudi", "8 h à 19 h"],
          ["Vendredi", "8 h à 16 h"],
          ["Samedi", "sur demande"],
        ],
        address: "Avenue de la Gare 12, Lausanne",
      },
      notification: ["Nouveau rendez-vous", "Ostéopathie, jeudi à 9 h"],
    },
    {
      name: "Atelier Brun",
      url: "atelier",
      font: "f-archivo",
      otherFont: "f-jost",
      tints: ["#9a3f28", "#2e4a3a", "#8a6a1f"],
      line: "Céramique faite à la main",
      text: "Des pièces tournées une à une, et des cours le samedi.",
      action: "Réserver un cours",
      tabs: ["Créations", "Cours", "Contact"],
      block: {
        title: "Les cours",
        rows: [
          ["Samedi matin", "9 h à 12 h"],
          ["Samedi après-midi", "13 h à 16 h"],
          ["Mercredi soir", "18 h à 21 h"],
        ],
        address: "Rue des Potiers 3, Nyon",
      },
      notification: ["Nouvelle inscription", "Cours d'essai, samedi à 10 h"],
    },
    {
      name: "Salon Iris",
      url: "salon",
      font: "f-anton",
      otherFont: "f-archivo",
      tints: ["#6a3f78", "#a8405a", "#24434f"],
      line: "Coiffure, du lundi au samedi",
      text: "Coupe, couleur et soins, avec ou sans rendez-vous.",
      action: "Prendre rendez-vous",
      tabs: ["Prestations", "Équipe", "Contact"],
      block: {
        title: "Horaires",
        rows: [
          ["Lundi au vendredi", "9 h à 18 h 30"],
          ["Samedi", "8 h à 16 h"],
          ["Dimanche", "fermé"],
        ],
        address: "Place du Marché 8, Morges",
      },
      notification: ["Nouveau rendez-vous", "Coupe et couleur, vendredi à 14 h"],
    },
  ],
};

export const homeOffers = {
  titleStart: "Quel site",
  titleEnd: "vous faut-il\u00a0?",
  from: "dès ",
  detail: "Voir le détail",
  rows: [
    {
      id: "trouve",
      price: "500",
      name: "Exister en ligne",
      scope: "une page",
      text: "Votre activité et vos coordonnées sur une page. En ligne en 2 à 3 semaines.",
      href: `${routes.pricing}#formule-trouve`,
    },
    {
      id: "presenter",
      price: "1'500",
      name: "Vous présenter",
      scope: "cinq pages",
      text: "Tout ce que vous faites, sur cinq pages. En ligne en 4 à 6 semaines.",
      href: `${routes.pricing}#formule-presenter`,
    },
    {
      id: "vendre",
      price: "3'500",
      name: "Vendre en ligne",
      scope: "une boutique",
      text: "Une boutique pour vendre en ligne. Prête en 6 à 10 semaines.",
      href: `${routes.pricing}#formule-vendre`,
    },
  ],
  /** Row open at arrival (the recommended one). */
  openRow: "presenter",
  guaranteeStrong: "Le site vous appartient.",
  guarantee: " Notre code est garanti 12 mois, les retouches sont offertes pendant 10 jours.",
  allPrices: { label: "Voir tous les tarifs", href: routes.pricing },
};

export const homeExamples = {
  eyebrow: "Exemples",
  titleStart: "Ce qu'on sait",
  titleEnd: "faire.",
  phoneLede: "Chacun part d'une page blanche\u00a0: sa typographie, ses couleurs, son idée.",
  projects: [
    {
      id: "terral",
      name: "Terral",
      tag: "Client",
      what: "Cabinet de bien-être",
      idea: "Trois carrés se tracent lentement autour du bol, au rythme d'une respiration.",
      alt: "Accueil du site Terral",
    },
    {
      id: "aubier",
      name: "Aubier architectes",
      tag: "Concept",
      what: "Bureau d'architecture",
      idea: "La façade se dessine à la règle, puis la photo se construit case par case.",
      alt: "Accueil du concept Aubier architectes",
    },
    {
      id: "allez-hop",
      name: "Allez Hop\u00a0!",
      tag: "Concept",
      what: "Café et tartines",
      idea: "Une affiche qui crie\u00a0: des mots géants qui sautent toutes les deux secondes.",
      alt: "Accueil du concept Allez Hop\u00a0!",
    },
    {
      id: "insouciance",
      name: "Insouciance",
      tag: "Concept",
      what: "Glacier sur le quai",
      idea: "Un nom géant, une carte imprimée dessinée au trait, et un triporteur qui roule quand on fait défiler.",
      alt: "Accueil du concept Insouciance",
    },
  ],
  examplesHref: routes.examples,
  tryLive: "Les essayer en direct",
  rotationMs: 3800,
};

export const homeDuo = {
  titleStart: "Deux personnes,",
  titleEnd: "deux entrepreneurs.",
  people: [
    { bust: "a", name: "Adrien" },
    { bust: "r", name: "Ralph" },
  ] as const,
  afterTitle: "Et après, on s'occupe de tout.",
  afterText:
    "Après la mise en ligne, nous assurons les mises à jour et les sauvegardes. Sans engagement, et le site reste à vous.",
  subscription: { label: "Voir l'abonnement", href: `${routes.pricing}#maintenance` },
};

export const homeProcess = {
  titleStart: "Comment",
  titleEnd: "ça marche.",
  steps: [
    { link: "vous", number: "1", title: "Vous nous envoyez vos textes et vos photos.", text: "C'est tout ce qu'on vous demande." },
    { link: "nous", number: "2", title: "Nous faisons tout le reste.", text: "Le design, la mise en page et le code." },
    { link: "ligne", number: "3", title: "Votre site est en ligne en 2 à 3 semaines.", text: "Et il vous appartient." },
  ],
  details: { label: "Les étapes en détail", href: routes.howItWorks },
  scene: {
    address: "votre-site.ch",
    live: "En ligne",
    labels: [
      { who: "Nous", what: "La mise en ligne" },
      { who: "Nous", what: "Le code" },
      { who: "Nous", what: "La mise en page" },
      { who: "Nous", what: "Le design" },
      { who: "Vous", what: "Vos textes et vos photos", you: true },
    ],
  },
};
