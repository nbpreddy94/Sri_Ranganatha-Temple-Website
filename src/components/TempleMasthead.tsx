import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { fullAddress, mapsDirectionsUrl, temple } from "@/lib/site";

/**
 * Architectural temple masthead banner above the sticky navigation bar.
 * Built in the "Temple Stone & Brass" palette (Limestone #F9F6F0, Antique Brass #B8860B, Sacred Kumkum #9B2226).
 */
export function TempleMasthead() {
  return (
    <div className="no-print relative overflow-hidden border-b border-brass/40 bg-gradient-to-b from-[#F4EBD3] via-[#F9F6F0] to-[#F3E8CE]">
      {/* Subtle carved temple stone vertical architectural pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(184,134,11,0.18), transparent 65%), repeating-linear-gradient(90deg, transparent 0 63px, rgba(184,134,11,0.10) 63px 64px)",
        }}
      />
      <div className="h-1 w-full bg-gradient-to-r from-brass/30 via-brass to-brass/30" aria-hidden />

      <div className="container-page relative flex items-center justify-between gap-4 py-3.5 sm:py-5">
        {/* Left deity crest + ESTD in 1998 */}
        <Link
          href="/"
          className="hidden shrink-0 flex-col items-center gap-1.5 md:flex"
          aria-label="Sri Ranganatha Temple home"
        >
          <div className="rounded-t-full border-2 border-brass bg-white p-1 shadow-sm">
            <BrandMark className="h-16 w-16 !border-0 lg:h-20 lg:w-20" />
          </div>
          <span className="whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.14em] text-teak">
            ESTD in 1998
          </span>
        </Link>

        {/* Center temple title & contact details */}
        <div className="flex flex-1 flex-col items-center text-center">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex shrink-0 flex-col items-center md:hidden" aria-label="Sri Ranganatha Temple home">
              <BrandMark className="h-11 w-11 shrink-0" />
              <span className="mt-0.5 whitespace-nowrap text-[0.52rem] font-bold uppercase tracking-wider text-teak">
                ESTD in 1998
              </span>
            </Link>
            <div>
              <p className="hidden items-center justify-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass sm:flex">
                <span className="h-px w-8 bg-brass/60" aria-hidden />
                Om Namo Narayanaya
                <span className="h-px w-8 bg-brass/60" aria-hidden />
              </p>
              <Link href="/" className="block">
                <span className="font-heading text-2xl font-bold tracking-[0.04em] text-kumkum sm:text-4xl lg:text-[2.75rem] lg:leading-none">
                  SRI RANGANATHA TEMPLE
                </span>
              </Link>
            </div>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-teak sm:text-sm">
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-kumkum"
            >
              <MapPin size={13} className="shrink-0 text-brass" aria-hidden />
              {fullAddress}
            </a>
            <span className="hidden text-brass/60 sm:inline" aria-hidden>•</span>
            <a href={temple.phoneHref} className="inline-flex items-center gap-1 font-medium hover:text-kumkum">
              <Phone size={13} className="shrink-0 text-brass" aria-hidden />
              {temple.phone}
            </a>
            <span className="hidden text-brass/60 md:inline" aria-hidden>•</span>
            <a href={`mailto:${temple.email}`} className="hidden items-center gap-1 hover:text-kumkum md:inline-flex">
              <Mail size={13} className="shrink-0 text-brass" aria-hidden />
              {temple.email}
            </a>
          </div>

          <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-brass/60 bg-white/85 px-3.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-teak shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-kumkum" aria-hidden />
            No Ticket System • Yatha Shakthi • Equal Darshan for All
          </p>
        </div>

        {/* Right mirrored deity crest + ESTD in 1998 */}
        <div className="hidden shrink-0 flex-col items-center gap-1.5 md:flex" aria-hidden="true">
          <div className="rounded-t-full border-2 border-brass bg-white p-1 shadow-sm">
            <BrandMark className="h-16 w-16 !border-0 lg:h-20 lg:w-20" />
          </div>
          <span className="whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.14em] text-teak">
            ESTD in 1998
          </span>
        </div>
      </div>
    </div>
  );
}
