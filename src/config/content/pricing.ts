import type { Metadata } from "next";

import { routes } from "./site";
import { pageMetadata } from "./site-metadata";

// Pricing page: texts of design.zip (tarifs/index.html and tel/tarifs/index.html),
// with the corrections of clarifications.md (C4, « Écarts de texte »).

const title = "Prix d'un site internet en Suisse, dès 500 CHF · Clicksansbug";
const description =
  "Trois formules à prix fixe : Exister en ligne dès 500 CHF, Vous présenter dès 1'500 CHF, Vendre en ligne dès 3'500 CHF. Abonnement de maintenance dès 19 CHF par mois. Clicksansbug.";

export const pricingMetadata: Metadata = pageMetadata(
  title,
  description,
  routes.pricing,
);

export const pricingTitle = { start: "Trois formules,", end: "un prix clair." };
export const pricingIntro =
  "Un prix de départ, un contenu écrit, un délai annoncé.";
export const pricingFrom = "dès ";

/** What each formula includes (computer and phone lists differ in the design). */
export const formulas = [
  {
    id: "trouve",
    price: "500",
    name: "Exister en ligne",
    scope: "une page",
    detail: "une page, en ligne en 2 à 3 semaines",
    included: [
      "Une page complète, en plusieurs parties",
      "Design adapté à votre logo et à vos couleurs",
      "Affichage adapté à tous les écrans",
      "Formulaire de contact",
      "Connexion sécurisée et bandeau cookies",
      "Référencement de base et fiche Google",
      "Une série de modifications et une séance de prise en main",
      "Deux pages de plus au maximum, en option",
      "Vos 500 francs sont déduits si vous passez à une formule supérieure dans les 12 mois",
    ],
    includedPhone: [
      "Une page complète, en plusieurs parties",
      "Design adapté à votre logo et à vos couleurs",
      "Affichage adapté à tous les écrans",
      "Formulaire de contact",
      "Connexion sécurisée et bandeau cookies",
      "Référencement de base et fiche Google",
      "Une série de modifications et une séance de prise en main",
      "En ligne en 2 à 3 semaines",
      "Vos 500 francs sont déduits si vous passez à une formule supérieure dans les 12 mois",
    ],
  },
  {
    id: "presenter",
    price: "1'500",
    name: "Vous présenter",
    scope: "cinq pages",
    detail: "cinq pages, en ligne en 4 à 6 semaines",
    included: [
      "Jusqu'à cinq pages",
      "Design sur mesure, adapté à tous les écrans",
      "Formulaire de contact",
      "Connexion sécurisée et bandeau cookies",
      "Référencement de base, fiche Google et statistiques de fréquentation",
      "Vitesse d'affichage vérifiée avant la mise en ligne",
      "Deux allers-retours sur le design et une séance de prise en main",
    ],
    includedPhone: [
      "Jusqu'à cinq pages",
      "Design sur mesure, adapté à tous les écrans",
      "Formulaire de contact",
      "Connexion sécurisée et bandeau cookies",
      "Référencement de base, fiche Google et statistiques de fréquentation",
      "Vitesse d'affichage vérifiée avant la mise en ligne",
      "Deux allers-retours sur le design et une séance de prise en main",
      "En ligne en 4 à 6 semaines",
    ],
  },
  {
    id: "vendre",
    price: "3'500",
    name: "Vendre en ligne",
    scope: "une boutique",
    detail: "une boutique, en ligne en 6 à 10 semaines",
    included: [
      "Jusqu'à cinq pages et la boutique, design sur mesure",
      "Boutique en ligne, dans une langue",
      "Paiement en ligne par un prestataire externe",
      "Courriels de confirmation de commande",
      "Référencement, fiche Google et statistiques de fréquentation",
      "Deux séances de prise en main, dont une sur vos produits",
      "Deuxième langue, blog et lettre d'information en option",
    ],
    includedPhone: [
      "Jusqu'à cinq pages et la boutique, design sur mesure",
      "Boutique en ligne, dans une langue",
      "Paiement en ligne par un prestataire externe",
      "Courriels de confirmation de commande",
      "Référencement, fiche Google et statistiques de fréquentation",
      "Deux séances de prise en main, dont une sur vos produits",
      "Deuxième langue, blog et lettre d'information en option",
      "En ligne en 6 à 10 semaines",
    ],
  },
];

/** Formula selected at arrival, as in the design (the backend's DEFAULT_FORMULA). */
export const initialFormula = "presenter";
export const formulasLabel = "La formule";
/** Arrival on /tarifs#formule-…: the formula is chosen and its list is brought 400 px from the top (tarifs/index.html). */
export const formulaHashOffset = 400;

