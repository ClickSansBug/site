import { describe, expect, it } from "vitest";

import type { EstimateSelection } from "../types";
import {
  changeExtraPages,
  computeEstimate,
  extraPagesPrice,
  formatTicketAmount,
  normalizeSelection,
} from "./compute-estimate";

const base: EstimateSelection = {
  formula: "presenter",
  options: [],
  extraPages: 1,
  subscription: "0",
};

describe("computeEstimate — formulas", () => {
  it("prices each formula as a starting price", () => {
    const one = computeEstimate({ ...base, formula: "trouve" });
    expect(one.lines).toEqual([
      {
        key: "formula",
        label: "Exister en ligne, une page",
        amount: 500,
        from: true,
      },
    ]);
    expect(one.total).toBe(500);
    expect(one.from).toBe(true);
    expect(computeEstimate(base).total).toBe(1500);
    expect(
      computeEstimate({ ...base, formula: "vendre" }).lines[0]?.label,
    ).toBe("Vendre en ligne, une boutique");
  });

  it("splits the total in a rounded 30 % deposit and the 70 % balance", () => {
    const estimate = computeEstimate({
      ...base,
      options: ["page"],
      extraPages: 1,
    });
    expect(estimate.total).toBe(1750);
    expect(estimate.deposit).toBe(525);
    expect(estimate.balance).toBe(1225);
    const odd = computeEstimate({
      ...base,
      formula: "trouve",
      options: ["redac"],
    });
    expect(odd.total).toBe(600);
    expect(odd.deposit).toBe(180);
  });
});

describe("extra pages", () => {
  it("costs 250 each, and 690 per lot of three on five-page formulas", () => {
    expect(extraPagesPrice(1, 5)).toBe(250);
    expect(extraPagesPrice(2, 5)).toBe(500);
    expect(extraPagesPrice(3, 5)).toBe(690);
    expect(extraPagesPrice(4, 5)).toBe(940);
    expect(extraPagesPrice(9, 5)).toBe(2070);
    expect(extraPagesPrice(2, 1)).toBe(500);
  });

  it("allows two pages at most on the one-page formula, nine otherwise", () => {
    expect(
      normalizeSelection({ ...base, formula: "trouve", extraPages: 5 })
        .extraPages,
    ).toBe(2);
    expect(normalizeSelection({ ...base, extraPages: 12 }).extraPages).toBe(9);
    expect(normalizeSelection({ ...base, extraPages: 0 }).extraPages).toBe(1);
  });

  it("names the line after the number of pages", () => {
    const one = computeEstimate({ ...base, options: ["page"], extraPages: 1 });
    expect(one.lines[1]).toEqual({
      key: "page",
      label: "Une page supplémentaire",
      amount: 250,
      from: false,
    });
    const three = computeEstimate({
      ...base,
      options: ["page"],
      extraPages: 3,
    });
    expect(three.lines[1]?.label).toBe("3 pages supplémentaires");
    expect(three.lines[1]?.amount).toBe(690);
  });

  it("ticks the option and keeps the counter within limits with − and +", () => {
    const plus = changeExtraPages(base, 1);
    expect(plus.extraPages).toBe(2);
    expect(plus.options).toContain("page");
    expect(changeExtraPages(base, -1).extraPages).toBe(1);
    expect(
      changeExtraPages({ ...base, formula: "trouve", extraPages: 2 }, 1)
        .extraPages,
    ).toBe(2);
    expect(changeExtraPages({ ...base, extraPages: 9 }, 1).extraPages).toBe(9);
  });

  it("does not count the counter when the option is not ticked", () => {
    const estimate = computeEstimate({ ...base, extraPages: 4 });
    expect(estimate.pages).toBe(5);
    expect(estimate.total).toBe(1500);
  });
});

describe("options", () => {
  it("prices writing at 100 per page on the total number of pages", () => {
    const estimate = computeEstimate({
      ...base,
      options: ["page", "redac"],
      extraPages: 2,
    });
    expect(estimate.pages).toBe(7);
    expect(estimate.lines[2]).toEqual({
      key: "redac",
      label: "Rédaction des textes, 7 pages",
      amount: 700,
      from: false,
    });
    const single = computeEstimate({
      ...base,
      formula: "trouve",
      options: ["redac"],
    });
    expect(single.lines[1]?.label).toBe("Rédaction des textes, 1 page");
  });

  it("reserves blog and newsletter to formulas from 1'500", () => {
    const small = computeEstimate({
      ...base,
      formula: "trouve",
      options: ["blog", "lettre", "langue"],
    });
    expect(small.disabledOptions).toEqual(["blog", "lettre"]);
    expect(small.selection.options).toEqual(["langue"]);
    expect(small.total).toBe(750);
    const big = computeEstimate({ ...base, options: ["blog", "lettre"] });
    expect(big.disabledOptions).toEqual([]);
    expect(big.total).toBe(1500 + 350 + 250);
  });

  it("names the extra language line and marks booking and members area as starting prices", () => {
    const estimate = computeEstimate({
      ...base,
      options: ["langue", "resa", "membre"],
    });
    expect(estimate.lines.map((line) => line.label)).toEqual([
      "Vous présenter, cinq pages",
      "Langue supplémentaire, hors traduction",
      "Réservation en ligne",
      "Espace membre",
    ]);
    expect(estimate.lines.slice(1).map((line) => line.from)).toEqual([
      false,
      true,
      true,
    ]);
    expect(estimate.total).toBe(1500 + 250 + 700 + 900);
  });

  it("lists options in the design order whatever the ticking order", () => {
    const estimate = computeEstimate({
      ...base,
      options: ["membre", "blog", "page"],
    });
    expect(estimate.lines.map((line) => line.key)).toEqual([
      "formula",
      "page",
      "blog",
      "membre",
    ]);
  });
});

describe("subscriptions (clarifications.md › C4)", () => {
  it("keeps « Aucun abonnement » possible with the shop formula", () => {
    const estimate = computeEstimate({
      ...base,
      formula: "vendre",
      subscription: "0",
    });
    expect(estimate.selection.subscription).toBe("0");
    expect(estimate.subscription).toBeNull();
    expect(estimate.disabledSubscriptions).toEqual(["19", "39"]);
  });

  it("turns 19 or 39 into 79 with the shop formula", () => {
    expect(
      computeEstimate({ ...base, formula: "vendre", subscription: "19" })
        .selection.subscription,
    ).toBe("79");
    expect(
      computeEstimate({ ...base, formula: "vendre", subscription: "39" })
        .selection.subscription,
    ).toBe("79");
    expect(
      computeEstimate({ ...base, formula: "vendre", subscription: "79" })
        .selection.subscription,
    ).toBe("79");
  });

  it("keeps the chosen subscription when leaving the shop formula", () => {
    const shop = normalizeSelection({
      ...base,
      formula: "vendre",
      subscription: "39",
    });
    const back = computeEstimate({ ...shop, formula: "presenter" });
    expect(back.selection.subscription).toBe("79");
    expect(back.disabledSubscriptions).toEqual([]);
    expect(
      computeEstimate({ ...base, subscription: "19" }).subscription,
    ).toEqual({
      id: "19",
      name: "Mise en ligne et sauvegardes",
      monthlyPrice: 19,
    });
  });

  it("does not add the subscription to the total", () => {
    expect(computeEstimate({ ...base, subscription: "39" }).total).toBe(1500);
  });
});

describe("formatTicketAmount", () => {
  it("prints the amount like the ticket", () => {
    expect(formatTicketAmount(1500, true)).toBe("dès 1'500.–");
    expect(formatTicketAmount(250, false)).toBe("250.–");
  });
});
