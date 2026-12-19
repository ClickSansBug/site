import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("./send-quote-request", () => ({ sendQuoteRequestEmails: vi.fn() }));
vi.mock("@/services/logger", () => ({
  logWarning: vi.fn(),
  logError: vi.fn(),
  describeError: () => "Error",
}));

import { logWarning } from "@/services/logger";

import { processQuoteRequest } from "./process-quote-request";
import { sendQuoteRequestEmails } from "./send-quote-request";

const sendEmails = vi.mocked(sendQuoteRequestEmails);
const now = new Date("2026-12-17T13:32:00Z");

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  const values = {
    nom: "Camille Dupont",
    email: "camille@example.ch",
    formule: "une page",
    jeton: String(now.getTime() - 10_000),
    ...fields,
  };
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
};

beforeEach(() => {
  vi.clearAllMocks();
  sendEmails.mockResolvedValue(true);
});

describe("processQuoteRequest", () => {
  it("sends the emails and returns a tracked success", async () => {
    await expect(processQuoteRequest(form({}), now)).resolves.toEqual({
      success: true,
      data: { track: true },
    });
    expect(sendEmails).toHaveBeenCalledWith(
      expect.objectContaining({
        nom: "Camille Dupont",
        formule: "une page",
        ent: "",
        tel: "",
      }),
      now,
    );
  });

  it("fakes a success without sending anything when the honeypot is filled", async () => {
    await expect(
      processQuoteRequest(form({ adresse: "x", nom: "" }), now),
    ).resolves.toEqual({
      success: true,
      data: { track: false },
    });
    expect(sendEmails).not.toHaveBeenCalled();
    expect(logWarning).toHaveBeenCalledWith("quote-request: refus : piège");
  });

  it("returns the field messages", async () => {
    const result = await processQuoteRequest(form({ nom: "", email: "" }), now);
    expect(result).toMatchObject({ success: false, error: "VALIDATION" });
    expect(
      result.success === false && Object.keys(result.fieldErrors ?? {}),
    ).toEqual(["nom", "email"]);
    expect(sendEmails).not.toHaveBeenCalled();
  });

  it("refuses a submission sent too fast or without marker", async () => {
    await expect(
      processQuoteRequest(form({ jeton: String(now.getTime() - 1000) }), now),
    ).resolves.toEqual({
      success: false,
      error: "TOO_FAST",
    });
    await expect(
      processQuoteRequest(form({ jeton: "" }), now),
    ).resolves.toEqual({ success: false, error: "TOO_FAST" });
    expect(sendEmails).not.toHaveBeenCalled();
  });

  it("returns the general failure for a tampered form", async () => {
    await expect(
      processQuoteRequest(form({ formule: "tout" }), now),
    ).resolves.toEqual({
      success: false,
      error: "SEND_FAILED",
    });
  });

  it("returns the general failure when the notification is not sent or something breaks", async () => {
    sendEmails.mockResolvedValueOnce(false);
    await expect(processQuoteRequest(form({}), now)).resolves.toEqual({
      success: false,
      error: "SEND_FAILED",
    });
    sendEmails.mockRejectedValueOnce(new Error("boom"));
    await expect(processQuoteRequest(form({}), now)).resolves.toEqual({
      success: false,
      error: "SEND_FAILED",
    });
  });
});
