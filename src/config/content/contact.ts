import type { Metadata } from "next";

import { contactEmail, routes } from "./site";
import { pageMetadata } from "./site-metadata";

// Contact page: texts of design.zip (contact/index.html and tel/contact/index.html),
// with the prices of the phone buttons of clarifications.md (« Écarts de texte »).
// Field names and values: doc/backend-report.md › backend-manifest › sendQuoteRequest.

const title = "Demander un devis pour votre site internet · Clicksansbug";
const description =
  "Racontez-nous votre projet, nous vous recontactons pour en parler. Sans engagement. Clicksansbug, canton de Vaud.";

export const contactMetadata: Metadata = pageMetadata(
  title,
  description,
  routes.contact,
);

export const contactIntro =
  "Décrivez votre projet, nous vous recontactons pour en parler.";
export const privacyNote =
  "Vos informations servent uniquement à répondre à votre demande.";

/** The four formula choices; `value` is the value of the `formule` field (FORMULA_VALUES). */
export const formulaChoices = [
  {
    value: "une-page",
    letter: "une page",
    phone: "Une page",
    phonePrice: "dès 500 francs",
  },
  {
    value: "cinq-pages",
    letter: "cinq pages",
    phone: "Cinq pages",
    phonePrice: "dès 1'500 francs",
  },
  {
    value: "une-boutique",
    letter: "une boutique",
    phone: "Une boutique",
    phonePrice: "dès 3'500 francs",
  },
  {
    value: "je-ne-sais-pas",
    letter: "je ne sais pas encore",
    phone: "Je ne sais pas encore",
    phonePrice: "",
  },
];
export const defaultFormula = "je-ne-sais-pas";
/**
 * Choice selected in the letter on arrival from the pricing ticket, from the
 * ticket's formula (pages-ordi-v7.js: trouve, presenter, vendre → the first three choices).
 */
export const ticketFormulaChoice: Record<string, string> = {
  trouve: "une-page",
  presenter: "cinq-pages",
  vendre: "une-boutique",
};

/** The letter of the computer page. Each blank: input name, visible caption, accessible name, initial size. */
export const letter = {
  hello: "Bonjour Adrien et Ralph,",
  nameStart: "Je m'appelle",
  name: {
    field: "nom",
    caption: "votre nom",
    label: "Votre nom",
    size: 9,
    autoComplete: "name",
  },
  businessStart: ", et je m'occupe de",
  business: {
    field: "ent",
    caption: "votre entreprise ou votre activité",
    label: "Votre entreprise ou votre activité",
    size: 14,
    autoComplete: "organization",
  },
  businessEnd: ".",
  needStart: "Il me faudrait",
  needComma: ",",
  needEnd: ".",
  projectIntro: "Voici mon projet en quelques mots.",
  projectLabel: "Votre projet",
  replyStart: "Vous pouvez me répondre à",
  email: {
    field: "email",
    caption: "votre email",
    label: "Votre email",
    size: 16,
    autoComplete: "email",
  },
  replyComma: ",",
  callStart: "ou m'appeler au",
  phone: {
    field: "tel",
    caption: "facultatif",
    label: "Votre téléphone, facultatif",
    size: 11,
    autoComplete: "tel",
  },
  callEnd: ".",
  signOff: "À bientôt,",
  send: "Envoyer la lettre",
};

/** The phone form. */
export const phoneForm = {
  choiceLegend: "Ce qu'il vous faut",
  fields: [
    {
      field: "nom",
      label: "Votre nom",
      hint: "",
      type: "text",
      autoComplete: "name",
      required: true,
    },
    {
      field: "ent",
      label: "Votre entreprise",
      hint: "",
      type: "text",
      autoComplete: "organization",
      required: false,
    },
    {
      field: "email",
      label: "Votre email",
      hint: "",
      type: "email",
      autoComplete: "email",
      required: true,
    },
    {
      field: "tel",
      label: "Votre téléphone",
      hint: "facultatif",
      type: "tel",
      autoComplete: "tel",
      required: false,
    },
  ],
  project: {
    field: "projet",
    label: "Votre projet",
    hint: "votre activité et ce que vous attendez du site",
    rows: 4,
  },
  send: "Envoyer",
};

/** Estimate printed in the letter on arrival from the pricing ticket (computer only). */
export const estimateCoupon = {
  title: "Mon estimation faite sur votre page Tarifs",
  total: "Total estimé",
  subscription: "Abonnement",
  change: "Changer l'estimation",
  /** « Changer l'estimation » goes back to /tarifs#formule-{f} (clarifications.md › Estimation du ticket). */
  changeHref: routes.pricing,
};

export const sentMessage = {
  start: "Merci, votre message est parti.",
  end: "Nous vous recontactons rapidement.",
};
export const sending = "Envoi en cours…";
/** Computer: the thanks message shows once the letter has folded and left (pages-ordi-v7.js, 2.4 s). */
export const sentDelayMs = 2400;

/** Shown instead of the send button without JavaScript (clarifications.md › Sans JavaScript). */
export const noScript = {
  start: "Pour envoyer ce formulaire, activez JavaScript, ou écrivez-nous à ",
  email: { label: contactEmail, href: `mailto:${contactEmail}` },
  end: ".",
};

/** All the content of the page as one plain object, passed to its (client) components. */
export const contactContent = {
  contactIntro,
  privacyNote,
  formulaChoices,
  defaultFormula,
  ticketFormulaChoice,
  letter,
  phoneForm,
  estimateCoupon,
  sentMessage,
  sending,
  sentDelayMs,
  noScript,
};
