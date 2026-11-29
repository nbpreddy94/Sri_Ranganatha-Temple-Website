import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Sunrise, Sunset } from "lucide-react";
import { AnnadanamFlyer } from "@/components/AnnadanamFlyer";
import { ViewFlyerModal } from "@/components/ViewFlyerModal";
import { DailyScheduleCard } from "@/components/DailyScheduleCard";
import { HeroSlider } from "@/components/HeroSlider";
import { Invocation } from "@/components/Invocation";
import { DressCodeNotice } from "@/components/DressCodeNotice";
import { NewsletterForm } from "@/components/NewsletterForm";
import { getEvents, getPanchangamOverride, getSchedule } from "@/lib/cms";
import { dayOfMonth, monthShort } from "@/lib/dates";
import { easternParts } from "@/lib/hours";
import { getPanchangam } from "@/lib/panchangam";
import { heroSlides } from "@/lib/slider";

export const metadata: Metadata = {
  title: { absolute: "Sri Ranganatha Temple – Pomona, NY | Darshan, Poojas & Festivals" },
  alternates: { canonical: "/" },
};

// Re-evaluate Today's Panchangam & Daily Schedule per request in Eastern Time.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ data: events }, { data: schedule }, override] = await Promise.all([
    getEvents(),
    getSchedule(),
    getPanchangamOverride(),
  ]);

  const now = new Date();
  const et = easternParts(now);
  const todayIso = `${et.year}-${String(et.month).padStart(2, "0")}-${String(et.day).padStart(2, "0")}`;
  const panchangam = getPanchangam(now);
  const tithi = override?.tithi || `${panchangam.paksha} ${panchangam.tithi}`;
  const nakshatra = override?.nakshatra || panchangam.nakshatra;
  const upcoming = events.slice(0, 4);

  return (
    <>
      <h1 className="sr-only">Sri Ranganatha Temple – Pomona, New York</h1>
      {/* 1. FULL-WIDTH AUTO-ROTATING CAROUSEL */}
      <HeroSlider slides={heroSlides} />

      {/* 2. LATEST UPDATE & QUICK SHORTCUT STRIP */}
      <section aria-label="Quick shortcuts" className="border-b border-brass/35 bg-brass-soft">
        <div className="container-page flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
          <div className="flex items-center gap-2 text-[0.74rem] text-teak lg:whitespace-nowrap xl:text-[0.8rem]">
            <span className="shrink-0 rounded-md bg-kumkum px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
              Temple Hours
            </span>
            <p className="leading-snug">
              <strong>Mon–Fri:</strong> 8 AM–12 PM &amp; 4–8 PM ET · <strong>Weekends &amp; Holidays:</strong> 8 AM–8 PM ET
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap lg:whitespace-nowrap">
            <AnnadanamFlyer />
            <Link href="/sevas/samigiri" className="rounded-lg bg-kumkum px-2.5 py-2 text-[0.65rem] font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark xl:px-3 xl:text-[0.68rem]">
              Pooja Samigiri
            </Link>
            <Link href="/#newsletter" className="rounded-lg bg-kumkum px-2.5 py-2 text-[0.65rem] font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark xl:px-3 xl:text-[0.68rem]">
              Newsletter
            </Link>
            <ViewFlyerModal />
          </div>
        </div>
      </section>

      {/* 3. THREE-COLUMN TEMPLE DASHBOARD: DAILY SCHEDULE | PANCHANGAM | UPCOMING EVENTS */}
      <section className="stone-bg border-b border-line py-12 sm:py-16" aria-label="Today at the temple">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          {/* Column 1: Interactive Daily Schedule with calendar date picker */}
          <DailyScheduleCard initialIsoDate={todayIso} schedule={schedule} events={events} />

          {/* Column 2: Today's Panchangam */}
          <div className="card flex flex-col overflow-hidden shadow-sm">
            <div className="flex items-center justify-between border-b-2 border-brass bg-kumkum px-5 py-3.5 text-white">
              <h2 className="text-2xl text-white">Today&apos;s Panchangam</h2>
              <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-[#F4EBD3]">Pomona, NY</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <dl className="divide-y divide-line/80 text-sm">
                <div className="flex justify-between gap-3 py-2 first:pt-0">
                  <dt className="text-teak-soft">Vara</dt>
                  <dd className="text-right font-semibold">{panchangam.vara}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2">
                  <dt className="text-teak-soft">Tithi (sunrise)</dt>
                  <dd className="text-right font-semibold">{tithi}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2">
                  <dt className="text-teak-soft">Nakshatra</dt>
                  <dd className="text-right font-semibold">{nakshatra}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2">
                  <dt className="text-teak-soft">Yoga / Karana</dt>
                  <dd className="text-right font-semibold">{panchangam.yoga} · {panchangam.karana}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2">
                  <dt className="text-teak-soft">Rahu Kalam</dt>
                  <dd className="text-right font-semibold text-kumkum">{panchangam.rahuKalam}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2">
                  <dt className="text-teak-soft">Abhijit Muhurta</dt>
                  <dd className="text-right font-semibold text-tulasi">{panchangam.abhijit}</dd>
                </div>
              </dl>
              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="flex items-center justify-between rounded-xl bg-brass-soft px-3 py-2">
                  <span className="inline-flex items-center gap-1 text-teak-soft"><Sunrise size={14} className="text-brass" aria-hidden /> Sunrise</span>
                  <strong className="whitespace-nowrap">{panchangam.sunrise}</strong>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-brass-soft px-3 py-2">
                  <span className="inline-flex items-center gap-1 text-teak-soft"><Sunset size={14} className="text-brass" aria-hidden /> Sunset</span>
                  <strong className="whitespace-nowrap">{panchangam.sunset}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Upcoming Events */}
          <div className="card flex flex-col overflow-hidden shadow-sm">
            <div className="flex items-center justify-between border-b-2 border-brass bg-kumkum px-5 py-3.5 text-white">
              <h2 className="flex items-center gap-2 text-2xl text-white">
                <CalendarDays size={18} className="text-[#F4EBD3]" aria-hidden />
                Upcoming Events
              </h2>
              <Link href="/calendar" className="text-xs font-semibold text-[#F4EBD3] underline-offset-2 hover:underline">
                Calendar
              </Link>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <ul className="flex-1 divide-y divide-line">
                {upcoming.map((e) => (
                  <li key={e.id} className="flex items-start gap-3 py-3 first:pt-0">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-t-full border border-brass/60 bg-brass-soft">
                      <span className="text-[0.6rem] font-bold tracking-widest text-brass">{monthShort(e.start)}</span>
                      <span className="font-heading text-xl font-bold leading-none">{dayOfMonth(e.start)}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-snug text-teak">{e.title}</p>
                      <p className="mt-0.5 text-xs text-teak-soft">{e.timeLabel || e.category}</p>
                    </div>
                    {e.sponsorable && (
                      <Link
                        href={`/sevas?seva=${encodeURIComponent(e.title)}#request`}
                        className="shrink-0 rounded-full border border-brass px-2.5 py-1 text-xs font-semibold text-kumkum transition-colors hover:bg-brass-soft"
                      >
                        Sponsor
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <Link href="/calendar" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-kumkum hover:underline">
                View all festivals &amp; sync Google Calendar <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACHARYA PARAMPARA INVOCATION */}
      <Invocation />

      {/* 5. NEWSLETTER + DRESS CODE APPEAL */}
      <section className="container-page grid gap-8 pt-16 sm:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <DressCodeNotice />
        <div id="newsletter" className="rounded-2xl border border-brass/50 bg-white p-6 sm:p-8">
          <p className="eyebrow">Stay Connected</p>
          <h2 className="mt-1.5 text-3xl">Temple Newsletter</h2>
          <p className="mb-5 mt-2 text-sm leading-relaxed text-teak-soft">
            Please register your email address to be connected with temple and receive regular newsletters and events.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
