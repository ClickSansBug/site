import type { Metadata } from "next";

import { routes } from "./site";
import { pageMetadata } from "./site-metadata";

// Questions fréquentes: texts of design.zip (questions-frequentes/index.html and
// tel/questions-frequentes/index.html). Phone answers are signed like on the
// computer (clarifications.md › « Écarts de texte »).

const title = "Questions sur la création d'un site internet · Clicksansbug";
const description =
  "Vos questions sur nos sites web : contenu, hébergement, paiement, modifications, et ce qui se passe après la livraison.";

export const faqMetadata: Metadata = pageMetadata(title, description, routes.faq);

export const faqTitle = { start: "Questions", end: "fréquentes." };

export const people = { a: "Adrien", r: "Ralph" } as const;

export const questions: { question: string; answer: string; by: keyof typeof people }[] = [
  {
    by: "a",
    question: "C'est quoi, une page de présentation\u00a0?",
    answer:
      "Une seule page qui présente votre activité et dit comment vous joindre, avec un formulaire de contact. C'est la formule Exister en ligne, à 500 francs.",
  },
  {
    by: "r",
    question: "Je n'ai ni textes ni photos.",
    answer:
      "Nous rédigeons vos textes pour 100 francs par page. Si vous avez déjà des textes à retravailler, c'est 50 francs par page. Pour les photos, nous pouvons vous aider ou venir les prendre sur place. Nous en parlons ensemble, et le prix est fixé sur devis.",
  },
  {
    by: "a",
    question: "Qui met mon site en ligne\u00a0?",
    answer:
      "Avec un abonnement, dès 19 francs par mois, nous mettons votre site en ligne et nous nous en occupons. Sans abonnement, nous vous remettons tout, le code et le site, et vous choisissez votre hébergeur. Les frais d'hébergement et de nom de domaine sont écrits sur le devis, avant de commencer. Dans les deux cas, le site vous appartient.",
  },
  {
    by: "r",
    question: "Vous travaillez dans toute la Suisse\u00a0?",
    answer: "Oui, en Suisse romande et alémanique. Tout se fait à distance, par appel vidéo et lien de prévisualisation.",
  },
  {
    by: "a",
    question: "Comment se passe le paiement\u00a0?",
    answer:
      "30 % d'acompte à la commande, 70 % à la livraison. Le prix du devis est le prix final. Nos prix sont nets, la taxe sur la valeur ajoutée ne s'applique pas.",
  },
  {
    by: "r",
    question: "Et pour modifier mon site après\u00a0?",
    answer:
      "Les 10 premiers jours après la mise en ligne, les retouches sont offertes. Un problème venant de notre code reste corrigé sans frais pendant 12 mois. Pour le reste, l'abonnement à 39 francs comprend deux petites modifications par mois. Sinon, une petite modification coûte 50 francs, une moyenne 150 francs.",
  },
  {
    by: "a",
    question: "Comment on commence\u00a0?",
    answer: "Vous nous écrivez par le formulaire ou par email, puis nous vous appelons pour faire connaissance.",
  },
  {
    by: "r",
    question: "Les maquettes sont-elles payantes\u00a0?",
    answer: "Non, elles sont offertes. Vous signez seulement si une direction vous plaît.",
  },
];

/** The chat panel of the computer page. */
export const chat = {
  team: "Adrien et Ralph",
  status: "vous répondent ici",
  greeting: { by: "a" as const, text: "Bonjour. Choisissez une question à gauche, nous vous répondons ici." },
  footer: "Votre question n'est pas dans la liste\u00a0?",
  write: { label: "Écrivez-nous", href: routes.contact },
};

/** Phone page: the closing panel speaks about questions (tel/questions-frequentes/index.html). */
export const faqPhoneClosing = {
  title: { start: "Votre question", end: "n'est pas ici\u00a0?" },
  text: "Écrivez-nous, nous vous répondons.",
  button: { label: "Nous écrire", href: routes.contact },
};

/** Structured data `FAQPage` (clarifications.md › SEO). */
export const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: { "@type": "Answer", text: q.answer },
  })),
};

/** All the content of the page as one plain object, passed to its (client) components. */
export const faqContent = {
  faqTitle,
  people,
  questions,
  chat,
  faqPhoneClosing,
  faqStructuredData,
};
