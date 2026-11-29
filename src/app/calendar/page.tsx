import type { Metadata } from "next";
import { CalendarDays, Download } from "lucide-react";
import { CalendarBrowser } from "@/components/CalendarBrowser";
import { PageIntro } from "@/components/ui";
import { getEvents } from "@/lib/cms";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Festival & Events Calendar",
  description:
    "Upcoming festivals, utsavams, sevas and monthly observances at Sri Ranganatha Temple, Pomona NY. Subscribe with Google Calendar.",
  alternates: { canonical: "/calendar" },
};

export const revalidate = 3600;

const calendarId = process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_ID;
const feedHost = SITE_URL.replace(/^https?:\/\//, "");

// Prefer an explicit Google Calendar ID; otherwise subscribe to our own iCalendar feed.
const googleSubscribeUrl = calendarId
  ? `https://calendar.google.com/calendar/u/0/r?cid=${encodeURIComponent(calendarId)}`
  : `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(`webcal://${feedHost}/api/calendar`)}`;

export default async function CalendarPage() {
  const { data: events, source } = await getEvents();

  return (
    <>
      <PageIntro eyebrow="Calendar" title="Festivals & Events">
        <p>Filter by type, add a single event to your calendar, or subscribe so every new festival appears automatically.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={googleSubscribeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <CalendarDays size={16} aria-hidden /> Sync with Google Calendar
          </a>
          <a href="/api/calendar" download="ranganatha-temple.ics" className="btn-secondary">
            <Download size={16} aria-hidden /> Download .ics (Apple / Outlook)
          </a>
        </div>
      </PageIntro>
      <div className="container-page pt-10">
        <CalendarBrowser events={events} />
        {source === "mock" && (
          <p className="mt-10 rounded-xl border border-line bg-white p-4 text-sm text-teak-soft">
            These are sample listings until the temple publishes its calendar. Please confirm festival dates and timings with the office.
          </p>
        )}
      </div>
    </>
  );
}
