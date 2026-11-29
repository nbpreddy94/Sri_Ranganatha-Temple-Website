import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./BrandIcons";
import { fullAddress, mapsDirectionsUrl, nav, social, temple } from "@/lib/site";
import { hoursTable } from "@/lib/hours";

export function SiteFooter() {
  return (
    <footer className="no-print mt-24 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10" />
            <p className="font-heading text-2xl font-bold">Sri Ranganatha Temple</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-teak-soft">
            No Ticket System • Yatha Shakthi. Equal darshan for all; every offering is voluntary.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-xl">Visit</h2>
          <address className="mt-3 space-y-2 text-sm not-italic text-teak-soft">
            <p className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brass" aria-hidden />
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-kumkum">
                {fullAddress}
              </a>
            </p>
            <p className="flex gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-brass" aria-hidden />
              <a href={temple.phoneHref} className="hover:text-kumkum">{temple.phone}</a>
            </p>
            <p className="flex gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-brass" aria-hidden />
              <a href={`mailto:${temple.email}`} className="hover:text-kumkum">{temple.email}</a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="font-heading text-xl">Hours (ET)</h2>
          <dl className="mt-3 space-y-3 text-sm text-teak-soft">
            {hoursTable.map((h) => (
              <div key={h.days}>
                <dt className="font-medium text-teak">{h.days}</dt>
                {h.times.map((t) => (
                  <dd key={t}>{t}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-heading text-xl">Explore</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-teak-soft">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-kumkum">{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/sevas#volunteer" className="hover:text-kumkum">Volunteer</Link>
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-line p-2.5 text-teak hover:border-brass hover:text-kumkum">
              <FacebookIcon />
            </a>
            <a href={social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-full border border-line p-2.5 text-teak hover:border-brass hover:text-kumkum">
              <YouTubeIcon />
            </a>
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-line p-2.5 text-teak hover:border-brass hover:text-kumkum">
                <InstagramIcon />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-page py-5 text-xs text-teak-soft">
          © {new Date().getFullYear()} Sri Ranganatha Temple, Pomona NY. A 501(c)(3) non-profit organization
          {temple.ein ? ` · EIN ${temple.ein}` : ""}. Contributions are tax-deductible to the extent allowed by law.
        </p>
      </div>
    </footer>
  );
}
