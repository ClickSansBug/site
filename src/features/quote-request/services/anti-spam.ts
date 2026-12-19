import { MIN_SUBMIT_DELAY_MS } from "../constants";

/** The honeypot is "filled" as soon as it holds anything but spaces. */
export function isHoneypotFilled(value: string): boolean {
  return value.trim() !== "";
}

/**
 * True when the form was sent at least 3 s after the page was displayed.
 * `displayedAt` is the display time in milliseconds (Date.now() in the
 * browser); missing or invalid → false.
 */
export function isSlowEnough(displayedAt: string, now: number): boolean {
  if (!/^\d{1,16}$/.test(displayedAt)) return false;
  return now - Number(displayedAt) >= MIN_SUBMIT_DELAY_MS;
}
