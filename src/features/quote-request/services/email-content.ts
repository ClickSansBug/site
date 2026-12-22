import { SITE_URL, TEAM_INBOX } from "@/config/email";
import { formatLongDate, formatTime } from "@/utils/format-date";

import { FORMULA_LABELS, NOT_GIVEN } from "../constants";
import type { QuoteRequestData } from "../schemas/quote-request";

/** Texts of both emails (clarifications.md › Emails), shared by HTML and text versions. */

export type NotificationRow = {
  label: string;
  value: string;
  /** The email row is a mailto: link in HTML. */
  isEmail?: boolean;
};

export type NotificationContent = {
  title: string;
  receivedAt: string;
  rows: NotificationRow[];
  /** Exact estimate lines, or null when none was sent. */
  estimate: { title: string; lines: string[] } | null;
  footer: string;
};

const orNotGiven = (value: string) => value || NOT_GIVEN;

export function buildNotificationContent(
  data: QuoteRequestData,
  receivedAt: Date,
): NotificationContent {
  return {
    title: "Nouvelle demande de devis",
    receivedAt: `Reçue le ${formatLongDate(receivedAt)} à ${formatTime(receivedAt)}`,
    rows: [
      { label: "Nom", value: data.nom },
      { label: "Entreprise ou activité", value: orNotGiven(data.ent) },
      { label: "Formule", value: FORMULA_LABELS[data.formule] },
      { label: "Email", value: data.email, isEmail: true },
      { label: "Téléphone", value: orNotGiven(data.tel) },
      { label: "Projet", value: orNotGiven(data.projet) },
    ],
    estimate: data.estimation
      ? {
          title: "Estimation faite sur la page Tarifs",
          lines: data.estimation.split(/\r?\n/),
        }
      : null,
    footer: `Répondez directement à ce message : votre réponse part vers ${data.email}.`,
  };
}

export function notificationText(content: NotificationContent): string {
  const parts = [
    content.title,
    "",
    content.receivedAt,
    "",
    ...content.rows.map((row) => `${row.label} : ${row.value}`),
  ];
  if (content.estimate) {
    parts.push("", content.estimate.title, ...content.estimate.lines);
  }
  parts.push("", content.footer);
  return parts.join("\n");
}

/** Acknowledgement: no name and no content of the request. */
export const ACKNOWLEDGEMENT = {
  greeting: "Bonjour,",
  body: "Merci pour votre message, il est bien arrivé. Nous le lisons et nous vous recontactons rapidement.",
  reply:
    "Si vous voulez ajouter quelque chose, répondez simplement à cet email.",
  signature: ["Adrien et Ralph", "Clicksansbug"],
  siteUrl: SITE_URL,
  siteLabel: SITE_URL.replace("https://", ""),
  inbox: TEAM_INBOX,
} as const;

export function acknowledgementText(): string {
  const a = ACKNOWLEDGEMENT;
  return [
    a.greeting,
    "",
    a.body,
    "",
    a.reply,
    "",
    ...a.signature,
    `${a.siteUrl} · ${a.inbox}`,
  ].join("\n");
}

/** Subject line: line breaks and repeated spaces of the name are flattened. */
export function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
