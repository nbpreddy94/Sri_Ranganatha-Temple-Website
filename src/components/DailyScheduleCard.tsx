"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, Sparkles } from "lucide-react";
import type { ScheduleItem, TempleEvent } from "@/lib/cms/types";
import { TZ, holidayName } from "@/lib/hours";

interface Props {
  initialIsoDate: string; // YYYY-MM-DD in America/New_York
  schedule: ScheduleItem[];
  events: TempleEvent[];
}

function parseIso(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return { year: y, month: m, day: d };
}

function shiftIsoDate(iso: string, deltaDays: number): string {
  const { year, month, day } = parseIso(iso);
  const dt = new Date(Date.UTC(year, month - 1, day + deltaDays, 12, 0, 0));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDateHeading(iso: string): string {
  const { year, month, day } = parseIso(iso);
  // Noon UTC avoids any midnight timezone rollover when formatting in America/New_York
  const dt = new Date(Date.UTC(year, month - 1, day, 17, 0, 0));
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(dt);
}

export function DailyScheduleCard({ initialIsoDate, schedule, events }: Props) {
  const [selectedDate, setSelectedDate] = useState(initialIsoDate);
  const dateInputRef = useRef<HTMLInputElement>(null);

  const { year, month, day } = parseIso(selectedDate);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const holiday = holidayName(year, month, day);
  const isWeekendOrHoliday = weekday === 0 || weekday === 6 || Boolean(holiday);

  const daySchedule = schedule.filter((s) => s.kind === (isWeekendOrHoliday ? "weekend" : "daily"));
  const matchingEvents = events.filter((e) => e.start <= selectedDate && (e.end ?? e.start) >= selectedDate);
  const isToday = selectedDate === initialIsoDate;

  const badgeLabel = holiday ? "Holiday" : weekday === 0 || weekday === 6 ? "Weekend" : "Weekday";

  function openPicker() {
    const el = dateInputRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") {
      try {
        el.showPicker();
        return;
      } catch {
        // Fallback to focus/click on browsers that restrict showPicker
      }
    }
    el.focus();
    el.click();
  }

  return (
    <div className="card flex flex-col overflow-hidden shadow-sm">
      <div className="flex items-center justify-between border-b-2 border-brass bg-kumkum px-5 py-3.5 text-white">
        <h2 className="flex items-center gap-2 text-2xl text-white">
          <Clock size={18} className="text-[#F4EBD3]" aria-hidden />
          Daily Schedule
        </h2>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[#F4EBD3]">
          {badgeLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Interactive date navigation + calendar picker */}
        <div className="flex items-center justify-between gap-1.5 rounded-xl border border-brass/45 bg-brass-soft/65 px-2 py-1.5">
          <button
            type="button"
            onClick={() => setSelectedDate((d) => shiftIsoDate(d, -1))}
            aria-label="Previous day"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-teak transition-colors hover:bg-white"
          >
            <ChevronLeft size={17} />
          </button>

          <div className="relative flex min-w-0 flex-1 items-center justify-center">
            <button
              type="button"
              onClick={openPicker}
              className="inline-flex items-center gap-1.5 truncate rounded-lg px-2 py-1 text-xs font-bold uppercase tracking-wider text-teak transition-colors hover:bg-white"
              title="Pick a date from calendar"
            >
              <CalendarIcon size={13} className="shrink-0 text-kumkum" aria-hidden />
              <span className="truncate">{formatDateHeading(selectedDate)}</span>
            </button>
            <input
              ref={dateInputRef}
              type="date"
              aria-label="Choose schedule date"
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value) setSelectedDate(e.target.value);
              }}
              className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
              tabIndex={-1}
            />
          </div>

          {!isToday && (
            <button
              type="button"
              onClick={() => setSelectedDate(initialIsoDate)}
              className="shrink-0 rounded-md border border-brass/60 bg-white px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-kumkum transition-colors hover:bg-limestone"
            >
              Today
            </button>
          )}

          <button
            type="button"
            onClick={() => setSelectedDate((d) => shiftIsoDate(d, 1))}
            aria-label="Next day"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-teak transition-colors hover:bg-white"
          >
            <ChevronRight size={17} />
          </button>
        </div>

        {holiday && (
          <p className="mt-2.5 rounded-lg bg-brass-soft px-3 py-1.5 text-xs font-semibold text-teak">
            {holiday} — Open all day 8:00 AM – 8:00 PM ET
          </p>
        )}

        {matchingEvents.length > 0 && (
          <div className="mt-3 space-y-1.5 rounded-xl border border-brass/50 bg-[#FDF8EC] p-3">
            <p className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-kumkum">
              <Sparkles size={12} aria-hidden /> Special on this date
            </p>
            {matchingEvents.map((ev) => (
              <div key={ev.id} className="text-xs">
                <span className="font-semibold text-teak">{ev.title}</span>
                {ev.timeLabel && <span className="block text-teak-soft">{ev.timeLabel}</span>}
              </div>
            ))}
          </div>
        )}

        <ol className="mt-3.5 flex-1 divide-y divide-line">
          {daySchedule.map((item) => (
            <li key={item.id} className="py-2.5 first:pt-0">
              <span className="block text-xs font-bold text-kumkum">{item.time}</span>
              <span className="block text-sm font-semibold text-teak">{item.title}</span>
              {item.notes && <span className="block text-xs text-teak-soft">{item.notes}</span>}
            </li>
          ))}
        </ol>

        <Link href="/timings" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-kumkum hover:underline">
          Full daily, weekend &amp; monthly schedule <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
