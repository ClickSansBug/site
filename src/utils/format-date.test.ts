import { describe, expect, it } from "vitest";

import { formatLongDate, formatTime } from "./format-date";

describe("formatLongDate", () => {
  it("writes the day, the month in full and the year, in Zurich time", () => {
    expect(formatLongDate(new Date("2026-12-17T13:32:00Z"))).toBe(
      "17 décembre 2026",
    );
    // 23:30 UTC on the 31st is already the 1st in Zurich.
    expect(formatLongDate(new Date("2026-12-31T23:30:00Z"))).toBe(
      "1 janvier 2027",
    );
  });
});

describe("formatTime", () => {
  it("writes the hour and minutes as in the email", () => {
    expect(formatTime(new Date("2026-12-17T13:32:00Z"))).toBe("14 h 32");
    expect(formatTime(new Date("2026-12-17T08:05:00Z"))).toBe("9 h 05");
    expect(formatTime(new Date("2026-07-01T22:00:00Z"))).toBe("0 h 00");
  });
});
