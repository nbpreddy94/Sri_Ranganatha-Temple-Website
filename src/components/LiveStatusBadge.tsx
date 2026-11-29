"use client";

import { useEffect, useState } from "react";
import { getTempleStatus, type TempleStatus } from "@/lib/hours";

/**
 * Live Eastern-Time status. Renders a stable placeholder on the server and first client paint
 * (no hydration mismatch), then computes the real status and refreshes every 30 seconds.
 */
export function LiveStatusBadge({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<TempleStatus | null>(null);

  useEffect(() => {
    const tick = () => setStatus(getTempleStatus());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!status) {
    return (
      <span className={`inline-flex items-center gap-2 text-sm text-teak-soft ${className}`} aria-busy="true">
        <span className="h-2 w-2 rounded-full bg-line" />
        Checking temple hours…
      </span>
    );
  }

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 text-sm font-semibold ${status.open ? "text-tulasi" : "text-teak-soft"} ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tulasi opacity-60" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${status.open ? "bg-tulasi" : "bg-teak-soft/60"}`} />
      </span>
      {status.label}
      {status.holiday && <span className="font-normal text-teak-soft">({status.holiday})</span>}
    </span>
  );
}
