"use client";

import { useState } from "react";
import { Banknote, CreditCard, Landmark, ShieldCheck } from "lucide-react";
import { PayPalPanel } from "./PayPalPanel";
import { ZellePanel } from "./ZellePanel";
import { funds, type FundId } from "@/lib/site";

export interface DonorForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  anonymous: boolean;
}

const presets = [25, 51, 101, 251, 501];
type Tab = "card" | "paypal" | "zelle";

const tabs: Array<{ id: Tab; label: string; Icon: typeof CreditCard }> = [
  { id: "card", label: "Card · Apple/Google Pay · ACH", Icon: CreditCard },
  { id: "paypal", label: "PayPal & Venmo", Icon: Banknote },
  { id: "zelle", label: "Zelle", Icon: Landmark },
];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DonateHub({ initialFund, canceled }: { initialFund: FundId; canceled: boolean }) {
  const [fund, setFund] = useState<FundId>(initialFund);
  const [amount, setAmount] = useState<number>(101);
  const [custom, setCustom] = useState("");
  const [tab, setTab] = useState<Tab>("card");
  const [donor, setDonor] = useState<DonorForm>({ name: "", email: "", phone: "", address: "", anonymous: false });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const fundLabel = funds.find((f) => f.id === fund)!.label;
  const set = <K extends keyof DonorForm>(k: K, v: DonorForm[K]) => setDonor((d) => ({ ...d, [k]: v }));

  function validate(): string | null {
    if (!Number.isFinite(amount) || amount < 1) return "Please choose or enter an amount of at least $1.";
    if (amount > 100000) return "For gifts above $100,000, please contact the temple office.";
    if (donor.name.trim().length < 2) return "Please enter your name (needed for your tax receipt).";
    if (!emailRe.test(donor.email.trim())) return "Please enter a valid email address for your receipt.";
    return null;
  }

  async function stripeCheckout() {
    const err = validate();
    setError(err);
    if (err) return;
    setBusy(true);
    try {
      const res = await fetch("/api/donations/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, fund, ...donor, name: donor.name.trim(), email: donor.email.trim() }),
      });
      const data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try another method.");
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
      <div className="space-y-8">
        {canceled && (
          <p role="status" className="rounded-xl border border-brass/50 bg-brass-soft p-4 text-sm">
            Checkout was canceled — no payment was taken. You can try again below.
          </p>
        )}

        {/* 1. Fund */}
        <section className="card p-6 sm:p-8" aria-labelledby="fund-title">
          <h2 id="fund-title" className="text-3xl"><span className="text-brass">1.</span> Choose a fund</h2>
          <div role="radiogroup" aria-labelledby="fund-title" className="mt-5 grid gap-3 sm:grid-cols-2">
            {funds.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={fund === f.id}
                onClick={() => setFund(f.id)}
                className={`rounded-xl border p-4 text-left transition-colors ${fund === f.id ? "border-brass bg-brass-soft" : "border-line bg-white hover:border-brass/60"}`}
              >
                <span className="block font-semibold">{f.label}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-teak-soft">{f.blurb}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 2. Amount */}
        <section className="card p-6 sm:p-8" aria-labelledby="amount-title">
          <h2 id="amount-title" className="text-3xl"><span className="text-brass">2.</span> Your offering</h2>
          <p className="mt-1 text-sm text-teak-soft">Yatha Shakthi — give what feels right. No minimums, no tickets.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                className="chip !min-h-11 !px-5 text-base"
                aria-pressed={!custom && amount === p}
                onClick={() => {
                  setAmount(p);
                  setCustom("");
                }}
              >
                ${p}
              </button>
            ))}
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-teak-soft">$</span>
              <label htmlFor="custom-amount" className="sr-only">Custom amount</label>
              <input
                id="custom-amount"
                inputMode="decimal"
                placeholder="Other"
                value={custom}
                onChange={(e) => {
                  const v = e.target.value.replace(/[^0-9.]/g, "");
                  setCustom(v);
                  setAmount(v ? Number(v) : 0);
                }}
                className="field !w-28 !rounded-full !pl-7"
              />
            </div>
          </div>
        </section>

        {/* 3. Donor */}
        <section className="card p-6 sm:p-8" aria-labelledby="donor-title">
          <h2 id="donor-title" className="text-3xl"><span className="text-brass">3.</span> Your details</h2>
          <p className="mt-1 text-sm text-teak-soft">For your emailed tax receipt.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="d-name" className="label">Full name</label>
              <input id="d-name" autoComplete="name" className="field" value={donor.name} onChange={(e) => set("name", e.target.value)} maxLength={100} />
            </div>
            <div>
              <label htmlFor="d-email" className="label">Email</label>
              <input id="d-email" type="email" autoComplete="email" className="field" value={donor.email} onChange={(e) => set("email", e.target.value)} maxLength={200} />
            </div>
            <div>
              <label htmlFor="d-phone" className="label">Phone (optional)</label>
              <input id="d-phone" type="tel" autoComplete="tel" className="field" value={donor.phone} onChange={(e) => set("phone", e.target.value)} maxLength={30} />
            </div>
            <div>
              <label htmlFor="d-address" className="label">Mailing address (optional)</label>
              <input id="d-address" autoComplete="street-address" className="field" value={donor.address} onChange={(e) => set("address", e.target.value)} maxLength={300} />
            </div>
            <label className="flex items-center gap-2.5 text-sm sm:col-span-2">
              <input type="checkbox" className="h-4 w-4 accent-[#B8860B]" checked={donor.anonymous} onChange={(e) => set("anonymous", e.target.checked)} />
              Keep my name off any public donor acknowledgments
            </label>
          </div>
        </section>

        {/* 4. Payment */}
        <section className="card p-6 sm:p-8" aria-labelledby="pay-title">
          <h2 id="pay-title" className="text-3xl"><span className="text-brass">4.</span> Choose how to give</h2>
          <div role="tablist" aria-label="Payment method" className="mt-5 flex flex-wrap gap-2">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                role="tab"
                id={`tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`panel-${id}`}
                onClick={() => {
                  setTab(id);
                  setError(null);
                }}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${tab === id ? "border-kumkum bg-kumkum text-white" : "border-line bg-white hover:border-brass"}`}
              >
                <Icon size={16} aria-hidden /> {label}
              </button>
            ))}
          </div>

          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-6">
            {tab === "card" && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-teak-soft">
                  Secure checkout by Stripe. Pay with a credit/debit card, <strong>Apple Pay</strong>, <strong>Google Pay</strong> or{" "}
                  <strong>ACH bank transfer</strong> (lowest fees, so more of your gift reaches the temple).
                </p>
                <button type="button" className="btn-primary w-full sm:w-auto" onClick={stripeCheckout} disabled={busy}>
                  {busy ? "Opening secure checkout…" : `Give $${Number.isFinite(amount) && amount > 0 ? amount : "—"} securely`}
                </button>
              </div>
            )}
            {tab === "paypal" && (
              <PayPalPanel amount={amount} fundId={fund} fundLabel={fundLabel} donor={donor} validate={validate} />
            )}
            {tab === "zelle" && <ZellePanel memo={`${fundLabel} – ${donor.name.trim() || "Your name"}`} />}

            {error && tab !== "zelle" && (
              <p role="alert" className="mt-4 rounded-xl border border-kumkum/30 bg-red-50 px-4 py-3 text-sm text-kumkum">{error}</p>
            )}
          </div>
        </section>
      </div>

      <aside className="space-y-5 self-start lg:sticky lg:top-24">
        <div className="rounded-2xl border border-brass/50 bg-white p-6">
          <p className="eyebrow">Your gift</p>
          <p className="mt-2 font-heading text-5xl text-kumkum">${Number.isFinite(amount) && amount > 0 ? amount : 0}</p>
          <p className="mt-1 text-sm text-teak-soft">to {fundLabel}</p>
        </div>
        <div className="card p-6 text-sm leading-relaxed text-teak-soft">
          <p className="flex items-start gap-2.5 font-semibold text-teak">
            <ShieldCheck size={20} className="shrink-0 text-tulasi" aria-hidden /> 501(c)(3) tax-deductible
          </p>
          <p className="mt-2">
            Sri Ranganatha Temple is a registered non-profit. Card, PayPal and Venmo gifts receive an automatic emailed receipt.
            No goods or services are provided in exchange for contributions.
          </p>
        </div>
      </aside>
    </div>
  );
}
