/** Event dates are calendar dates (no timezone). Parse/format them in UTC to avoid off-by-one shifts. */

const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const longFmt = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function parseDay(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export const monthShort = (iso: string) => monthFmt.format(parseDay(iso)).toUpperCase();
export const dayOfMonth = (iso: string) => String(parseDay(iso).getUTCDate());
export const longDate = (iso: string) => longFmt.format(parseDay(iso));

export function toGoogleDate(iso: string, addDays = 0) {
  const d = parseDay(iso);
  d.setUTCDate(d.getUTCDate() + addDays);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}
