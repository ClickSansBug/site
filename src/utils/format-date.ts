const TIME_ZONE = "Europe/Zurich";
const LOCALE = "fr-CH";

const longDate = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "long",
  year: "numeric",
});

const time = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
  hourCycle: "h23",
});

/** "17 décembre 2026" (Europe/Zurich). */
export function formatLongDate(date: Date): string {
  return longDate.format(date);
}

/** "14 h 32" (Europe/Zurich). */
export function formatTime(date: Date): string {
  const parts = time.formatToParts(date);
  const hour = parts.find((part) => part.type === "hour")?.value ?? "";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "";
  return `${Number(hour)} h ${minute}`;
}
