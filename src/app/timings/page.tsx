import type { Metadata } from "next";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { LiveStatusBadge } from "@/components/LiveStatusBadge";
import { PageIntro, YathaShakthiBadge } from "@/components/ui";
import { getPanchangamOverride, getSchedule } from "@/lib/cms";
import type { ScheduleItem } from "@/lib/cms/types";
import { hoursTable } from "@/lib/hours";
import { getPanchangam } from "@/lib/panchangam";

export const metadata: Metadata = {
  title: "Temple Timings & Today's Panchangam",
  description:
    "Sri Ranganatha Temple hours: Mon–Fri 8 AM–12 PM & 4–8 PM ET; weekends and public holidays 8 AM–8 PM ET. Daily pooja schedule, weekend specials, monthly Thirumanjanam and today's Panchangam.",
  alternates: { canonical: "/timings" },
};

// "Today" must be computed per request (Eastern Time), so this page is rendered on demand.
export const dynamic = "force-dynamic";

function ScheduleList({ title, items, id }: { title: string; items: ScheduleItem[]; id: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={id} className="card p-6 sm:p-8">
      <h2 id={id} className="text-3xl">{title}</h2>
      <ol className="mt-5 divide-y divide-line">
        {items.map((i) => (
          <li key={i.id} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <span className="text-sm font-bold text-kumkum">{i.time}</span>
            <span>
              <span className="block font-medium">{i.title}</span>
              {i.notes && <span className="block text-sm text-teak-soft">{i.notes}</span>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line/70 py-2.5 last:border-0">
      <dt className="text-sm text-teak-soft">{label}</dt>
      <dd className="text-right text-sm font-semibold">{value}</dd>
    </div>
  );
}

export default async function TimingsPage() {
  const [{ data: schedule, source }, override] = await Promise.all([getSchedule(), getPanchangamOverride()]);
  const p = getPanchangam();
  const tithi = override?.tithi || `${p.paksha} ${p.tithi}`;
  const nakshatra = override?.nakshatra || p.nakshatra;

  return (
    <>
      <PageIntro eyebrow="Timings" title="Temple Hours & Daily Schedule">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <LiveStatusBadge className="!text-base" />
          <YathaShakthiBadge />
        </div>
      </PageIntro>

      <div className="container-page space-y-8 pt-10">
        <section aria-labelledby="hours-title" className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
          <div className="card p-6 sm:p-8">
            <h2 id="hours-title" className="text-3xl">Opening hours</h2>
            <p className="mt-1 text-sm text-teak-soft">All times Eastern (ET)</p>
            <dl className="mt-5 space-y-5">
              {hoursTable.map((h) => (
                <div key={h.days}>
                  <dt className="font-semibold">{h.days}</dt>
                  {h.times.map((t) => (
                    <dd key={t} className="text-lg text-kumkum">{t}</dd>
                  ))}
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-teak-soft">
              Public holidays follow weekend hours. Special festival days may extend hours — see the calendar.
            </p>
          </div>

          {/* PANCHANGAM */}
          <div className="rounded-2xl border border-brass/50 bg-white p-6 sm:p-8" aria-labelledby="panchangam-title">
            <p className="eyebrow">{p.dateLabel}</p>
            <h2 id="panchangam-title" className="mt-1 text-3xl">Today&apos;s Panchangam</h2>
            {p.isEkadashi && (
              <p className="mt-3 inline-block rounded-full bg-tulasi-soft px-3 py-1 text-xs font-bold text-tulasi">Ekadashi today</p>
            )}
            <dl className="mt-4">
              <Row label="Vara" value={p.vara} />
              <Row label="Tithi (at sunrise)" value={tithi} />
              <Row label="Nakshatra" value={nakshatra} />
              <Row label="Yoga" value={p.yoga} />
              <Row label="Karana" value={p.karana} />
            </dl>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="flex flex-col gap-1 rounded-xl bg-brass-soft p-3 sm:flex-row sm:items-center sm:gap-2">
                <span className="inline-flex items-center gap-1.5 text-teak-soft"><Sunrise size={17} className="shrink-0 text-brass" aria-hidden /> Sunrise</span>
                <b className="whitespace-nowrap sm:ml-auto">{p.sunrise}</b>
              </div>
              <div className="flex flex-col gap-1 rounded-xl bg-brass-soft p-3 sm:flex-row sm:items-center sm:gap-2">
                <span className="inline-flex items-center gap-1.5 text-teak-soft"><Sunset size={17} className="shrink-0 text-brass" aria-hidden /> Sunset</span>
                <b className="whitespace-nowrap sm:ml-auto">{p.sunset}</b>
              </div>
            </div>
            <dl className="mt-3">
              <Row label="Abhijit Muhurta" value={p.abhijit} />
              <Row label="Rahu Kalam" value={p.rahuKalam} />
              <Row label="Yamagandam" value={p.yamagandam} />
            </dl>
            {override?.notes && <p className="mt-3 rounded-xl bg-limestone p-3 text-sm">{override.notes}</p>}
            <p className="mt-4 flex items-start gap-2 text-xs text-teak-soft">
              {p.paksha === "Shukla" ? <Sun size={14} className="mt-px shrink-0" aria-hidden /> : <Moon size={14} className="mt-px shrink-0" aria-hidden />}
              Calculated for Pomona, NY at local sunrise. Close to a tithi or nakshatra boundary, the printed almanac may differ — the temple&apos;s announcement prevails.
            </p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <ScheduleList id="daily" title="Daily Pooja Schedule" items={schedule.filter((s) => s.kind === "daily")} />
          <ScheduleList id="weekend" title="Weekend Specials" items={schedule.filter((s) => s.kind === "weekend")} />
        </div>
        <ScheduleList id="monthly" title="Monthly Thirumanjanam & Observances" items={schedule.filter((s) => s.kind === "monthly")} />

        {source === "mock" && (
          <p className="rounded-xl border border-line bg-white p-4 text-sm text-teak-soft">
            The pooja times shown are a sample schedule until the temple publishes its own. Please call the office to confirm a specific pooja time.
          </p>
        )}
      </div>
    </>
  );
}
