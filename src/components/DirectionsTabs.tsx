"use client";

import { useState } from "react";
import { Car, ExternalLink } from "lucide-react";
import { routes } from "@/lib/visit";

export function DirectionsTabs() {
  const [active, setActive] = useState(routes[0].id);
  const route = routes.find((r) => r.id === active)!;

  return (
    <div>
      <div role="tablist" aria-label="Choose your route" className="flex flex-wrap gap-2">
        {routes.map((r) => (
          <button
            key={r.id}
            role="tab"
            id={`route-tab-${r.id}`}
            aria-selected={active === r.id}
            aria-controls="route-panel"
            onClick={() => setActive(r.id)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
              active === r.id ? "border-kumkum bg-kumkum text-white" : "border-line bg-white hover:border-brass"
            }`}
          >
            <Car size={16} aria-hidden /> {r.label}
          </button>
        ))}
      </div>

      <div id="route-panel" role="tabpanel" aria-labelledby={`route-tab-${route.id}`} className="card mt-5 p-6 sm:p-8">
        <p className="text-sm text-teak-soft">{route.summary}</p>
        <ol className="mt-5 space-y-4">
          {route.steps.map((s, i) => (
            <li key={s} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brass bg-brass-soft font-heading text-lg font-bold">
                {i + 1}
              </span>
              <span className="pt-1 text-sm leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-start gap-2 text-xs text-teak-soft">
          <ExternalLink size={14} className="mt-px shrink-0" aria-hidden />
          Route overview only — traffic and road work change. Use the Google Maps button for live turn-by-turn directions.
        </p>
      </div>
    </div>
  );
}
