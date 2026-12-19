import { describe, expect, it } from "vitest";

import { formatPrice } from "./format-price";

describe("formatPrice", () => {
  it("keeps small amounts as is", () => {
    expect(formatPrice(0)).toBe("0");
    expect(formatPrice(500)).toBe("500");
  });

  it("uses a straight apostrophe as thousands separator", () => {
    expect(formatPrice(1500)).toBe("1'500");
    expect(formatPrice(12345)).toBe("12'345");
    expect(formatPrice(1234567)).toBe("1'234'567");
  });
});
