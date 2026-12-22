import { describe, expect, it } from "vitest";

import {
  acknowledgementText,
  buildNotificationContent,
  notificationText,
  oneLine,
} from "./email-content";

const receivedAt = new Date("2026-12-17T13:32:00Z");

describe("notification", () => {
  it("lists every field in order, with « non indiqué » for empty optional fields", () => {
    const content = buildNotificationContent(
      {
        nom: "Camille",
        ent: "",
        formule: "cinq-pages",
        projet: "",
        email: "c@example.ch",
        tel: "",
        estimation: "",
      },
      receivedAt,
    );
    expect(notificationText(content)).toBe(
      [
        "Nouvelle demande de devis",
        "",
        "Reçue le 17 décembre 2026 à 14 h 32",
        "",
        "Nom : Camille",
        "Entreprise ou activité : non indiqué",
        "Formule : cinq pages",
        "Email : c@example.ch",
        "Téléphone : non indiqué",
        "Projet : non indiqué",
        "",
        "Répondez directement à ce message : votre réponse part vers c@example.ch.",
      ].join("\n"),
    );
  });

  it("adds the estimate block only when an estimate was sent", () => {
    const content = buildNotificationContent(
      {
        nom: "Camille",
        ent: "Atelier",
        formule: "une-page",
        projet: "Ligne 1\nLigne 2",
        email: "c@example.ch",
        tel: "021 000 00 00",
        estimation:
          "Exister en ligne, une page : dès 500 francs\nTotal estimé : dès 500 francs",
      },
      receivedAt,
    );
    expect(content.estimate).toEqual({
      title: "Estimation faite sur la page Tarifs",
      lines: [
        "Exister en ligne, une page : dès 500 francs",
        "Total estimé : dès 500 francs",
      ],
    });
    expect(notificationText(content)).toContain("Projet : Ligne 1\nLigne 2");
  });

  it("shows the label of each formula value, not the value itself", () => {
    const labels = {
      "une-page": "une page",
      "cinq-pages": "cinq pages",
      "une-boutique": "une boutique",
      "je-ne-sais-pas": "je ne sais pas encore",
    } as const;
    for (const [formule, label] of Object.entries(labels)) {
      const content = buildNotificationContent(
        {
          nom: "Camille",
          ent: "",
          formule: formule as keyof typeof labels,
          projet: "",
          email: "c@example.ch",
          tel: "",
          estimation: "",
        },
        receivedAt,
      );
      expect(notificationText(content)).toContain(`Formule : ${label}\n`);
    }
  });
});

describe("acknowledgement", () => {
  it("is the exact text of clarifications.md", () => {
    expect(acknowledgementText()).toBe(
      [
        "Bonjour,",
        "",
        "Merci pour votre message, il est bien arrivé. Nous le lisons et nous vous recontactons rapidement.",
        "",
        "Si vous voulez ajouter quelque chose, répondez simplement à cet email.",
        "",
        "Adrien et Ralph",
        "Clicksansbug",
        "https://www.clicksansbug.ch · info@clicksansbug.ch",
      ].join("\n"),
    );
  });
});

describe("oneLine", () => {
  it("flattens line breaks for the subject", () => {
    expect(oneLine(" Camille\nDupont  ")).toBe("Camille Dupont");
  });
});
