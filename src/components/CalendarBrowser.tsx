"use client";

import { useMemo, useState } from "react";
import { CalendarPlus } from "lucide-react";
import { EventRow } from "./EventRow";
import type { EventCategory, TempleEvent } from "@/lib/cms/types";
import { parseDay, toGoogleDate } from "@/lib/dates";
import { fullAddress } from "@/lib/site";

const categories: Array<"All" | EventCategory> = ["All", "Festival", "Utsavam", "Seva", "Monthly", "Community"];

const monthLabel = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(parseDay(iso));

function googleLink(e: TempleEvent) {
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${toGoogleDate(e.start)}/${toGoogleDate(e.end ?? e.start, 1)}`,
    details: [e.timeLabel, e.description].filter(Boolean).join(" — "),
    location: `Sri Ranganatha Temple, ${fullAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function CalendarBrowser({ events }: { events: TempleEvent[] }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");

  const groups = useMemo(() => {
    const list = events.filter((e) => cat === "All" || e.category === cat);
    const map = new Map<string, TempleEvent[]>();
    for (const e of list) {
      const k = monthLabel(e.start);
      map.set(k, [...(map.get(k) ?? []), e]);
    }
    return [...map.entries()];
  }, [events, cat]);

  return (
    <div>
      <div role="group" aria-label="Filter events" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-10" aria-live="polite">
        {groups.length === 0 && <p className="text-teak-soft">No upcoming events in this category.</p>}
        {groups.map(([month, list]) => (
          <section key={month} aria-label={month}>
            <h2 className="mb-4 border-b border-brass/40 pb-2 text-3xl">{month}</h2>
            <div className="space-y-5">
              {list.map((e) => (
                <div key={e.id} className="space-y-1.5">
                  <ul>
                    <EventRow event={e} />
                  </ul>
                  <div className="px-2">
                    <p className="px-3 text-sm text-teak-soft">{e.description}</p>
                    <a
                      href={googleLink(e)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-kumkum hover:underline"
                    >
                      <CalendarPlus size={14} aria-hidden /> Add to Google Calendar
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
