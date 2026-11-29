/**
 * Temple hours & Eastern Time helpers.
 *
 *  Mon–Fri                      8:00 AM – 12:00 PM  &  4:00 PM – 8:00 PM ET
 *  Weekends & public holidays   8:00 AM – 8:00 PM ET
 *
 * All logic is pure and uses Intl with the America/New_York zone, so it is correct regardless
 * of the visitor's device timezone and handles DST automatically.
 */

export const TZ = "America/New_York";

export type Window = readonly [startMin: number, endMin: number];

export const WEEKDAY_WINDOWS: readonly Window[] = [
  [8 * 60, 12 * 60],
  [16 * 60, 20 * 60],
];
export const WEEKEND_WINDOWS: readonly Window[] = [[8 * 60, 20 * 60]];

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export interface EasternParts {
  year: number;
  month: number; // 1-12
  day: number;
  weekday: number; // 0 = Sunday
  minutes: number; // minutes since local midnight
}

const partsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TZ,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

export function easternParts(date: Date): EasternParts {
  const p = Object.fromEntries(partsFormatter.formatToParts(date).map((x) => [x.type, x.value]));
  const year = Number(p.year);
  const month = Number(p.month);
  const day = Number(p.day);
  return {
    year,
    month,
    day,
    weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay(),
    minutes: (Number(p.hour) % 24) * 60 + Number(p.minute),
  };
}

/** nth (1-based) occurrence of a weekday in a month; n = -1 for the last one. */
function nthWeekday(year: number, month: number, weekday: number, n: number): number {
  if (n > 0) {
    const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  }
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const last = new Date(Date.UTC(year, month - 1, daysInMonth)).getUTCDay();
  return daysInMonth - ((last - weekday + 7) % 7);
}

/** Observed date for a fixed-date federal holiday (Sat → Fri, Sun → Mon). */
function observed(year: number, month: number, day: number): { month: number; day: number } {
  const d = new Date(Date.UTC(year, month - 1, day));
  const wd = d.getUTCDay();
  if (wd === 6) d.setUTCDate(day - 1);
  if (wd === 0) d.setUTCDate(day + 1);
  return { month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

/** US federal holidays (incl. observed dates). Returns the holiday name or null. */
export function holidayName(year: number, month: number, day: number): string | null {
  const fixed: Array<[number, number, string]> = [
    [1, 1, "New Year's Day"],
    [6, 19, "Juneteenth"],
    [7, 4, "Independence Day"],
    [11, 11, "Veterans Day"],
    [12, 25, "Christmas Day"],
  ];
  for (const [m, d, name] of fixed) {
    const o = observed(year, m, d);
    if (o.month === month && o.day === day) return name;
  }
  // New Year's Day observed on Dec 31 of the previous year when Jan 1 is a Saturday is not
  // observed by federal rule; skip. Floating holidays:
  const floating: Array<[number, number, number, string]> = [
    [1, 1, 3, "Martin Luther King Jr. Day"],
    [2, 1, 3, "Presidents' Day"],
    [5, 1, -1, "Memorial Day"],
    [9, 1, 1, "Labor Day"],
    [10, 1, 2, "Indigenous Peoples' Day"],
    [11, 4, 4, "Thanksgiving Day"],
  ];
  for (const [m, wd, n, name] of floating) {
    if (m === month && nthWeekday(year, m, wd, n) === day) return name;
  }
  return null;
}

export function windowsFor(year: number, month: number, day: number): readonly Window[] {
  const wd = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const weekend = wd === 0 || wd === 6;
  return weekend || holidayName(year, month, day) ? WEEKEND_WINDOWS : WEEKDAY_WINDOWS;
}

export function formatMinutes(min: number): string {
  const h24 = Math.floor(min / 60) % 24;
  const m = min % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export interface TempleStatus {
  open: boolean;
  /** Short badge text, e.g. "Open Now • Closes at 12:00 PM ET" */
  label: string;
  holiday: string | null;
}

export function getTempleStatus(now: Date = new Date()): TempleStatus {
  const t = easternParts(now);
  const holiday = holidayName(t.year, t.month, t.day);
  const today = windowsFor(t.year, t.month, t.day);

  const current = today.find(([s, e]) => t.minutes >= s && t.minutes < e);
  if (current) {
    return { open: true, label: `Open Now • Closes at ${formatMinutes(current[1])} ET`, holiday };
  }

  const laterToday = today.find(([s]) => s > t.minutes);
  if (laterToday) {
    return { open: false, label: `Closed • Opens at ${formatMinutes(laterToday[0])} ET`, holiday };
  }

  // Next open window on a following day.
  for (let i = 1; i <= 8; i++) {
    const d = new Date(Date.UTC(t.year, t.month - 1, t.day + i));
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth() + 1;
    const dd = d.getUTCDate();
    const w = windowsFor(y, m, dd);
    if (w.length) {
      const when = i === 1 ? "tomorrow" : DAY_NAMES[d.getUTCDay()];
      return {
        open: false,
        label: `Closed • Opens ${when} at ${formatMinutes(w[0][0])} ET`,
        holiday,
      };
    }
  }
  return { open: false, label: "Closed", holiday };
}

export const hoursTable = [
  { days: "Monday – Friday", times: ["8:00 AM – 12:00 PM", "4:00 PM – 8:00 PM"] },
  { days: "Weekends & Public Holidays", times: ["8:00 AM – 8:00 PM"] },
] as const;
