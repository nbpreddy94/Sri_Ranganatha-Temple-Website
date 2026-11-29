import { Phone } from "lucide-react";
import { LiveStatusBadge } from "./LiveStatusBadge";
import { temple } from "@/lib/site";

export function HoursBar() {
  return (
    <div className="no-print border-b border-line bg-surface">
      <div className="container-page flex min-h-10 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-xs">
        <LiveStatusBadge />
        <p className="hidden text-teak-soft lg:block">
          Mon–Fri 8 AM–12 PM &amp; 4–8 PM · Weekends &amp; holidays 8 AM–8 PM (ET)
        </p>
        <a href={temple.phoneHref} className="inline-flex items-center gap-1.5 font-medium text-teak hover:text-kumkum">
          <Phone size={13} aria-hidden /> {temple.phone}
        </a>
      </div>
    </div>
  );
}
