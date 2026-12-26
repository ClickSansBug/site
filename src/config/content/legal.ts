import type { Metadata } from "next";

import { contactEmail, routes } from "./site";
import { pageMetadata } from "./site-metadata";

// Legal notice: text of design.zip (mentions-legales/index.html) word for word,
// « Clicksansbug » spelling, and the corrected paragraphs of section 4 validated
// word for word in clarifications.md › Légal.

const title = "Mentions légales · Clicksansbug";
const description =
  "Mentions légales de Clicksansbug : éditeur du site, propriété intellectuelle, protection des données et droit applicable.";

export const legalMetadata: Metadata = pageMetadata(title, description, routes.legal);

export const legalTitle = { start: "Qui est derrière", end: "ce site." };
export const legalIntro =
  "Tout est dit en une page, y compris ce que devient la moindre donnée. Pas de renvoi, pas de petits caractères.";
export const summaryLabel = "Sommaire";

/** Contact card of the publisher (section 1). */
export const publisherCard = {
  name: "Adrien Redolat",
  lines: ["exerçant sous l'enseigne Clicksansbug", "Chemin des Grands Champs 4", "1092 Belmont-sur-Lausanne, Suisse"],
  email: { label: contactEmail, href: `mailto:${contactEmail}` },
  phone: { label: "+41 79 534 92 98", href: "tel:+41795349298" },
};

export type LegalBlock =
  | { type: "subtitle"; text: string }
  | { type: "text"; text: string }
  | { type: "labeled"; label: string; text: string }
  | { type: "card" };

