import { describe, expect, it } from "vitest";

import { FIELD_MESSAGES as M } from "../constants";
import { validateQuoteRequest } from "../utils/validate";
import type { QuoteRequestInput } from "./quote-request";

const valid: QuoteRequestInput = {
  nom: "Camille Dupont",
  ent: "boulangerie-dupont.ch",
  formule: "cinq-pages",
  projet: "Un site pour la boulangerie.\nAvec les horaires.",
  email: "camille@example.ch",
  tel: "+41 21 000.00.00",
  estimation: "",
};

const errorsOf = (input: Partial<QuoteRequestInput>) => {
  const result = validateQuoteRequest({ ...valid, ...input });
  if (result.ok || result.tampered) throw new Error("expected field errors");
  return result.fieldErrors;
};

describe("quoteRequestSchema — valid values", () => {
  it("accepts a complete request and trims every value", () => {
    const result = validateQuoteRequest({
      ...valid,
      nom: "  Camille  ",
      email: " camille@example.ch ",
    });
    expect(result).toEqual({
      ok: true,
      data: { ...valid, nom: "Camille", email: "camille@example.ch" },
    });
  });

  it("accepts empty optional fields and defaults the formula", () => {
    const result = validateQuoteRequest({
      ...valid,
      ent: "  ",
      projet: "",
      tel: "",
      formule: "",
    });
    expect(result.ok && result.data).toMatchObject({
      ent: "",
      projet: "",
      tel: "",
      formule: "je-ne-sais-pas",
    });
  });

  it("accepts each allowed formula", () => {
    for (const formule of [
      "une-page",
      "cinq-pages",
      "une-boutique",
      "je-ne-sais-pas",
    ]) {
      expect(validateQuoteRequest({ ...valid, formule }).ok).toBe(true);
    }
  });

  it("treats the displayed texts (old values) as a tampered form", () => {
    for (const formule of ["une page", "cinq pages", "je ne sais pas encore"]) {
      expect(validateQuoteRequest({ ...valid, formule })).toEqual({
        ok: false,
        tampered: true,
      });
    }
  });

  it("accepts the limits exactly", () => {
    expect(
      validateQuoteRequest({
        ...valid,
        nom: "a".repeat(100),
        ent: "b".repeat(150),
        projet: "c".repeat(5000),
        tel: "1".repeat(30),
        estimation: "d".repeat(3000),
        email: `${"e".repeat(242)}@example.ch`,
      }).ok,
    ).toBe(true);
  });
});

describe("quoteRequestSchema — field messages (clarifications.md)", () => {
  it("nom", () => {
    expect(errorsOf({ nom: "   " }).nom).toEqual([M.nomRequired]);
    expect(errorsOf({ nom: "a".repeat(101) }).nom).toEqual([M.nomTooLong]);
    expect(errorsOf({ nom: "Voir https://spam.example" }).nom).toEqual([
      M.nomLink,
    ]);
    expect(errorsOf({ nom: "WWW.spam.ch" }).nom).toEqual([M.nomLink]);
  });

  it("ent", () => {
    expect(errorsOf({ ent: "b".repeat(151) }).ent).toEqual([M.entTooLong]);
    expect(errorsOf({ ent: "http://spam.example" }).ent).toEqual([M.entLink]);
  });

  it("email", () => {
    expect(errorsOf({ email: "" }).email).toEqual([M.emailRequired]);
    expect(errorsOf({ email: "camille@" }).email).toEqual([M.emailInvalid]);
    expect(errorsOf({ email: `${"e".repeat(244)}@example.ch` }).email).toEqual([
      M.emailInvalid,
    ]);
  });

  it("tel", () => {
    expect(errorsOf({ tel: "021-000" }).tel).toEqual([M.telInvalid]);
    expect(errorsOf({ tel: "1".repeat(31) }).tel).toEqual([M.telTooLong]);
  });

  it("projet", () => {
    expect(errorsOf({ projet: "c".repeat(5001) }).projet).toEqual([
      M.projetTooLong,
    ]);
  });

  it("reports every visible field in error at once", () => {
    expect(Object.keys(errorsOf({ nom: "", email: "" }))).toEqual([
      "nom",
      "email",
    ]);
  });
});

describe("quoteRequestSchema — tampered form", () => {
  it("treats an unknown formula or a too long estimate as tampering", () => {
    expect(validateQuoteRequest({ ...valid, formule: "deux pages" })).toEqual({
      ok: false,
      tampered: true,
    });
    expect(
      validateQuoteRequest({ ...valid, estimation: "d".repeat(3001) }),
    ).toEqual({ ok: false, tampered: true });
    expect(validateQuoteRequest({ ...valid, nom: "", formule: "x" })).toEqual({
      ok: false,
      tampered: true,
    });
  });
});
