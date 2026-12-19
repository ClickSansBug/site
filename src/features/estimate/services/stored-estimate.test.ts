import { describe, expect, it } from "vitest";

import { computeEstimate } from "./compute-estimate";
import {
  formulaFromHash,
  parseStoredEstimate,
  toEstimationField,
  toStoredEstimate,
} from "./stored-estimate";

const estimate = computeEstimate({
  formula: "presenter",
  options: ["page", "resa"],
  extraPages: 1,
  subscription: "19",
});

describe("toStoredEstimate", () => {
  it("writes the design format", () => {
    expect(toStoredEstimate(estimate)).toEqual({
      f: "presenter",
      lignes: [
        "Vous présenter, cinq pages : dès 1'500 francs",
        "Une page supplémentaire : 250 francs",
        "Réservation en ligne : dès 700 francs",
      ],
      total: "dès 2'450 francs",
      abo: "Mise en ligne et sauvegardes, 19 francs par mois",
    });
  });

  it("leaves abo empty without subscription", () => {
    expect(
      toStoredEstimate(
        computeEstimate({ ...estimate.selection, subscription: "0" }),
      ).abo,
    ).toBe("");
  });
});

describe("toEstimationField", () => {
  it("joins the lines, the total and the subscription", () => {
    expect(toEstimationField(toStoredEstimate(estimate))).toBe(
      [
        "Vous présenter, cinq pages : dès 1'500 francs",
        "Une page supplémentaire : 250 francs",
        "Réservation en ligne : dès 700 francs",
        "Total estimé : dès 2'450 francs",
        "Abonnement : Mise en ligne et sauvegardes, 19 francs par mois",
      ].join("\n"),
    );
  });

  it("has no subscription line without subscription", () => {
    const stored = toStoredEstimate(
      computeEstimate({ ...estimate.selection, subscription: "0" }),
    );
    expect(
      toEstimationField(stored).endsWith("Total estimé : dès 2'450 francs"),
    ).toBe(true);
  });
});

describe("parseStoredEstimate", () => {
  it("reads what toStoredEstimate wrote", () => {
    const stored = toStoredEstimate(estimate);
    expect(parseStoredEstimate(JSON.stringify(stored))).toEqual(stored);
  });

  it("returns null for a missing, broken or foreign value", () => {
    expect(parseStoredEstimate(null)).toBeNull();
    expect(parseStoredEstimate("{not json")).toBeNull();
    expect(
      parseStoredEstimate(
        JSON.stringify({ f: "autre", lignes: [], total: "", abo: "" }),
      ),
    ).toBeNull();
  });
});

describe("formulaFromHash", () => {
  it("reads the formula of a #formule-… hash", () => {
    expect(formulaFromHash("#formule-vendre")).toBe("vendre");
    expect(formulaFromHash("#formule-inconnue")).toBeNull();
    expect(formulaFromHash("#maintenance")).toBeNull();
    expect(formulaFromHash("")).toBeNull();
  });
});
