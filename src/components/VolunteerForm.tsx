"use client";

import { useRef, useState } from "react";
import { FormMessage, Honeypot, useJsonSubmit } from "./forms";
import { volunteerAreas } from "@/lib/sevas";

export function VolunteerForm() {
  const { state, submit } = useJsonSubmit("/api/volunteers");
  const [interests, setInterests] = useState<string[]>([]);
  const form = useRef<HTMLFormElement>(null);

  const toggle = (a: string) => setInterests((cur) => (cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const ok = await submit({
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      interests,
      availability: fd.get("availability"),
      notes: fd.get("notes"),
      website: fd.get("website"),
    });
    if (ok) {
      form.current?.reset();
      setInterests([]);
    }
  }

  return (
    <form ref={form} onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="v-name" className="label">Your name</label>
        <input id="v-name" name="name" required autoComplete="name" className="field" maxLength={100} />
      </div>
      <div>
        <label htmlFor="v-phone" className="label">Phone</label>
        <input id="v-phone" name="phone" type="tel" required autoComplete="tel" className="field" maxLength={30} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="v-email" className="label">Email</label>
        <input id="v-email" name="email" type="email" required autoComplete="email" className="field" maxLength={200} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="label">Where would you like to help?</legend>
        <div className="flex flex-wrap gap-2">
          {volunteerAreas.map((a) => (
            <button key={a} type="button" role="checkbox" aria-checked={interests.includes(a)} className="chip" onClick={() => toggle(a)}>
              {a}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="v-availability" className="label">Availability</label>
        <input id="v-availability" name="availability" placeholder="e.g. Weekend mornings" className="field" maxLength={300} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="v-notes" className="label">Anything else?</label>
        <textarea id="v-notes" name="notes" rows={3} className="field" maxLength={1000} />
      </div>
      <Honeypot />
      <div className="space-y-3 sm:col-span-2">
        <button type="submit" className="btn-primary" disabled={state.status === "loading"}>
          {state.status === "loading" ? "Sending…" : "Sign Me Up"}
        </button>
        <FormMessage state={state} success="Thank you for volunteering! A coordinator will reach out soon." />
      </div>
    </form>
  );
}
