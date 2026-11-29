"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Printer, RotateCcw } from "lucide-react";
import { poojaLists } from "@/lib/samigiri";

const STORAGE_KEY = "samigiri-checked-v1";

export function SamigiriChecklist() {
  const [activeId, setActiveId] = useState(poojaLists[0].id);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const persist = (next: Record<string, boolean>) => {
    setChecked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const list = poojaLists.find((p) => p.id === activeId)!;
  const keyFor = (i: number) => `${list.id}:${i}`;
  const done = list.bring.filter((_, i) => checked[keyFor(i)]).length;
  const pct = Math.round((done / list.bring.length) * 100);

  return (
    <div>
      <div role="group" aria-label="Pooja type" className="no-print flex flex-wrap gap-2">
        {poojaLists.map((p) => (
          <button key={p.id} aria-pressed={activeId === p.id} className="chip" onClick={() => setActiveId(p.id)}>
            {p.label}
          </button>
        ))}
      </div>

      <h2 className="mt-8 hidden text-3xl print:block">Pooja Samigiri – {list.label}</h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card print-card p-6 sm:p-7" aria-labelledby="bring-title">
          <div className="flex items-center justify-between gap-3">
            <h2 id="bring-title" className="text-3xl">Please bring</h2>
            <span className="rounded-full bg-brass-soft px-3 py-1 text-xs font-bold text-teak" aria-live="polite">
              {done} / {list.bring.length} packed
            </span>
          </div>
          <div className="no-print mt-3 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden>
            <div className="h-full rounded-full bg-tulasi transition-all" style={{ width: `${pct}%` }} />
          </div>
          <ul className="mt-5 space-y-2.5">
            {list.bring.map((item, i) => {
              const id = `item-${list.id}-${i}`;
              return (
                <li key={id}>
                  <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-limestone">
                    <input
                      id={id}
                      type="checkbox"
                      checked={!!checked[keyFor(i)]}
                      onChange={(e) => persist({ ...checked, [keyFor(i)]: e.target.checked })}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#2D6A4F]"
                    />
                    <span className={`text-sm leading-relaxed ${checked[keyFor(i)] ? "text-teak-soft line-through" : ""}`}>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card print-card border-tulasi/30 p-6 sm:p-7" aria-labelledby="temple-title">
          <h2 id="temple-title" className="text-3xl">Temple provides</h2>
          <ul className="mt-5 space-y-3">
            {list.temple.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                <CheckCircle2 size={20} className="mt-px shrink-0 text-tulasi" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          {list.note && <p className="mt-5 rounded-xl bg-brass-soft p-3.5 text-sm">{list.note}</p>}
        </section>
      </div>

      <p className="mt-6 text-sm text-teak-soft">
        This is a general guide. Practices vary by ceremony and family tradition — please confirm with the temple office if unsure.
      </p>

      <div className="no-print mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={() => window.print()}>
          <Printer size={16} aria-hidden /> Print checklist
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => persist(Object.fromEntries(Object.entries(checked).filter(([k]) => !k.startsWith(`${list.id}:`))))}
        >
          <RotateCcw size={16} aria-hidden /> Reset this list
        </button>
      </div>
    </div>
  );
}
