import { describe, expect, it } from "vitest";

import { FIELD_MESSAGES as M } from "../constants";
import { getLetterError } from "./letter-error";

describe("getLetterError", () => {
  it("gives the combined message when nom and email are both missing", () => {
    expect(
      getLetterError({
        nom: [M.nomRequired],
        email: [M.emailRequired],
        tel: [M.telInvalid],
      }),
    ).toEqual({
      field: "nom",
      message: M.nomAndEmailMissing,
    });
  });

  it("follows the order nom, ent, projet, email, tel", () => {
    expect(
      getLetterError({ tel: [M.telInvalid], projet: [M.projetTooLong] }),
    ).toEqual({
      field: "projet",
      message: M.projetTooLong,
    });
    expect(
      getLetterError({ email: [M.emailRequired], ent: [M.entLink] }),
    ).toEqual({ field: "ent", message: M.entLink });
    expect(
      getLetterError({ nom: [M.nomLink], email: [M.emailRequired] }),
    ).toEqual({ field: "nom", message: M.nomLink });
  });

  it("returns null without error", () => {
    expect(getLetterError({})).toBeNull();
  });
});