export const formulaNote =
  "Vous nous fournissez les textes et les photos. Si vous préférez, nous écrivons les textes pour vous, en option.";

export const guarantee = {
  strong: "Le site vous appartient.",
  text: " Notre code est garanti 12 mois, les retouches sont offertes pendant 10 jours.",
};

export const optionsTitle = { start: "Les options,", end: "à prix fixe." };

/** Options of the computer page (the counter of extra pages sits on the first one). */
export const options = [
  {
    id: "page",
    name: "Page supplémentaire",
    price: "250 francs, 690 les trois",
    counter: true,
  },
  { id: "redac", name: "Rédaction des textes", price: "100 francs par page" },
  { id: "blog", name: "Blog", price: "350 francs" },
  {
    id: "langue",
    name: "Langue supplémentaire",
    price: "250 francs, hors traduction",
  },
  { id: "lettre", name: "Lettre d'information", price: "250 francs" },
  { id: "resa", name: "Réservation en ligne", price: "dès 700 francs" },
  { id: "membre", name: "Espace membre", price: "dès 900 francs" },
];
export const extraPages = {
  label: "Nombre de pages",
  less: "Une page de moins",
  more: "Une page de plus",
  lessSign: "−",
  moreSign: "+",
};
/** Price shown on an option, depending on the formula (pages-ordi-v7.js). */
export const optionStates = {
  /** Blog and newsletter, not available below the 1'500 formula. */
  reserved: "avec 1'500 ou plus",
  /** Extra pages with the one-page formula (the five-page price is the option's own). */
  pageOnePageFormula: "250 francs, deux au plus",
};

export const optionsOutside =
  "Après la mise en ligne, sans abonnement, une petite modification coûte 50 francs et une moyenne 150 francs. La reprise d'un site existant se fait sur devis.";

/** Options of the phone page: a plain list. */
export const optionsPhone = [
  { name: "Page supplémentaire", price: "250 francs" },
  { name: "Rédaction des textes, par page", price: "100 francs" },
  { name: "Blog", price: "350 francs" },
  { name: "Langue supplémentaire", price: "250 francs, hors traduction" },
  { name: "Lettre d'information", price: "250 francs" },
  { name: "Réservation en ligne", price: "dès 700 francs" },
  { name: "Espace membre", price: "dès 900 francs" },
  { name: "Refonte d'un site existant", price: "sur devis" },
  { name: "Petite modification, hors abonnement", price: "50 francs" },
  { name: "Modification moyenne, hors abonnement", price: "150 francs" },
];

export const maintenanceId = "maintenance";
export const maintenanceTitle = {
  start: "Après la mise en ligne,",
  end: "deux chemins.",
};
export const maintenanceIntro =
  "Vous reprenez le code et vous gérez vous-même le domaine et l'hébergement. Ou nous gardons votre site en ligne, sur un compte à votre nom.";
export const subscriptionsLabel = "L'abonnement";
export const perMonth = "par mois";

export const subscriptions = [
  {
    id: "0",
    price: "Sans",
    name: "Aucun abonnement",
    text: "Nous vous remettons le code complet, vous choisissez votre hébergeur.",
    more: "",
    includedPhone: [] as string[],
  },
  {
    id: "19",
    price: "19.–",
    name: "Mise en ligne et sauvegardes",
    text: "Votre site gardé en ligne, surveillé et à jour.",
    more: "Mise en ligne sur un compte à votre nom, gestion du nom de domaine, chaque version du site conservée, surveillance et alerte automatique, mises à jour techniques et correction de nos erreurs.",
    includedPhone: [
      "Mise en ligne sur un compte à votre nom",
      "Gestion du nom de domaine",
      "Chaque version du site conservée",
      "Surveillance du site et alerte automatique",
      "Mises à jour techniques et correction de nos erreurs",
    ],
  },
  {
    id: "39",
    price: "39.–",
    name: "Avec deux modifications par mois",
    text: "Tout l'abonnement à 19 francs, plus vos petits changements.",
    more: "Deux petites modifications par mois. Si vous ne les utilisez pas, elles passent au mois suivant. Un texte, une photo, un horaire, un prix, un lien.",
    includedPhone: [
      "Tout l'abonnement à 19 francs",
      "Deux petites modifications par mois, reportées si vous ne les utilisez pas",
      "Un texte, une photo, un horaire, un prix, un lien",
    ],
  },
  {
    id: "79",
    price: "79.–",
    name: "Pour les boutiques",
    text: "Nous surveillons la sécurité de votre boutique.",
    more: "Tout l'abonnement à 19 francs, le suivi de sécurité de la boutique et du paiement, quatre petites modifications par mois ou une moyenne, et un point de 30 minutes chaque trimestre.",
    includedPhone: [
      "Tout l'abonnement à 19 francs",
      "Suivi de sécurité de la boutique et du paiement",
      "Quatre petites modifications par mois, ou une moyenne",
      "Un point de 30 minutes chaque trimestre",
    ],
  },
];

