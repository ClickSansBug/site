import { describe, expect, it } from "vitest";

import { isHoneypotFilled, isSlowEnough } from "./anti-spam";

describe("isHoneypotFilled", () => {
  it("is filled as soon as it holds a character", () => {
    expect(isHoneypotFilled("")).toBe(false);
    expect(isHoneypotFilled("   ")).toBe(false);
    expect(isHoneypotFilled("Rue du Bourg 1")).toBe(true);
  });
});

describe("isSlowEnough", () => {
  const now = 1_800_000_000_000;
  it("accepts 3 seconds or more", () => {
    expect(isSlowEnough(String(now - 3000), now)).toBe(true);
    expect(isSlowEnough(String(now - 60_000), now)).toBe(true);
  });

  it("refuses less than 3 seconds, a future time, a missing or invalid marker", () => {
    expect(isSlowEnough(String(now - 2999), now)).toBe(false);
    expect(isSlowEnough(String(now + 10_000), now)).toBe(false);
    expect(isSlowEnough("", now)).toBe(false);
    expect(isSlowEnough("abc", now)).toBe(false);
    expect(isSlowEnough("-5", now)).toBe(false);
    expect(isSlowEnough("1.5e12", now)).toBe(false);
  });
});
