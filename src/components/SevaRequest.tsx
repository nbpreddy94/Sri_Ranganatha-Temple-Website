"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { FormMessage, Honeypot, useJsonSubmit } from "./forms";
import {
  categoryLabels,
  categoryToRequestType,
  requestTypeLabels,
  sevas,
  traditionalAttireSevas,
  type RequestType,
  type SevaCategory,
} from "@/lib/sevas";

type Filter = "all" | SevaCategory;

export function SevaRequest({ initialSeva = "", initialType }: { initialSeva?: string; initialType?: RequestType }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [requestType, setRequestType] = useState<RequestType>(initialType ?? "temple-seva");
  const [sevaName, setSevaName] = useState(initialSeva || (initialType === "hall-rental" ? "Hall rental inquiry" : ""));
  const [minDate, setMinDate] = useState<string | undefined>();
  const nameRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { state, submit } = useJsonSubmit("/api/bookings");

  useEffect(() => {
    // Today's date in Eastern Time (en-CA formats as YYYY-MM-DD)
    setMinDate(new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date()));
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sevas.filter(
      (s) => (filter === "all" || s.category === filter) && (!q || `${s.name} ${s.description}`.toLowerCase().includes(q)),
    );
  }, [filter, query]);

  function choose(name: string, category: SevaCategory) {
    setRequestType(categoryToRequestType[category]);
    setSevaName(name);
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 500);
  }

  const showAttire = traditionalAttireSevas.some((n) => sevaName.toLowerCase().includes(n.toLowerCase().split(" ")[0]));
  const suggestions = sevas.filter((s) => categoryToRequestType[s.category] === requestType);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const ok = await submit({
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      requestType,
      sevaName,
      preferredDate: fd.get("preferredDate"),
      preferredTime: fd.get("preferredTime"),
      address: fd.get("address"),
      attendees: fd.get("attendees") || undefined,
      notes: fd.get("notes"),
      website: fd.get("website"),
    });
    if (ok) formRef.current?.reset();
  }

  const filters: Array<{ id: Filter; label: string }> = [
    { id: "all", label: "All" },
    { id: "temple", label: categoryLabels.temple },
    { id: "vahana", label: categoryLabels.vahana },
    { id: "home", label: categoryLabels.home },
  ];

  return (
    <>
      <section className="container-page pt-12" aria-labelledby="catalog-title">
        <h2 id="catalog-title" className="text-4xl">Browse Sevas</h2>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter sevas" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative sm:w-72">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-teak-soft" aria-hidden />
            <label htmlFor="seva-search" className="sr-only">Search sevas</label>
            <input id="seva-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search sevas…" className="field !pl-10" />
          </div>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((s) => (
            <li key={s.name} className="card flex flex-col p-5">
              <span className="text-[0.7rem] font-bold uppercase tracking-widest text-brass">{categoryLabels[s.category]}</span>
              <h3 className="mt-1.5 text-2xl">{s.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-teak-soft">{s.description}</p>
              {s.traditionalAttire && <p className="mt-3 text-xs font-medium text-kumkum">Traditional attire requested</p>}
              <button type="button" onClick={() => choose(s.name, s.category)} className="btn-secondary mt-4 self-start">
                Request this seva
              </button>
            </li>
          ))}
          {visible.length === 0 && <li className="text-sm text-teak-soft">No sevas match your search. Use “Other” in the form below.</li>}
        </ul>
      </section>

      <section id="request" className="container-page pt-16" aria-labelledby="request-title">
        <div className="card mx-auto max-w-3xl p-6 sm:p-9">
          <p className="eyebrow">Request Form</p>
          <h2 id="request-title" className="mt-1 text-4xl">Book a Pooja or Home Priest</h2>
          <p className="mt-3 text-sm leading-relaxed text-teak-soft">
            Submit a request and the temple office will contact you to confirm the date, priest and preparations.
            Offerings are voluntary — <strong>Yatha Shakthi</strong>.
          </p>

          <form ref={formRef} onSubmit={onSubmit} className="relative mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="requestType" className="label">Request type</label>
              <select id="requestType" className="field" value={requestType} onChange={(e) => setRequestType(e.target.value as RequestType)}>
                {Object.entries(requestTypeLabels).map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sevaName" className="label">Seva / ceremony</label>
              <input id="sevaName" required className="field" list="seva-options" value={sevaName} onChange={(e) => setSevaName(e.target.value)} placeholder="e.g. Archana, Griha Pravesam" maxLength={120} />
              <datalist id="seva-options">
                {suggestions.map((s) => (
                  <option key={s.name} value={s.name} />
                ))}
              </datalist>
            </div>

            {showAttire && (
              <p className="rounded-xl border border-brass/50 bg-brass-soft px-4 py-3 text-sm sm:col-span-2">
                <strong>Appeal to Devotees:</strong> for this ceremony please wear traditional attire — sarees for women; dhotis &amp; angavastrams for men.
              </p>
            )}

            <div>
              <label htmlFor="name" className="label">Your name</label>
              <input ref={nameRef} id="name" name="name" required autoComplete="name" className="field" maxLength={100} />
            </div>
            <div>
              <label htmlFor="phone" className="label">Phone</label>
              <input id="phone" name="phone" type="tel" required autoComplete="tel" className="field" maxLength={30} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className="label">Email (for your confirmation)</label>
              <input id="email" name="email" type="email" required autoComplete="email" className="field" maxLength={200} />
            </div>
            <div>
              <label htmlFor="preferredDate" className="label">Preferred date</label>
              <input id="preferredDate" name="preferredDate" type="date" required min={minDate} className="field" />
            </div>
            <div>
              <label htmlFor="preferredTime" className="label">Preferred time</label>
              <select id="preferredTime" name="preferredTime" className="field" defaultValue="">
                <option value="">No preference</option>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </div>
            {requestType === "home-priest" && (
              <div className="sm:col-span-2">
                <label htmlFor="address" className="label">Home address for the visit</label>
                <input id="address" name="address" required autoComplete="street-address" className="field" maxLength={300} />
              </div>
            )}
            <div>
              <label htmlFor="attendees" className="label">Expected guests (optional)</label>
              <input id="attendees" name="attendees" type="number" min={1} max={500} className="field" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="label">Notes (gotram, nakshatra, special requests)</label>
              <textarea id="notes" name="notes" rows={4} className="field" maxLength={1500} />
            </div>
            <Honeypot />
            <div className="space-y-3 sm:col-span-2">
              <button type="submit" className="btn-primary" disabled={state.status === "loading"}>
                {state.status === "loading" ? "Sending…" : "Send Request"}
              </button>
              <FormMessage state={state} success="Thank you! Your request was received — check your email for an acknowledgment. The temple office will contact you to confirm." />
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
