import { getEvents } from "@/lib/cms";
import { toGoogleDate } from "@/lib/dates";
import { SITE_URL, fullAddress } from "@/lib/site";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Subscribable iCalendar feed (webcal://). Google Calendar can subscribe to this URL. */
export async function GET() {
  const { data: events } = await getEvents();
  const host = new URL(SITE_URL).host;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sri Ranganatha Temple//Events//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Sri Ranganatha Temple",
    "X-WR-TIMEZONE:America/New_York",
    ...events.flatMap((e) => [
      "BEGIN:VEVENT",
      `UID:${e.id}@${host}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${toGoogleDate(e.start)}`,
      `DTEND;VALUE=DATE:${toGoogleDate(e.end ?? e.start, 1)}`,
      `SUMMARY:${esc(e.title)}`,
      `DESCRIPTION:${esc([e.timeLabel, e.description].filter(Boolean).join(" — "))}`,
      `LOCATION:${esc(`Sri Ranganatha Temple, ${fullAddress}`)}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];

  return new Response(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="ranganatha-temple.ics"',
      "Cache-Control": "public, max-age=900",
    },
  });
}