export const yearOffer = "Un mois offert si vous payez à l'année.";
export const conditions =
  "Sans engagement : vous arrêtez quand vous voulez, en nous prévenant pour la fin du mois suivant, avec un forfait de départ de 90 francs. Le compte d'hébergement est à votre nom et ses frais vous sont facturés directement par le prestataire, de zéro à environ 20 francs par mois. Pour une boutique, nous conseillons l'abonnement à 79 francs, qui suit la sécurité du paiement.";
export const conditionsPhone = {
  title: "Les conditions",
  text: "Sans engagement : vous arrêtez quand vous voulez, en nous prévenant pour la fin du mois suivant, avec un forfait de départ de 90 francs. L'hébergement est à votre nom et ses frais vous sont facturés directement, de zéro à environ 20 francs par mois. Pour une boutique, nous conseillons l'abonnement à 79 francs.",
};

export const rules = [
  {
    title: "Paiement en deux fois.",
    text: "30 % à la commande, 70 % à la livraison, par virement ou Twint. Seuls vos services externes s'ajoutent, comme le nom de domaine ou une adresse email, et ils sont écrits sur le devis.",
  },
  {
    title: "Garanti un an.",
    text: "Les retouches sont offertes pendant 10 jours après la mise en ligne, et un bug venant de notre code est corrigé gratuitement pendant 12 mois.",
  },
  {
    title: "Tout est à vous.",
    text: "Une fois le site payé, le site, le code et le nom de domaine vous appartiennent.",
  },
  {
    title: "Le délai part de vos contenus.",
    text: "Il commence quand nous avons reçu l'acompte, vos textes et vos photos.",
  },
];
export const rulesTitle = { start: "Pour toutes", end: "les formules." };

/** The ticket of the computer page: its texts; lines and amounts are computed by the `estimate` feature. */
export const ticket = {
  label: "Votre estimation",
  head: "Votre devis",
  logoParts: ["CLICK", "SANS", "BUG"] as const,
  title: "Votre estimation",
  datePrefix: "Le ",
  total: { label: "Total", from: "dès", suffix: ".–" },
  /** With a starting price, one line « puis 70 % »; otherwise the two amounts (pages-ordi-v7.js). */
  payments: {
    deposit: "30 % à la commande",
    balance: "70 % à la livraison",
    balanceFrom: "puis 70 %",
  },
  /** « Abonnement, {name in lower case} » « {price}.– par mois », then the yearly offer (pages-ordi-v7.js). */
  subscription: {
    prefix: "Abonnement, ",
    suffix: ".– par mois",
    yearOffer: "Un mois offert à l'année",
  },
  receipt: {
    title: "Récépissé",
    label: "Acompte à la commande, 30 %",
    note: "Payable par virement ou Twint, sous 30 jours.",
  },
  /** The total counts up to its new amount in 500 ms (pages-ordi-v7.js). */
  countMs: 500,
  smallPrint:
    "Prix nets, la taxe sur la valeur ajoutée ne s'applique pas. Vos services externes, comme le nom de domaine, s'ajoutent et sont écrits sur le devis.",
  cta: { label: "Demander ce devis", href: `${routes.contact}?depuis=ticket` },
  note: "Ceci est une estimation, le prix peut encore varier. Le nom de domaine et l'hébergement, par exemple, s'ajoutent et sont précisés dans le devis.",
};

/** All the content of the page as one plain object, passed to its (client) components. */
export const pricingContent = {
  pricingTitle,
  pricingIntro,
  pricingFrom,
  formulas,
  initialFormula,
  formulasLabel,
  formulaHashOffset,
  formulaNote,
  guarantee,
  optionsTitle,
  options,
  extraPages,
  optionStates,
  optionsOutside,
  optionsPhone,
  maintenanceId,
  maintenanceTitle,
  maintenanceIntro,
  subscriptionsLabel,
  perMonth,
  subscriptions,
  yearOffer,
  conditions,
  conditionsPhone,
  rules,
  rulesTitle,
  ticket,
};
