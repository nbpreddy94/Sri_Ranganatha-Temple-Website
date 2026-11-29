import Link from "next/link";
import type { TempleEvent } from "@/lib/cms/types";
import { dayOfMonth, monthShort, longDate } from "@/lib/dates";

export function EventRow({ event }: { event: TempleEvent }) {
  return (
    <li className="card flex gap-4 p-4 sm:items-center sm:gap-5 sm:p-5">
      <time
        dateTime={event.start.slice(0, 10)}
        className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-t-full border border-brass/60 bg-brass-soft"
        aria-label={longDate(event.start)}
      >
        <span className="text-[0.65rem] font-bold tracking-widest text-brass">{monthShort(event.start)}</span>
        <span className="font-heading text-2xl font-bold leading-none">{dayOfMonth(event.start)}</span>
      </time>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl leading-tight">{event.title}</h3>
          <span className="rounded-full bg-limestone px-2.5 py-0.5 text-[0.7rem] font-semibold text-teak-soft ring-1 ring-line">
            {event.category}
          </span>
        </div>
        <p className="mt-1 text-sm text-teak-soft">
          {longDate(event.start)}
          {event.timeLabel ? ` · ${event.timeLabel}` : ""}
        </p>
      </div>
      {event.sponsorable && (
        <Link
          href={`/sevas?seva=${encodeURIComponent(event.title)}#request`}
          className="btn-secondary shrink-0 self-start !px-4 sm:self-center"
        >
          Sponsor
        </Link>
      )}
    </li>
  );
}
