import type { Metadata } from "next";
import { Building2, Clock, Compass, ExternalLink, MapPin, MapPinned, Mountain, ParkingCircle, Phone } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { DirectionsTabs } from "@/components/DirectionsTabs";
import { DressCodeNotice } from "@/components/DressCodeNotice";
import { PageIntro } from "@/components/ui";
import { fullAddress, mapsDirectionsUrl, mapsEmbedUrl, temple } from "@/lib/site";
import { hoursTable } from "@/lib/hours";
import { accommodations, attractions, nearbyHighlights, parking } from "@/lib/visit";

export const metadata: Metadata = {
  title: "Visit – Temple Directions, Accommodations & Nearby Attractions",
  description:
    "Directions to Sri Ranganatha Temple (8 Ladentown Road, Pomona NY 10970) from NJ, NYC, Westchester, Boston & CT, nearby hotels, attractions, parking, and dress code.",
  alternates: { canonical: "/visit" },
};

export default function VisitPage() {
  return (
    <>
      <PageIntro eyebrow="Help & Visit" title="Plan Your Visit">
        <address className="not-italic">{fullAddress}</address>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPinned size={16} aria-hidden /> Open in Google Maps
          </a>
          <CopyButton value={fullAddress} label="Copy address" copiedLabel="Address copied" />
          <a href={temple.phoneHref} className="btn-ghost">{temple.phone}</a>
        </div>
      </PageIntro>

      {/* Quick section navigation */}
      <nav aria-label="Visit sections" className="border-b border-line bg-surface">
        <div className="container-page flex flex-wrap gap-2 py-3">
          <a href="#directions" className="chip hover:bg-brass-soft">
            Temple Directions
          </a>
          <a href="#accommodations" className="chip hover:bg-brass-soft">
            Accommodations
          </a>
          <a href="#attractions" className="chip hover:bg-brass-soft">
            Nearby Attractions
          </a>
          <a href="#parking-hours" className="chip hover:bg-brass-soft">
            Parking &amp; Hours
          </a>
        </div>
      </nav>

      <div className="container-page space-y-16 pt-10">
        {/* 1. TEMPLE DIRECTIONS */}
        <section id="directions" className="space-y-6" aria-labelledby="route-title">
          <div>
            <p className="eyebrow">Getting Here</p>
            <h2 id="route-title" className="mt-1 text-4xl">Temple Directions</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-teak-soft sm:text-base">
              Recommended directions for devotees visiting the temple from New York, New Jersey and Connecticut areas:
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <DirectionsTabs />
            </div>
            <div className="overflow-hidden rounded-2xl border border-line bg-white">
              <iframe
                title="Map showing Sri Ranganatha Temple"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 lg:h-full lg:min-h-[30rem]"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* 2. PARKING & HOURS */}
        <section id="parking-hours" className="grid gap-6 md:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <h2 className="flex items-center gap-3 text-3xl">
              <ParkingCircle className="text-brass" aria-hidden /> Parking
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-teak-soft">
              {parking.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="text-3xl">Hours (ET)</h2>
            <dl className="mt-4 space-y-4">
              {hoursTable.map((h) => (
                <div key={h.days}>
                  <dt className="font-semibold">{h.days}</dt>
                  {h.times.map((t) => (
                    <dd key={t} className="text-kumkum">{t}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3. ACCOMMODATIONS */}
        <section id="accommodations" aria-labelledby="accommodations-title" className="space-y-6 border-t border-line pt-14">
          <div>
            <p className="eyebrow">Where to Stay</p>
            <h2 id="accommodations-title" className="mt-1 flex items-center gap-3 text-4xl">
              <Building2 size={28} className="text-brass" aria-hidden />
              <span>Accommodations</span>
            </h2>
            <p className="mt-2 text-sm text-teak-soft sm:text-base">Accommodations near the Temple:</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {accommodations.map((hotel) => (
              <article key={hotel.name} className="card flex flex-col justify-between p-6">
                <div>
                  <h3 className="text-2xl text-kumkum">{hotel.name}</h3>
                  <address className="mt-3 space-y-1.5 text-sm not-italic text-teak-soft">
                    <p className="flex items-start gap-2">
                      <MapPin size={15} className="mt-0.5 shrink-0 text-brass" aria-hidden />
                      <span>
                        {hotel.street}
                        <br />
                        {hotel.cityStateZip}
                      </span>
                    </p>
                    {hotel.phone && hotel.phoneHref && (
                      <p className="flex items-center gap-2">
                        <Phone size={15} className="shrink-0 text-brass" aria-hidden />
                        <a href={hotel.phoneHref} className="font-medium text-teak hover:text-kumkum hover:underline">
                          {hotel.phone}
                        </a>
                      </p>
                    )}
                  </address>
                  {hotel.specialNote && (
                    <p className="mt-4 rounded-xl border border-brass/40 bg-brass-soft/65 px-3.5 py-2.5 text-xs leading-relaxed text-teak">
                      {hotel.specialNote}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-2">
                  <a
                    href={hotel.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-kumkum px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark"
                  >
                    {hotel.websiteLabel}
                    <ExternalLink size={13} aria-hidden />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="rounded-xl border border-brass/40 bg-brass-soft/50 px-5 py-3.5 text-sm text-teak">
            <strong>Note:</strong> For all special events and temple celebrations, accommodations may be available near
            the temple. Please contact the temple staff at{" "}
            <a href={temple.phoneHref} className="font-semibold text-kumkum hover:underline">
              {temple.phone}
            </a>{" "}
            for further details.
          </p>
        </section>

        {/* 4. NEARBY ATTRACTIONS */}
        <section id="attractions" aria-labelledby="attractions-title" className="space-y-6 border-t border-line pt-14">
          <div>
            <p className="eyebrow">Hudson Valley</p>
            <h2 id="attractions-title" className="mt-1 flex items-center gap-3 text-4xl">
              <Mountain size={28} className="text-brass" aria-hidden />
              <span>Nearby Attractions</span>
            </h2>
            <div className="mt-3 max-w-4xl space-y-2.5 text-sm leading-relaxed text-teak-soft sm:text-base">
              <p>
                The temple is situated in the scenic Hudson Valley amid picturesque lakes and mountains. If you came
                driving along the Palisades Interstate Parkway to the temple, you would have already realized how
                beautiful and scenic the area is! There is nature abound in the area which is such a blessing.
              </p>
              <p className="font-medium text-teak">Make your trip to the temple memorable and enjoyable!</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {nearbyHighlights.map((spot) => (
                <span
                  key={spot}
                  className="rounded-full border border-brass/40 bg-brass-soft/60 px-3.5 py-1 text-xs font-semibold text-teak"
                >
                  {spot}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {attractions.map((place) => (
              <article key={place.name} className="card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-brass-soft/65 px-6 py-4">
                  <div>
                    <h3 className="text-2xl text-kumkum">{place.name}</h3>
                    <p className="mt-0.5 text-xs font-medium text-teak-soft sm:text-sm">{place.tagline}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-teak">
                      <Compass size={13} className="text-brass" aria-hidden />
                      {place.distance}
                    </span>
                    {place.driveTime && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-teak">
                        <Clock size={13} className="text-brass" aria-hidden />
                        {place.driveTime}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-3 p-6 text-sm leading-relaxed text-teak-soft">
                  {(place.address || place.phone) && (
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 border-b border-line/70 pb-3 text-xs text-teak">
                      {place.address && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-brass" aria-hidden />
                          {place.address}
                        </span>
                      )}
                      {place.phone && place.phoneHref && (
                        <a href={place.phoneHref} className="inline-flex items-center gap-1.5 font-semibold hover:text-kumkum">
                          <Phone size={14} className="text-brass" aria-hidden />
                          {place.phone}
                        </a>
                      )}
                    </div>
                  )}

                  {place.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}

                  {place.directions && (
                    <div className="rounded-xl border border-line bg-limestone p-4 text-xs leading-relaxed text-teak sm:text-sm">
                      <strong className="text-kumkum">Reaching there: </strong>
                      {place.directions}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <DressCodeNotice />
      </div>
    </>
  );
}
