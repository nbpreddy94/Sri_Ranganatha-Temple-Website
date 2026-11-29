import Link from "next/link";
import { CalendarDays, HandHeart, MapPinned, Clock } from "lucide-react";
import { mapsDirectionsUrl } from "@/lib/site";

const items = [
  { href: "/timings", label: "Timings", Icon: Clock, external: false },
  { href: "/sevas", label: "Sevas", Icon: CalendarDays, external: false },
  { href: "/donate", label: "Donate", Icon: HandHeart, external: false, primary: true },
  { href: mapsDirectionsUrl, label: "Directions", Icon: MapPinned, external: true },
] as const;

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map(({ href, label, Icon, external, ...rest }) => {
          const primary = "primary" in rest && rest.primary;
          const cls = "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-semibold";
          const inner = (
            <>
              <Icon size={20} aria-hidden className={primary ? "text-kumkum" : "text-brass"} />
              <span className={primary ? "text-kumkum" : "text-teak"}>{label}</span>
            </>
          );
          return (
            <li key={label}>
              {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link href={href} className={cls}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