export const legalSections: { id: string; number: string; title: string; blocks: LegalBlock[] }[] = [
  {
    "id": "editeur",
    "number": "1",
    "title": "Éditeur du site",
    "blocks": [
      {
        "type": "subtitle",
        "text": "Éditeur et responsable de la publication"
      },
      {
        "type": "card"
      },
      {
        "type": "labeled",
        "label": "Forme juridique :",
        "text": " raison individuelle, non inscrite au registre du commerce. Clicksansbug est une enseigne commerciale et non une société anonyme ou à responsabilité limitée."
      },
      {
        "type": "labeled",
        "label": "Taxe sur la valeur ajoutée :",
        "text": " Clicksansbug n'est actuellement pas assujettie à la taxe sur la valeur ajoutée, son chiffre d'affaires déterminant étant inférieur au seuil légal de 100 000 francs."
      }
    ]
  },
  {
    "id": "contenu",
    "number": "2",
    "title": "Contenu du site",
    "blocks": [
      {
        "type": "text",
        "text": "Les informations publiées sur ce site sont données à titre indicatif et peuvent être modifiées à tout moment."
      },
      {
        "type": "text",
        "text": "Les prix affichés correspondent aux offres en vigueur à la date de publication. Seul un devis signé engage Clicksansbug."
      }
    ]
  },
  {
    "id": "propriete",
    "number": "3",
    "title": "Propriété intellectuelle",
    "blocks": [
      {
        "type": "text",
        "text": "Les textes, les visuels, la charte graphique et le code de ce site sont la propriété de Clicksansbug. Toute reproduction, même partielle, est soumise à autorisation écrite préalable."
      }
    ]
  },
  {
    "id": "donnees",
    "number": "4",
    "title": "Protection des données et cookies",
    "blocks": [
      {
        "type": "text",
        "text": "Ce site ne demande aucun compte, n'utilise aucun traceur publicitaire et ne dépose aucun cookie sur votre appareil. Il mesure sa fréquentation avec Umami Cloud, un outil de statistiques qui fonctionne sans cookie et de façon anonyme : il compte les pages vues et quelques clics, comme l'envoi du formulaire, sans vous identifier."
      },
      {
        "type": "subtitle",
        "text": "Ce que nous recevons, et pourquoi"
      },
      {
        "type": "text",
        "text": "Nous recevons uniquement les données que vous nous transmettez vous-même, par le formulaire de la page Contact ou par courriel à l'adresse indiquée plus haut. Par le formulaire : votre nom, le nom de votre entreprise ou votre activité, le type de site qui vous intéresse, la description de votre projet, votre adresse électronique et, si vous l'indiquez, votre numéro de téléphone. Si vous arrivez depuis la page Tarifs, l'estimation que vous y avez faite est jointe à votre message. Par courriel : votre adresse électronique, votre nom et ce que vous écrivez dans votre message. Nous les utilisons uniquement pour répondre à votre demande et, le cas échéant, pour établir un devis."
      },
      {
        "type": "subtitle",
        "text": "Comment elles nous parviennent"
      },
      {
        "type": "text",
        "text": "Les données saisies dans le formulaire ne sont enregistrées dans aucune base de données. Elles sont traitées par le serveur du site, puis nous sont transmises par courriel, vers la boîte info@clicksansbug.ch, par l'intermédiaire de Resend, un service d'envoi de courriels. Un courriel de confirmation vous est envoyé à l'adresse que vous avez indiquée ; il ne reprend pas le contenu de votre demande."
      },
      {
        "type": "subtitle",
        "text": "Qui y a accès"
      },
      {
        "type": "text",
        "text": "Adrien Redolat, seul responsable de la boîte info@clicksansbug.ch. Aucune donnée n'est vendue, louée, ni transmise à des tiers à des fins publicitaires ou commerciales."
      },
      {
        "type": "subtitle",
        "text": "Combien de temps"
      },
      {
        "type": "text",
        "text": "Les messages sont conservés le temps du suivi de la demande, puis supprimés. Lorsqu'un mandat est signé, la correspondance liée au projet est conservée pendant la durée de la relation contractuelle et la période de garantie. Resend conserve les courriels acheminés pendant une durée limitée, fixée par ce prestataire, à des fins techniques."
      },
      {
        "type": "subtitle",
        "text": "Journaux techniques du serveur"
      },
      {
        "type": "text",
        "text": "Comme tout site internet, celui-ci est mis en ligne chez un prestataire technique, Netlify, Inc., dont les serveurs enregistrent des journaux techniques contenant notamment votre adresse IP, la date et l'heure de la visite et la page demandée. Ils servent à la sécurité et au bon fonctionnement du site, et ne sont pas exploités par Clicksansbug à d'autres fins."
      },
      {
        "type": "subtitle",
        "text": "Services externes et transferts à l'étranger"
      },
      {
        "type": "text",
        "text": "Les polices de caractères et les bibliothèques d'affichage sont livrées avec le site lui-même, y compris dans les sites d'exemple. Pendant votre visite, votre navigateur contacte un seul autre service : Umami Cloud, pour la mesure d'audience, dont les données sont stockées dans l'Union européenne. Le site est mis en ligne par Netlify, Inc., une entreprise établie aux États-Unis, dont les serveurs sont répartis dans le monde ; le traitement du formulaire a lieu aux États-Unis (Ohio). Les courriels du formulaire sont acheminés par Resend, un prestataire établi aux États-Unis, depuis des serveurs situés dans l'Union européenne (Irlande). Les journaux techniques et les données du formulaire sont donc traités hors de Suisse, notamment aux États-Unis et dans l'Union européenne."
      },
      {
        "type": "subtitle",
        "text": "Vos droits"
      },
      {
        "type": "text",
        "text": "Conformément à la loi fédérale sur la protection des données, vous pouvez demander à tout moment l'accès aux données vous concernant, leur rectification, leur suppression, ou vous opposer à leur traitement. Un simple courriel suffit, et la réponse est gratuite."
      }
    ]
  },
  {
    "id": "liens",
    "number": "5",
    "title": "Liens vers d'autres sites",
    "blocks": [
      {
        "type": "text",
        "text": "Ce site peut renvoyer vers des sites tiers. Clicksansbug n'exerce aucun contrôle sur leur contenu ni sur leurs pratiques en matière de données, et décline toute responsabilité à leur égard."
      }
    ]
  },
  {
    "id": "responsabilite",
    "number": "6",
    "title": "Responsabilité",
    "blocks": [
      {
        "type": "text",
        "text": "Clicksansbug met tout en œuvre pour que les informations diffusées soient exactes et à jour, sans pouvoir en garantir l'exhaustivité."
      },
      {
        "type": "text",
        "text": "La responsabilité de Clicksansbug ne saurait être engagée en cas d'interruption temporaire du site ou de dommage résultant de son utilisation."
      }
    ]
  },
  {
    "id": "droit",
    "number": "7",
    "title": "Droit applicable",
    "blocks": [
      {
        "type": "text",
        "text": "Le présent site et les présentes mentions sont soumis au droit suisse. Le for est au canton de Vaud."
      }
    ]
  }
];

export const legalDate = "Dernière mise à jour : 17 décembre 2026";

/** All the content of the page as one plain object, passed to its (client) components. */
export const legalContent = {
  legalTitle,
  legalIntro,
  summaryLabel,
  publisherCard,
  legalSections,
  legalDate,
};
