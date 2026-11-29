"use client";

import { useRef } from "react";
import { FormMessage, Honeypot, useJsonSubmit } from "./forms";

export function NewsletterForm() {
  const { state, submit } = useJsonSubmit("/api/newsletter");
  const form = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const ok = await submit({
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      website: fd.get("website"),
    });
    if (ok) form.current?.reset();
  }

  return (
    <form ref={form} onSubmit={onSubmit} className="relative space-y-3" noValidate>
      <div>
        <label htmlFor="newsletter-first-name" className="sr-only">First Name</label>
        <input
          id="newsletter-first-name"
          name="firstName"
          type="text"
          required
          autoComplete="given-name"
          placeholder="First Name*"
          className="field"
        />
      </div>
      <div>
        <label htmlFor="newsletter-last-name" className="sr-only">Last Name</label>
        <input
          id="newsletter-last-name"
          name="lastName"
          type="text"
          required
          autoComplete="family-name"
          placeholder="Last Name*"
          className="field"
        />
      </div>
      <div>
        <label htmlFor="newsletter-email" className="sr-only">Email</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email*"
          className="field"
        />
      </div>
      <div>
        <label htmlFor="newsletter-phone" className="sr-only">Phone</label>
        <input
          id="newsletter-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Phone"
          className="field"
        />
      </div>
      <button
        type="submit"
        disabled={state.status === "loading"}
        className="w-full rounded-xl bg-kumkum px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-kumkum-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state.status === "loading" ? "Submitting…" : "Submit"}
      </button>
      <Honeypot />
      <FormMessage state={state} success="Thank you! You're subscribed to temple updates." />
    </form>
  );
}
